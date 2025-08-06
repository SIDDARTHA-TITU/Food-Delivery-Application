package com.excelr.fooddeliveryapp.serviceimpl;

import java.math.BigDecimal;
import java.util.Collection;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.excelr.fooddeliveryapp.dto.OrderItemRequestDTO;
import com.excelr.fooddeliveryapp.dto.OrderItemResponseDTO;
import com.excelr.fooddeliveryapp.entity.MenuItem;
import com.excelr.fooddeliveryapp.entity.Order;
import com.excelr.fooddeliveryapp.entity.OrderItem;
import com.excelr.fooddeliveryapp.entity.Restaurant;
import com.excelr.fooddeliveryapp.entity.User;
import com.excelr.fooddeliveryapp.enums.OrderStatus;
import com.excelr.fooddeliveryapp.exception.ResourceNotFoundException;
import com.excelr.fooddeliveryapp.repository.MenuItemRepoisitory;
import com.excelr.fooddeliveryapp.repository.OrderItemRepository;
import com.excelr.fooddeliveryapp.repository.OrderRepository;
import com.excelr.fooddeliveryapp.repository.RestaurantRepository;
import com.excelr.fooddeliveryapp.repository.UserRepository;
import com.excelr.fooddeliveryapp.service.OrderItemService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderItemServiceImpl implements OrderItemService {

	private final OrderItemRepository orderItemRepository;
	private final OrderRepository orderRepository; 
	private final MenuItemRepoisitory menuItemRepository;
	private final RestaurantRepository restaurantRepository;
	private final UserRepository userRepository;

	private OrderItemResponseDTO convertToDto(OrderItem orderItem) {
		return OrderItemResponseDTO.builder()
				.id(orderItem.getId())
				.quantity(orderItem.getQuantity())
				.price(orderItem.getPrice())
				.orderId(orderItem.getOrder() != null ? orderItem.getOrder().getOrderId() : null) // Use getOrderId()
				.menuItemId(orderItem.getMenuItem().getId())
				.menuItemName(orderItem.getMenuItem().getName())
				.build();
	}

	@Override
	@Transactional(readOnly = true)
	public OrderItemResponseDTO getOrderItemById(Long orderItemId) {
		log.info("OrderItemService: Fetching order item by ID: {}", orderItemId);
		OrderItem orderItem = orderItemRepository.findById(orderItemId)
				.orElseThrow(() -> new ResourceNotFoundException("Order item not found with id : " + orderItemId));
		return convertToDto(orderItem);
	}

	@Override
	@Transactional(readOnly = true)
	public List<OrderItemResponseDTO> getAllOrderItems() {
		log.info("OrderItemService: Attempting to fetch all order items with role-based access.");
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String username = authentication.getName();
		Collection<? extends GrantedAuthority> authorities = authentication.getAuthorities();

		log.debug("User: {}, Authorities: {}", username, authorities);

		// ADMIN access
		if (hasAuthority(authorities, "ADMIN", "ROLE_ADMIN")) {
			log.info("OrderItemService: User is ADMIN. Fetching all order items.");
			return orderItemRepository.findAll().stream()
					.map(this::convertToDto)
					.collect(Collectors.toList());
		}

		// RESTAURANT_OWNER access
		if (hasAuthority(authorities, "RESTAURANT_OWNER", "ROLE_RESTAURANT_OWNER")) {
			log.info("OrderItemService: User is RESTAURANT_OWNER. Fetching order items for their restaurant.");
			List<Restaurant> restaurants = restaurantRepository.findByOwnerEmail(username);
			if (restaurants.isEmpty()) {
				log.warn("OrderItemService: No restaurant found for owner: {}", username);
				throw new UsernameNotFoundException("No restaurant found for owner: " + username);
			}
			Long restaurantId = restaurants.get(0).getId();
			log.debug("Found restaurant ID {} for owner {}", restaurantId, username);

			return orderItemRepository.findByOrder_Restaurant_Id(restaurantId).stream()
					.map(this::convertToDto)
					.collect(Collectors.toList());
		}

		log.warn("OrderItemService: User {} is not authorized to view all order items.", username);
		throw new AccessDeniedException("You are not authorized to view order items.");
	}

	private boolean hasAuthority(Collection<? extends GrantedAuthority> authorities, String... roles) {
		for (String role : roles) {
			if (authorities.stream().anyMatch(a -> a.getAuthority().equalsIgnoreCase(role))) {
				return true;
			}
		}
		return false;
	}

	@Override
	@Transactional(readOnly = true)
	public List<OrderItemResponseDTO> getOrderItemsByOrderId(Long orderId) {
		log.info("OrderItemService: Fetching order items for order ID: {}", orderId);
		if (!orderRepository.existsById(orderId)) { // Use existsById for Order entity
			throw new ResourceNotFoundException("Order not found with Id " + orderId);
		}
		// CRITICAL FIX: Use the correct repository method
		List<OrderItem> orderItems = orderItemRepository.findByOrder_OrderId(orderId);
		if (orderItems.isEmpty()) {
			log.info("OrderItemService: No order items found for order ID: {}", orderId);
			return Collections.emptyList();
		}
		log.info("OrderItemService: Found {} order items for order ID: {}", orderItems.size(), orderId);
		return orderItems.stream()
				.map(this::convertToDto)
				.collect(Collectors.toList());
	}

	@Override
	@Transactional
	public OrderItemResponseDTO updateOrderItem(Long id, OrderItemRequestDTO orderItemRequestDto) {
		log.info("OrderItemService: Updating order item ID {}", id);
		OrderItem existingOrderItem = orderItemRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Order Item Not Found with Id: " + id));

		Order parentOrder = existingOrderItem.getOrder();
		if (parentOrder == null) {
			throw new IllegalStateException("Order item is not associated with an order");
		}

		// CRITICAL FIX: Correctly compare OrderStatus enum
		if (parentOrder.getOrderStatus() == OrderStatus.DELIVERED ||
				parentOrder.getOrderStatus() == OrderStatus.CANCELLED) {
			throw new IllegalStateException("Cannot update order item for an order that is already " + parentOrder.getOrderStatus().name());
		}

		MenuItem menuItem = menuItemRepository.findById(orderItemRequestDto.getMenuItemId())
				.orElseThrow(() -> new ResourceNotFoundException("Menu item not found with id " + orderItemRequestDto.getMenuItemId()));

		BigDecimal calculatedPrice = menuItem.getPrice().multiply(BigDecimal.valueOf(orderItemRequestDto.getQuantity()));

		existingOrderItem.setQuantity(orderItemRequestDto.getQuantity());
		existingOrderItem.setPrice(calculatedPrice.doubleValue());
		existingOrderItem.setMenuItem(menuItem);

		OrderItem updatedOrderItem = orderItemRepository.save(existingOrderItem);
		log.info("OrderItemService: Order item ID {} updated. Recalculating parent order total.", id);

		parentOrder.setTotalAmount(BigDecimal.valueOf(
				parentOrder.getOrderItems().stream()
						.mapToDouble(OrderItem::getPrice)
						.sum()
		));
		orderRepository.save(parentOrder);
		log.info("OrderItemService: Parent order total for ID {} recalculated.", parentOrder.getOrderId());

		return convertToDto(updatedOrderItem);
	}

	@Override
	@Transactional
	public void deleteOrderItem(Long id) {
		log.info("OrderItemService: Deleting order item ID: {}", id);
		OrderItem orderItem = orderItemRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Order Item not found with Id: " + id));

		Order parentOrder = orderItem.getOrder();
		if (parentOrder == null) {
			throw new IllegalStateException("Order Item is not associated with any order.");
		}

		// CRITICAL FIX: Correctly compare OrderStatus enum
		if (parentOrder.getOrderStatus() == OrderStatus.DELIVERED ||
				parentOrder.getOrderStatus() == OrderStatus.CANCELLED) {
			throw new IllegalStateException("Cannot delete order item for an order that is already " + parentOrder.getOrderStatus().name());
		}

		orderItemRepository.delete(orderItem);
		log.info("OrderItemService: Order item ID {} deleted from database.", id);

		parentOrder.getOrderItems().removeIf(item -> item.getId().equals(orderItem.getId()));

		parentOrder.setTotalAmount(BigDecimal.valueOf(
				parentOrder.getOrderItems().stream()
						.mapToDouble(OrderItem::getPrice)
						.sum()
		));

		orderRepository.save(parentOrder);
		log.info("OrderItemService: Parent order total for ID {} recalculated after item deletion.", parentOrder.getOrderId());
	}
}