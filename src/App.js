import "./App.css";
import SignUp from "../src/Pages/SignUp";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Users from "./Pages/User";
import UpdateUser from "./Pages/UpdateUser";
import AddUser from "./Pages/AddUser";
import Products from "./Pages/Products";
import NewProducts from "./Pages/NewProducts";
import RequireAuth from "./Components/RequireAuth";
import { User } from "./context/Context";
import { useContext } from "react";
import PersistLogin from "./Components/PersistLogin";
import UpdateProduct from "./Pages/UpdateProduct";

import ProductInfo from "./Pages/Product-Info";

function App() {
  let user = useContext(User);

  return (
    <div className="App">
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        {/* Protected Routes */}
        <Route element={<PersistLogin />}>
          <Route element={<RequireAuth />}>
            <Route path="/" element={<Home />} />
            <Route path="product/:id" element={<ProductInfo />} />
            <Route path="/dashboard" element={<Dashboard />}>
              <Route path="users" element={<Users />} />
              <Route path="users/:id" element={<UpdateUser />} />
              <Route path="user/add-user" element={<AddUser />} />
              <Route path="Products" element={<Products />} />
              <Route path="new-products" element={<NewProducts />} />
              <Route path="Products/:id" element={<UpdateProduct />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
