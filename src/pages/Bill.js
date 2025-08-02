import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function Bill() {
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();
  const billRef = useRef();
  const buttonsRef = useRef();

  useEffect(() => {
    try {
      const latestOrder = JSON.parse(localStorage.getItem('latestOrder'));
      if (!latestOrder) {
        console.warn("No order found. Redirecting to home.");
        navigate('/');
      } else {
        setOrder(latestOrder);
      }
    } catch (err) {
      console.error("Error reading order:", err);
      navigate('/');
    }
  }, [navigate]);

  if (!order) return <p style={{ textAlign: 'center', marginTop: '3rem' }}>Loading Bill...</p>;

  const billNumber = `NICE-${order.id.toString().slice(-6)}`;

  const handleDownload = async () => {
    // Hide buttons
    if (buttonsRef.current) buttonsRef.current.style.display = 'none';

    const input = billRef.current;
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Bill-${billNumber}.pdf`);

    // Show buttons again
    if (buttonsRef.current) buttonsRef.current.style.display = 'flex';
  };

  return (
    <div style={styles.container} ref={billRef}>
      <div style={styles.header}>
        <h2 style={{ color: "#28a745", margin: 0 }}>Billing Receipt</h2>
        <div>
          <strong style={{ fontSize: "0.95rem", color: "#666" }}>Bill No:</strong>{' '}
          <span style={{ fontWeight: "bold", fontSize: "1rem" }}>{billNumber}</span>
        </div>
      </div>

      <div style={{ marginBottom: "1.5rem", lineHeight: "1.6" }}>
        <p><strong>Name:</strong> {order.address.name}</p>
        <p><strong>Address:</strong> {order.address.street}, {order.address.city} - {order.address.zip}</p>
        <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
        <p><strong>Date:</strong> {order.date}</p>
      </div>

      <table style={styles.table}>
        <thead>
          <tr style={{ backgroundColor: '#f9f9f9' }}>
            <th style={styles.tableHeadCell}>Item</th>
            <th style={styles.tableHeadCell}>Qty</th>
            <th style={styles.tableHeadCell}>Price</th>
            <th style={styles.tableHeadCell}>Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map(item => (
            <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={styles.tableCell}>{item.name}</td>
              <td style={styles.tableCell}>{item.qty}</td>
              <td style={styles.tableCell}>₹{item.price}</td>
              <td style={styles.tableCell}>₹{item.qty * item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={styles.total}>
        Grand Total: <span style={{ color: "#ff4d4f" }}>₹{order.total}</span>
      </div>

      {/* Buttons (excluded from PDF) */}
      <div style={styles.buttonGroup} ref={buttonsRef}>
        <button
          onClick={() => navigate('/orders')}
          style={styles.button}
        >
          Your Orders
        </button>

        <button
          onClick={handleDownload}
          style={{ ...styles.button, backgroundColor: "#6c63ff", marginLeft: "1rem" }}
        >
          Download Bill
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "750px",
    margin: "2rem auto",
    padding: "2rem",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    borderBottom: '2px solid #eee',
    paddingBottom: '1rem'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.95rem',
    marginBottom: '1rem'
  },
  tableHeadCell: {
    padding: '10px',
    textAlign: 'left',
    borderBottom: '2px solid #ccc',
    color: '#444',
    fontWeight: '600'
  },
  tableCell: {
    padding: '10px',
    textAlign: 'left',
    color: '#333'
  },
  total: {
    textAlign: "right",
    fontSize: "1.1rem",
    fontWeight: "bold",
    marginTop: "1rem"
  },
  buttonGroup: {
    textAlign: "center",
    marginTop: "2rem",
    display: 'flex',
    justifyContent: 'center'
  },
  button: {
    padding: "0.8rem 2rem",
    backgroundColor: "#007bff",
    color: "#fff",
    fontSize: "1rem",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Bill;
