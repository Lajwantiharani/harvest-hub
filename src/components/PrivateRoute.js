import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PrivateRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Loading...</p>; // or a spinner
  }

  // if logged in → show nested routes, else redirect
  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
