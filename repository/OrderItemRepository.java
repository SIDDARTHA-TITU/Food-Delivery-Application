package com.excelr.fooddeliveryapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.excelr.fooddeliveryapp.entity.OrderItem;
import com.excelr.fooddeliveryapp.entity.Order; // Ensure Order is imported if using findByOrder

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long>{

    // REMOVE THIS LINE: List<OrderItem> findByOrderId(Long orderId);

    // Keep this correct line:
    List<OrderItem> findByOrder_OrderId(Long orderId); // Correct way to access orderId through OrderItem's 'order' field

    // Optional: If you also have a method to find by the Order object itself
    // Set<OrderItem> findByOrder(Order order); // Uncomment if needed and OrderItem has 'private Order order;'

    // Keep other existing methods if they are correct
    List<OrderItem> findByOrder_Restaurant_Id(Long restaurantId);

    // Add this if you need to delete cart items by user ID (from CartContext)
    // void deleteByCartId(Long cartId); // Assuming 'cartId' maps to user ID in CartItem
}