import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home.Page.jsx";
import Shop from "./pages/shop.Page.jsx";
import Cart from "./pages/cart.Page.jsx";
import Categories from "./pages/categories.Page.jsx";
import Login from "./pages/login.Page.jsx";
import Register from "./pages/register.Page.jsx";
import Navbar from "./components/Navbar.Component.jsx";
import Footer from "./components/Footer.Component.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Shop" element={<Shop />} />
        <Route path="/Categories" element={<Categories />} />
        <Route path="/Cart" element={<Cart />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
