import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./components/Login";
import { AppProvider, useAppContext } from "./context/AppContext";

function AppContent() {
  const { showLogin } = useAppContext();

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 mt-10">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>

      {showLogin && <Login />} 
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
