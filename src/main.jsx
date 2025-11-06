import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";
import { Root } from "./Layout/Root.jsx";
import { Home } from "./components/Home/Home.jsx";
import { Login } from "./components/Login/Login.jsx";
import { Register } from "./components/Register/Register.jsx";
import { AuthProvider } from "./contexts/AuthProvider.jsx";
import { Orders } from "./components/Orders/Orders.jsx";
import { Profile } from "./components/Profile/Profile.jsx";
import PrivetRoutes from "./Routes/PrivetRoutes.jsx";
import { Dashboard } from "./components/Dashboard/Dashboard.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      {
        path: "orders",
        // Component: Orders,
        element: <PrivetRoutes>
          <Orders></Orders>
        </PrivetRoutes>
      },
      {
        path: "profile",
        // Component: Profile,
        element: <PrivetRoutes>
          <Profile></Profile>
        </PrivetRoutes>
      },
      {
        path: 'dashboard',
        element: <PrivetRoutes>
          <Dashboard></Dashboard>
        </PrivetRoutes>
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
