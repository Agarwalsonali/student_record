import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

 
  const { user, role, logout, setShowLogin } = useAppContext();

  return (
    <nav className="bg-blue-700 text-white px-6 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <h2 className="text-xl font-bold tracking-wide">
          Student Records System
        </h2>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 items-center">

          <Link className="hover:text-yellow-300" to="/">
            Home
          </Link>

          {/* ADMIN MENU */}
          {role === "ADMIN" && (
            <>
              <Link className="hover:text-yellow-300" to="/students">Students</Link>
              <Link className="hover:text-yellow-300" to="/courses">Courses</Link>
              <Link className="hover:text-yellow-300" to="/faculty">Faculty</Link>
              <Link className="hover:text-yellow-300" to="/semesters">Semesters</Link>
              <Link className="hover:text-yellow-300" to="/enroll">Enrollment</Link>
              <Link className="hover:text-yellow-300" to="/lectures">Lectures</Link>
            </>
          )}

          {/* FACULTY MENU */}
          {role === "FACULTY" && (
            <>
              <Link className="hover:text-yellow-300" to="/students">Students</Link>
              <Link className="hover:text-yellow-300" to="/courses">Courses</Link>
              <Link className="hover:text-yellow-300" to="/lectures">Lectures</Link>
              <Link className="hover:text-yellow-300" to="/attendance">Attendance</Link>
            </>
          )}

          {/* Auth Buttons */}
          {!user ? (
            <button
              onClick={() => setShowLogin(true)}
              className="bg-yellow-400 text-black px-4 py-1 rounded-md hover:bg-yellow-500"
            >
              Login
            </button>
          ) : (
            <button
              onClick={() => {
                logout();
                setShowLogin(true);  // show login modal after logout
              }}
              className="bg-red-500 px-4 py-1 rounded-md hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-600 text-white p-4 space-y-3">

          <Link className="block hover:text-yellow-300" to="/">Home</Link>

          {/* Admin Menu */}
          {role === "ADMIN" && (
            <>
              <Link className="block hover:text-yellow-300" to="/students">Students</Link>
              <Link className="block hover:text-yellow-300" to="/courses">Courses</Link>
              <Link className="block hover:text-yellow-300" to="/faculty">Faculty</Link>
              <Link className="block hover:text-yellow-300" to="/semesters">Semesters</Link>
              <Link className="block hover:text-yellow-300" to="/enroll">Enrollment</Link>
              <Link className="block hover:text-yellow-300" to="/lectures">Lectures</Link>
            </>
          )}

          {/* Faculty Menu */}
          {role === "FACULTY" && (
            <>
              <Link className="block hover:text-yellow-300" to="/students">Students</Link>
              <Link className="block hover:text-yellow-300" to="/courses">Courses</Link>
              <Link className="block hover:text-yellow-300" to="/lectures">Lectures</Link>
              <Link className="block hover:text-yellow-300" to="/attendance">Attendance</Link>
            </>
          )}

          {/* Mobile Login + Logout */}
          {!user ? (
            <button
              onClick={() => setShowLogin(true)}
              className="block bg-yellow-400 text-black px-4 py-1 rounded-md hover:bg-yellow-500"
            >
              Login
            </button>
          ) : (
            <button
              onClick={() => {
                logout();
                setShowLogin(true);
              }}
              className="block bg-red-500 px-4 py-1 rounded-md hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
