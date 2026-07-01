import { Link } from "react-router-dom";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastProvider } from "../../context/ToastContext";
import Layout from "../layout/Layout";
import Home from "../../pages/Home";
import Login from "../../pages/Login";
import Register from "../../pages/Register";
import ProtectedRoute from "../../pages/ProtectedRoute"
import { CartProvider } from "../../context/CartContext";
import Customers from "../../pages/Customers";
import SalesHistory from "../../pages/SalesHistory";
import Products from "../../pages/Products";

function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/login" element={<Login/>}/>
              <Route path="/register" element={<Register/>}/>
              <Route
                path="/customers"
                element={
                  <ProtectedRoute>
                    <Customers></Customers>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/history"
                element={
                  <ProtectedRoute>
                    <SalesHistory></SalesHistory>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/products"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <Products></Products>
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={
                <div>
                  <h3>Could not find route</h3>
                  <Link to="/">Return Home</Link>
                </div>} 
              />
            </Routes>
          </Layout>
        </BrowserRouter>
      </CartProvider>
    </ToastProvider>
  );
}

export default App;
