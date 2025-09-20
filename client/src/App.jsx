import React from "react";
import NavBar from "./components/NavBar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import { useAppContext } from "./context/AppContext";
import Login from "./components/Login";
import AllProducts from "./pages/AllProducts";
import ProductCategory from "./pages/ProductCategory";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import AddAddress from "./pages/AddAddress";
import MyOrders from "./pages/MyOrders";
import Contact from "./pages/Contact";
import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProduct from "./pages/seller/AddProduct";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";
import OrderManagement from "./pages/seller/OrderManagement";
import Loading from "./components/Loading";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";

const App = () => {
  const isSellerPath = useLocation().pathname.includes("seller");
  const { showUserLogin ,isSeller} = useAppContext();

  return (
    <div className="min-h-screen text-default text-gray-700 bg-white">
      {isSellerPath ? null : <NavBar />}
      {showUserLogin ? <Login /> : null}
      <Toaster />
      <div
        className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<AllProducts />} />
          <Route path="/products/:category" element={<ProductCategory />} />
          <Route path="/products/:category/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contacts" element={<Contact />} />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/my-order" element={
            <ErrorBoundary>
              <ProtectedRoute requiredAuth="user">
                <MyOrders />
              </ProtectedRoute>
            </ErrorBoundary>
          } />
          <Route path="/loader" element={<Loading />} />
          <Route path="/seller" element={isSeller ? <SellerLayout/>  : <SellerLogin />} >
            <Route index element={isSeller ? <AddProduct/> : null} />
            <Route path="product-list" element={<ProductList/>  } />
            <Route path="orders" element={<Orders/> } /> 
            <Route path="order-management" element={
              <ErrorBoundary>
                <ProtectedRoute requiredAuth="seller">
                  <OrderManagement/>
                </ProtectedRoute>
              </ErrorBoundary>
            } />
          </Route>
         
        </Routes>
      </div>
      {!isSellerPath && <Footer />}
    </div>
  );
};

export default App;
