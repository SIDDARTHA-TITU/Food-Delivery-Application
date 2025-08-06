package com.excelr.fooddeliveryapp.serviceimpl;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.excelr.fooddeliveryapp.dto.OrderItemDTO;
import com.excelr.fooddeliveryapp.dto.OrderRequestDTO;
import com.excelr.fooddeliveryapp.dto.OrderResponseDTO;
import com.excelr.fooddeliveryapp.entity.Address;
import com.excelr.fooddeliveryapp.entity.MenuItem;
import com.excelr.fooddeliveryapp.entity.Order;
import com.excelr.fooddeliveryapp.entity.OrderItem;
import com.excelr.fooddeliveryapp.entity.Restaurant;
import com.excelr.fooddeliveryapp.entity.User;
import com.excelr.fooddeliveryapp.enums.OrderStatus;
import com.excelr.fooddeliveryapp.exception.ResourceNotFoundException;
import com.excelr.fooddeliveryapp.repository.AddressRepository;
import com.excelr.fooddeliveryapp.repository.CartItemRepository;
import com.excelr.fooddeliveryapp.repository.MenuItemRepoisitory;
import com.excelr.fooddeliveryapp.repository.OrderRepository;
import com.excelr.fooddeliveryapp.repository.RestaurantRepository;
import com.excelr.fooddeliveryapp.repository.UserRepository;
import com.excelr.fooddeliveryapp.service.OrderService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final RestaurantRepository restaurantRepository;
    private final MenuItemRepoisitory menuItemRepository;
    private final CartItemRepository cartItemRepository;
    // private final OrderItemRepository orderItemRepository; // You might need this if you manually manage OrderItem saving/fetching outside of cascade

    @Override
    @Transactional
    public OrderResponseDTO placeOrder(OrderRequestDTO orderRequestDTO) {
        log.info("OrderService: Placing order for user ID: {}", orderRequestDTO.getUserId());

        User user = userRepository.findById(orderRequestDTO.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + orderRequestDTO.getUserId()));
        Address deliveryAddress = addressRepository.findById(orderRequestDTO.getDeliveryAddressId())
                .orElseThrow(() -> new ResourceNotFoundException("Delivery Address not found with ID: " + orderRequestDTO.getDeliveryAddressId()));
        Restaurant restaurant = restaurantRepository.findById(orderRequestDTO.getRestaurantId())
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found with ID: " + orderRequestDTO.getRestaurantId()));

        Order order = Order.builder()
                .customer(user)
                .restaurant(restaurant)
                .deliveryAddress(deliveryAddress)
                .orderDate(LocalDateTime.now())
                .totalAmount(BigDecimal.valueOf(orderRequestDTO.getTotalAmount()))
                .paymentMethod(orderRequestDTO.getPaymentMethod())
                .orderStatus(OrderStatus.PENDING)
                .noContactDelivery(orderRequestDTO.getNoContactDelivery())
                .couponCode(orderRequestDTO.getCouponCode())
                .build();

        Set<OrderItem> orderItems = orderRequestDTO.getOrderItems().stream()
                .map((Function<OrderItemDTO, OrderItem>) itemDto -> {
                    MenuItem menuItem = menuItemRepository.findById(itemDto.getMenuItemId())
                            .orElseThrow(() -> new ResourceNotFoundException("Menu Item not found with ID: " + itemDto.getMenuItemId()));
                    return OrderItem.builder()
                            .order(order) // Link back to the order
                            .menuItem(menuItem)
                            .quantity(itemDto.getQuantity())
                            .price(itemDto.getPrice().doubleValue())
                            .build();
                }).collect(Collectors.toSet());

        order.setOrderItems(orderItems); // Set the collection of order items on the order entity

        Order savedOrder = orderRepository.save(order); // Saving the order will cascade save its items due to CascadeType.ALL
        log.info("OrderService: Order saved with ID: {}", savedOrder.getOrderId());

        cartItemRepository.deleteByCartId(user.getId());
        log.info("OrderService: Cart cleared for user ID: {}", user.getId());

        return convertToOrderResponseDTO(savedOrder);
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponseDTO getOrderById(Long orderId) {
        log.info("OrderService: Fetching order by ID: {}", orderId);
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with ID: " + orderId));
        return convertToOrderResponseDTO(order);
    }

    // Helper method to convert Order entity to OrderResponseDTO
    private OrderResponseDTO convertToOrderResponseDTO(Order order) {
        // Fetch order items explicitly if not eagerly loaded or if Set is not initialized
        // If order.getOrderItems() is LAZY, ensure you access it within a transactional context
        // or fetch it explicitly if needed outside the current transaction.
        // Given CascadeType.ALL and fetch = FetchType.LAZY, accessing order.getOrderItems()
        // should trigger lazy loading if the session is still open.
        Set<OrderItem> orderItems = order.getOrderItems(); // Accessing lazy loaded collection

        List<OrderItemDTO> orderItemDTOs = orderItems.stream()
                .map((Function<OrderItem, OrderItemDTO>) item -> OrderItemDTO.builder()
                        .menuItemId(item.getMenuItem().getId())
                        .menuItemName(item.getMenuItem().getName())
                        .quantity(item.getQuantity())
                        .price(BigDecimal.valueOf(item.getPrice()))
                        .build())
                .collect(Collectors.toList());

        return OrderResponseDTO.builder()
                .orderId(order.getOrderId())
                .userId(order.getCustomer().getId())
                .restaurantId(order.getRestaurant().getId())
                .restaurantName(order.getRestaurant().getName())
                .deliveryAddress(order.getDeliveryAddress().getFullAddress())
                .orderDate(order.getOrderDate())
                .totalAmount(order.getTotalAmount().doubleValue())
                .paymentMethod(order.getPaymentMethod())
                .orderStatus(order.getOrderStatus() != null ? order.getOrderStatus().name() : null)
                .noContactDelivery(order.getNoContactDelivery())
                .couponCode(order.getCouponCode())
                .orderItems(orderItemDTOs)
                .build();
    }

    @Override
    public OrderResponseDTO createOrder(OrderRequestDTO requestDTO) {
        log.warn("OrderService: createOrder method called, but placeOrder is preferred. Returning null.");
        return null;
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponseDTO> getAllOrders() {
        log.info("OrderService: Fetching all orders.");
        return orderRepository.findAll().stream()
                .map(this::convertToOrderResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponseDTO> getOrdersByUserId(Long userId) {
        log.info("OrderService: Fetching orders for user ID: {}", userId);
        List<Order> orders = orderRepository.findByCustomerId(userId);
        if (orders.isEmpty()) {
            log.info("OrderService: No orders found for user ID: {}", userId);
            return Collections.emptyList();
        }
        log.info("OrderService: Found {} orders for user ID: {}", orders.size(), userId);
        return orders.stream()
                .map(this::convertToOrderResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponseDTO> getOrderByRestaurantId(Long restaurantId) {
        log.info("OrderService: Fetching orders for restaurant ID: {}", restaurantId);
        List<Order> orders = orderRepository.findByRestaurantId(restaurantId);
        if (orders.isEmpty()) {
            log.info("OrderService: No orders found for restaurant ID: {}", restaurantId);
            return Collections.emptyList();
        }
        log.info("OrderService: Found {} orders for restaurant ID: {}", orders.size(), restaurantId);
        return orders.stream()
                .map(this::convertToOrderResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public OrderResponseDTO updateOrderStatus(Long id, OrderStatus newStatus) {
        log.info("OrderService: Updating order status for ID {} to {}", id, newStatus);
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with ID: " + id));

        order.setOrderStatus(newStatus);
        Order updatedOrder = orderRepository.save(order);
        log.info("OrderService: Order ID {} status updated to {}", id, updatedOrder.getOrderStatus().name());
        return convertToOrderResponseDTO(updatedOrder);
    }

    @Override
    @Transactional
    public OrderResponseDTO updateOrder(Long id, OrderRequestDTO orderRequestDto) {
        log.info("OrderService: Updating order ID {}", id);
        Order existingOrder = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with ID: " + id));

        existingOrder.setDeliveryAddress(addressRepository.findById(orderRequestDto.getDeliveryAddressId())
                .orElseThrow(() -> new ResourceNotFoundException("Delivery Address not found with ID: " + orderRequestDto.getDeliveryAddressId())));
        existingOrder.setTotalAmount(BigDecimal.valueOf(orderRequestDto.getTotalAmount()));
        existingOrder.setPaymentMethod(orderRequestDto.getPaymentMethod());
        existingOrder.setNoContactDelivery(orderRequestDto.getNoContactDelivery());
        existingOrder.setCouponCode(orderRequestDto.getCouponCode());

        Set<OrderItem> updatedOrderItems = orderRequestDto.getOrderItems().stream()
                .map((Function<OrderItemDTO, OrderItem>) itemDto -> {
                    MenuItem menuItem = menuItemRepository.findById(itemDto.getMenuItemId())
                            .orElseThrow(() -> new ResourceNotFoundException("Menu Item not found with ID: " + itemDto.getMenuItemId()));
                    return OrderItem.builder()
                            .order(existingOrder)
                            .menuItem(menuItem)
                            .quantity(itemDto.getQuantity())
                            .price(itemDto.getPrice().doubleValue())
                            .build();
                }).collect(Collectors.toSet());
        existingOrder.setOrderItems(updatedOrderItems);

        Order savedOrder = orderRepository.save(existingOrder);
        log.info("OrderService: Order ID {} updated successfully.", id);
        return convertToOrderResponseDTO(savedOrder);
    }

    @Override
    @Transactional
    public void deleteOrder(Long id) {
        log.info("OrderService: Deleting order ID: {}", id);
        if (!orderRepository.existsById(id)) {
            throw new ResourceNotFoundException("Order not found with ID: " + id);
        }
        orderRepository.deleteById(id);
        log.info("OrderService: Order ID {} deleted.", id);
    }

    @Override
    @Transactional
    public OrderResponseDTO assignDeliveryPerson(Long orderId, Long deliveryPersonId) {
        log.info("OrderService: Assigning delivery person {} to order {}", deliveryPersonId, orderId);
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with ID: " + orderId));
        User deliveryPerson = userRepository.findById(deliveryPersonId)
                .orElseThrow(() -> new ResourceNotFoundException("Delivery Person not found with ID: " + deliveryPersonId));

        order.setDeliveryPerson(deliveryPerson);
        Order updatedOrder = orderRepository.save(order);
        log.info("OrderService: Order {} assigned to delivery person {}", orderId, deliveryPersonId);
        return convertToOrderResponseDTO(updatedOrder);
    }
}