import { useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Navigation from "./components/Navigation";
import TopMenu from "./components/TopMenu";
import OrdersPage from "./pages/OrdersPage";
import ProductsPage from "./pages/ProductsPage";
import GroupsPage from "./pages/GroupsPage";
import SettingsPage from "./pages/SettingsPage";
import UsersPage from "./pages/UsersPage";
import { store, type AppDispatch } from "./store";
import { loadOrders } from "./store/ordersSlice";

function Layout() {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  useEffect(() => {
    void dispatch(loadOrders());
  }, [dispatch]);
  return (
    <>
      <TopMenu />
      <Navigation />
      <main className="main">
        <div className="route-transition" key={location.pathname}>
          <Routes location={location}>
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/groups" element={<GroupsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/orders" replace />} />
          </Routes>
        </div>
      </main>
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </Provider>
  );
}
