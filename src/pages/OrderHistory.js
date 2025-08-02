import React, { useEffect, useState } from 'react';

const trackingStages = ['Order Placed', 'Preparing', 'Out for Delivery', 'Delivered'];

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  // Load orders with tracking stage
  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('orderHistory')) || [];

    // Assign stage if missing
    const updatedOrders = history.map(order => ({
      ...order,
      trackingStage: typeof order.trackingStage === 'number' ? order.trackingStage : 0
    }));

    setOrders(updatedOrders);
    localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));
  }, []);

  // Auto-update tracking stages every 2 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(prevOrders => {
        const newOrders = prevOrders.map(order => {
          if (order.trackingStage < trackingStages.length - 1) {
            return { ...order, trackingStage: order.trackingStage + 1 };
          }
          return order;
        });

        // Save updated stages
        localStorage.setItem('orderHistory', JSON.stringify(newOrders));
        return newOrders;
      });
    }, 2000); // every 2 minutes

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Your Order History</h2>

      {orders.length === 0 ? (
        <p>No past orders found.</p>
      ) : (
        orders.map(order => (
          <div key={order.id} style={styles.card}>
            <div style={styles.headerRow}>
              <span><strong>Date:</strong> {order.date}</span>
              <span><strong>Total:</strong> ₹{order.total}</span>
            </div>
            <p><strong>Payment:</strong> {order.paymentMethod}</p>
            <ul style={styles.itemList}>
              {order.items.map(item => (
                <li key={item.id}>
                  {item.name} – {item.qty} × ₹{item.price}
                </li>
              ))}
            </ul>

            <div style={{ marginTop: '1.5rem' }}>
              <p style={{ fontWeight: 600, marginBottom: "0.5rem" }}>Order Tracking:</p>
              <div style={styles.trackingWrapper}>
                {trackingStages.map((stage, index) => {
                  const isCompleted = index <= order.trackingStage;
                  const isCurrent = index === order.trackingStage;

                  return (
                    <div key={stage} style={styles.stageContainer}>
                      <div style={{
                        ...styles.circle,
                        backgroundColor: isCompleted ? '#28a745' : '#ccc',
                        transform: isCurrent ? 'scale(1.2)' : 'scale(1)'
                      }} />
                      <span style={{
                        ...styles.stageLabel,
                        color: isCurrent ? '#28a745' : '#666',
                        fontWeight: isCurrent ? 600 : 400
                      }}>{stage}</span>
                      {index < trackingStages.length - 1 && (
                        <div style={{
                          ...styles.connector,
                          backgroundColor: isCompleted ? '#28a745' : '#ddd'
                        }} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "2rem auto",
    padding: "2rem",
    background: "#fdfdfd",
    borderRadius: "12px",
    fontFamily: "'Segoe UI', sans-serif"
  },
  title: {
    marginBottom: "2rem",
    textAlign: "center",
    color: "#333",
    fontSize: "1.6rem",
    fontWeight: "bold"
  },
  card: {
    background: "#fff",
    padding: "1.5rem",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    marginBottom: "2rem"
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "0.8rem",
    color: "#444"
  },
  itemList: {
    marginTop: "0.8rem",
    paddingLeft: "1.2rem",
    lineHeight: 1.6,
    fontSize: "0.95rem",
    color: "#333"
  },
  trackingWrapper: {
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    marginTop: '1rem'
  },
  stageContainer: {
    position: 'relative',
    flex: 1,
    textAlign: 'center'
  },
  circle: {
    width: 16,
    height: 16,
    borderRadius: '50%',
    margin: '0 auto',
    transition: 'all 0.3s ease'
  },
  stageLabel: {
    display: 'block',
    fontSize: '0.75rem',
    marginTop: 6
  },
  connector: {
    position: 'absolute',
    top: 8,
    left: '50%',
    width: '100%',
    height: 4,
    zIndex: -1,
    transform: 'translateX(8px)',
    transition: 'background-color 0.3s ease'
  }
};

export default OrderHistory;
