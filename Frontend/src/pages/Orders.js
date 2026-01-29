import React, { useEffect, useState } from "react";
import API from "../services/api";
import OrderForm from "../components/OrderForm";

function Orders() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
  try {
    const res = await API.get("/orders");
    setOrders(res.data);
  } catch (err) {
    console.error("Failed to load orders", err);
  }
};



  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div className="mt-4">
      <h3>Orders</h3>

      {/* ✅ ORDER FORM NOW SHOWS */}
      <OrderForm refresh={loadOrders} />

      <hr />

      <ul>
        {orders.map(o => (
          <li key={o.id}>
            {o.product} - {o.supplier} - Qty: {o.order_quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Orders;
