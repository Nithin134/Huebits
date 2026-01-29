import React, { useEffect, useState } from "react";
import API from "../services/api";
import SupplierForm from "../components/SupplierForm";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);

  const loadSuppliers = async () => {
    const res = await API.get("/suppliers");
    setSuppliers(res.data);
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  return (
    <div className="mt-4">
      <h3>Suppliers</h3>

      {/* ✅ NOW THE FORM WILL SHOW */}
      <SupplierForm refresh={loadSuppliers} />

      <hr />

      <ul>
        {suppliers.map(s => (
          <li key={s.id}>
            {s.name} ({s.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Suppliers;
