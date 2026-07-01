import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiShield,
  FiUser,
  FiArrowRight,
  FiLogOut,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";

// Framer Motion variant for the hover underline effect
const lineVariants = {
  initial: { width: "0%" },
  hover: { width: "100%" },
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  // Navigation items
  const navItems = [
    { name: "Features", href: "/#features" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Testimonials", href: "/#testimonials" },
    { name: "Contact", href: "/#cta-banner" },
    { name: "Fraud Detector", href: "/fraud-detector" },
  ];

  // Global handler for page navigation & smooth anchor scrolling
  const handleNavigation = (href) => {
    if (href.startsWith("/#")) {
      const targetId = href.replace("/", ""); // yield "#features", etc.
      
      if (window.location.pathname === "/") {
        const section = document.querySelector(targetId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        navigate(href);
      }
    } else {
      navigate(href);
    }
    setIsOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    setShowProfile(false);
  };

  const handleProfileClick = () => {
    navigate("/profile");
    setShowProfile(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo - Link to home */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <FiShield className="text-[#17C3B2] text-2xl" />
              <span className="text-xl font-bold text-[#1E2A38]">
                UPI Shield
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                initial="initial"
                whileHover="hover"
                onClick={() => handleNavigation(item.href)}
                className="relative text-[#1E2A38] hover:text-[#17C3B2] transition-colors px-3 py-2 font-medium"
              >
                <span>{item.name}</span>
                <motion.span
                  variants={lineVariants}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-0 h-0.5 bg-[#17C3B2]"
                />
              </motion.button>
            ))}

            {/* User Actions */}
            {isAuthenticated && user ? (
              // User Profile Dropdown
              <div className="relative">
                <motion.button
                  onClick={() => setShowProfile(!showProfile)}
                  className="flex items-center space-x-3 bg-[#17C3B2] hover:bg-[#0D9488] text-white px-5 py-2.5 rounded-lg transition-colors shadow-md font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-6 h-6 bg-white/30 rounded-full flex items-center justify-center text-sm font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="truncate max-w-xs">{user.name}</span>
                </motion.button>

                {/* Dropdown Menu - Wrapped in AnimatePresence for exit animations */}
                <AnimatePresence>
                  {showProfile && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                        <p className="text-sm font-semibold text-[#1E2A38]">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-600">{user.email}</p>
                      </div>

                      <button
                        onClick={handleProfileClick}
                        className="w-full text-left px-4 py-3 text-[#1E2A38] hover:bg-blue-50 flex items-center space-x-2 font-medium"
                      >
                        <FiUser className="text-[#17C3B2]" />
                        <span>My Profile</span>
                      </button>

                      <div className="border-t border-gray-100">
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 flex items-center space-x-2 font-medium"
                        >
                          <FiLogOut />
                          <span>Logout</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                {/* Get Started Button */}
                <motion.button
                  onClick={() => navigate("/signup")}
                  className="flex items-center space-x-2 bg-[#1E2A38] hover:bg-[#0F172A] text-white px-5 py-2.5 rounded-lg transition-colors shadow-md font-medium"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 4px 12px rgba(30, 42, 56, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Get Started</span>
                  <FiArrowRight className="text-lg" />
                </motion.button>

                {/* Login Button */}
                <motion.button
                  onClick={() => navigate("/login")}
                  className="flex items-center space-x-2 bg-[#17C3B2] hover:bg-[#0D9488] text-white px-5 py-2.5 rounded-lg transition-colors shadow-md font-medium"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 4px 12px rgba(23, 195, 178, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiUser className="text-lg" />
                  <span>Login</span>
                </motion.button>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#1E2A38] p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <FiX size={24} className="text-[#FF6B6B]" />
            ) : (
              <FiMenu size={24} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-white py-4 px-4 shadow-lg rounded-b-lg"
            >
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item.href)}
                    className="text-left text-[#1E2A38] hover:text-[#17C3B2] transition-colors px-3 py-2 font-medium border-b border-gray-100"
                  >
                    {item.name}
                  </button>
                ))}

                <div className="flex flex-col space-y-3 pt-2">
                  {isAuthenticated && user ? (
                    <>
                      <div className="px-3 py-2 bg-[#17C3B2]/10 rounded-lg">
                        <p className="font-semibold text-[#1E2A38]">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-600">{user.email}</p>
                      </div>

                      <motion.button
                        onClick={handleProfileClick}
                        className="flex items-center justify-center space-x-2 bg-blue-50 hover:bg-blue-100 text-[#17C3B2] px-4 py-2.5 rounded-lg transition-colors shadow-md font-medium"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <FiUser className="text-lg" />
                        <span>My Profile</span>
                      </motion.button>

                      <motion.button
                        onClick={handleLogout}
                        className="flex items-center justify-center space-x-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2.5 rounded-lg transition-colors shadow-md font-medium"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <FiLogOut className="text-lg" />
                        <span>Logout</span>
                      </motion.button>
                    </>
                  ) : (
                    <>
                      <motion.button
                        onClick={() => handleNavigation("/signup")}
                        className="flex items-center justify-center space-x-2 bg-[#1E2A38] hover:bg-[#0F172A] text-white px-4 py-2.5 rounded-lg transition-colors shadow-md font-medium"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span>Get Started</span>
                        <FiArrowRight className="text-lg" />
                      </motion.button>

                      <motion.button
                        onClick={() => handleNavigation("/login")}
                        className="flex items-center justify-center space-x-2 bg-[#17C3B2] hover:bg-[#0D9488] text-white px-4 py-2.5 rounded-lg transition-colors shadow-md font-medium"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <FiUser className="text-lg" />
                        <span>Login</span>
                      </motion.button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;