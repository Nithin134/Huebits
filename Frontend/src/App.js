import Products from "./pages/Products";
import Suppliers from "./pages/Suppliers";
import Orders from "./pages/Orders";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="container mt-3">
      <h2>Inventory Management System</h2>
      <Products />
      <Suppliers />
      <Orders />
    </div>
  );
}

export default App;
