import React from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useAppContext } from "../context/AppContext";

axios.defaults.baseURL = import.meta.env.VITE_API_URL;

const Login = () => {
  const { setToken, setUser, setShowLogin } = useAppContext();

  const [mode, setMode] = React.useState("login");
  const [role, setRole] = React.useState("FACULTY");

  const [Name, setName] = React.useState("");
  const [Email, setEmail] = React.useState("");
  const [Password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let endpoint =
        mode === "login"
          ? role === "ADMIN"
            ? "/auth/admin/login"
            : "/auth/faculty/login"
          : role === "ADMIN"
          ? "/auth/admin/register"
          : "/auth/faculty/register";

      const payload =
        mode === "register"
          ? role === "ADMIN"
            ? { Fac_ID: 1, Name, email: Email, password: Password }
            : { Name, Designation: "Professor", Email, Password }
          : role === "ADMIN"
          ? { email: Email, password: Password }
          : { Email, Password };

      const { data } = await axios.post(endpoint, payload);

      if (data.token) {
        setToken(data.token);
        setUser(data.user);

        axios.defaults.headers.common["Authorization"] = data.token;

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      toast.success(data.message);
      resetForm();
      setShowLogin(false); 
    } catch (error) {
      const errMsg =
        error?.response?.data?.message || error.message || "Something went wrong";
      toast.error(errMsg);
    }

    setLoading(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
      onClick={() => setShowLogin(false)}  
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={submitHandler}
        className="bg-white w-96 p-8 rounded-lg shadow-xl"
      >
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">
          {role} {mode === "login" ? "Login" : "Register"}
        </h2>

        {/* ROLE */}
        <label className="text-gray-700">Select Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Admin</option>
        </select>

        {mode === "register" && (
          <>
            <label>Full Name</label>
            <input
              type="text"
              value={Name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-2 rounded mb-4"
              required
            />
          </>
        )}

        <label>Email</label>
        <input
          type="email"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={Password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          required
        />

        <p className="text-sm mb-3">
          {mode === "login" ? "No account?" : "Already have an account?"}
          <span
            className="text-blue-600 cursor-pointer ml-1"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
          >
            Click here
          </span>
        </p>

        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {loading ? "Processing..." : mode === "login" ? "Login" : "Register"}
        </button>

        <ToastContainer />
      </form>
    </div>
  );
};

export default Login;
