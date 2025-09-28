import { Routes, Route } from "react-router-dom";
import { Login } from "../pages/Login";
import { Products } from "../pages/Products";
import { ProductDetails } from "../pages/ProductDetails";


const AppRoutes = () => (
   
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="*" element={<Products />} />
    </Routes>
 
  );

export default AppRoutes;