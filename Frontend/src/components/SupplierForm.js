import React, { useState } from "react";
import API from "../services/api";

function SupplierForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/suppliers", form);
      setForm({ name: "", email: "" });
      refresh();
    } catch (err) {
      console.error(err);
      alert("Error adding supplier");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="row g-2">
      <div className="col-md-4">
        <input
          type="text"
          name="name"
          className="form-control"
          placeholder="Supplier Name"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className="col-md-4">
        <input
          type="email"
          name="email"
          className="form-control"
          placeholder="Supplier Email"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="col-md-2">
        <button className="btn btn-primary w-100">
          Add Supplier
        </button>
      </div>
    </form>
  );
}

export default SupplierForm;
