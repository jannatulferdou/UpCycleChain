import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../JoinWebsite/firebase/firebaseConfig";


export function useAuth() {
  const [user, loading, error] = useAuthState(auth);
  return {
    user,
    loading,
    error,
    isAuthenticated: !!user,
  };
}
