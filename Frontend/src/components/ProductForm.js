import React, { useState } from "react";
import API from "../services/api";

function ProductForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
    threshold: ""
  });

  const submit = async (e) => {
  e.preventDefault();
  try {
    await API.post("/products", form);
    refresh();
  } catch (err) {
    console.error("Failed to add product", err);
  }
};



  return (
    <form onSubmit={submit} className="row g-2">
      <input className="form-control" placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })} />
      <input className="form-control" placeholder="Price"
        onChange={e => setForm({ ...form, price: e.target.value })} />
      <input className="form-control" placeholder="Quantity"
        onChange={e => setForm({ ...form, quantity: e.target.value })} />
      <input className="form-control" placeholder="Threshold"
        onChange={e => setForm({ ...form, threshold: e.target.value })} />
      <button className="btn btn-primary mt-2">Add Product</button>
    </form>
  );
}

export default ProductForm;
