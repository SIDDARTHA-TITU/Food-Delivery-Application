package com.excelr.fooddeliveryapp.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder; // Added Builder for consistency
import lombok.Data; // Combines Getter, Setter, ToString, EqualsAndHashCode
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

import com.excelr.fooddeliveryapp.enums.OrderStatus;
import com.fasterxml.jackson.annotation.JsonFormat;

@Data // Provides Getter, Setter, ToString, EqualsAndHashCode
@NoArgsConstructor
@AllArgsConstructor
@Builder // For easy object creation
@Entity
@Table(name = "orders") 
public class Order {

	  @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    @Column(name = "id")
    private Long orderId; 

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User customer;

    @Enumerated(EnumType.STRING)
    @Column(name = "order_status") 
    private OrderStatus orderStatus;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "restaurant_id", nullable = false)
    private Restaurant restaurant;

    @ManyToOne
    @JoinColumn(name = "delivery_person_id")
    private User deliveryPerson;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "delivery_address_id", nullable = false)
    private Address deliveryAddress;

    @Column(name = "order_time", nullable = false)
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss") 
    private LocalDateTime orderDate;


    @Column(name = "total_price", nullable = false)
    private BigDecimal totalAmount;

    private String paymentMethod; // e.g., COD, ONLINE

    // Removed the redundant 'private String status;' field

    @Column(nullable = true)
    private Boolean noContactDelivery;

    @Column(nullable = true)
    private String couponCode;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Set<OrderItem> orderItems = new HashSet<>();

   
    public void addOrderItem(OrderItem item) {
        orderItems.add(item);
        item.setOrder(this);
    }

    // Helper to remove order item
    public void removeOrderItem(OrderItem item) {
        orderItems.remove(item);
        item.setOrder(null);
    }
}