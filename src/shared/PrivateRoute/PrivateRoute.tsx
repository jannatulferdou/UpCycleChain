import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { JSX } from "react";

export function PrivateRoute({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();
  if (loading) return <p>Loading...</p>;
  return user ? children : <Navigate to="/signin" />;
}
