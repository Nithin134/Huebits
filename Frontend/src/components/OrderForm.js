import React, { useEffect, useState } from "react";
import API from "../services/api";

function OrderForm({ refresh }) {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({
    product_id: "",
    supplier_id: "",
    order_quantity: ""
  });

  // Load products & suppliers
  useEffect(() => {
    const loadData = async () => {
      const p = await API.get("/products");
      const s = await API.get("/suppliers");
      setProducts(p.data);
      setSuppliers(s.data);
    };
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.product_id || !form.supplier_id || !form.order_quantity) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/orders", form);
      setForm({ product_id: "", supplier_id: "", order_quantity: "" });
      refresh(); // reload orders list
    } catch (err) {
      console.error(err);
      alert("Error creating order");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="row g-2">
      <div className="col-md-4">
        <select
          name="product_id"
          className="form-control"
          value={form.product_id}
          onChange={handleChange}
        >
          <option value="">Select Product</option>
          {products.map(p => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-4">
        <select
          name="supplier_id"
          className="form-control"
          value={form.supplier_id}
          onChange={handleChange}
        >
          <option value="">Select Supplier</option>
          {suppliers.map(s => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-2">
        <input
          type="number"
          name="order_quantity"
          className="form-control"
          placeholder="Quantity"
          value={form.order_quantity}
          onChange={handleChange}
        />
      </div>

      <div className="col-md-2">
        <button className="btn btn-success w-100">
          Create Order
        </button>
      </div>
    </form>
  );
}

export default OrderForm;
