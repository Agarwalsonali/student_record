import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


axios.defaults.baseURL = import.meta.env.VITE_API_URL;

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);


  const [role, setRole] = useState(null);

  
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/auth/me");

      if (data.success) {
        setUser(data.user);
        setRole(data.user.role);
      }
    } catch (error) {
      console.log("User not authenticated");
    }
  };


  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
    setRole(null);

    axios.defaults.headers.common["Authorization"] = "";

    toast.success("Logged out successfully!");
    navigate("/login");
  };

 
  useEffect(() => {
    const savedToken = localStorage.getItem("token");

    if (savedToken) {
      setToken(savedToken);
      axios.defaults.headers.common["Authorization"] = savedToken;
    }
  }, []);

 
  useEffect(() => {
    if (token) {
      fetchUser();
    }
  }, [token]);

  
  const value = {
    token,
    setToken,
    user,
    setUser,
    role,
    setRole,
    showLogin,
    setShowLogin,
    logout,
    navigate,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};


export const useAppContext = () => useContext(AppContext);
