import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Function to handle navigation and close menu
  const handleNavigation = (path) => {
    navigate(path);
    setIsOpen(false); // Close the menu
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold">
          Nothing Site
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Navigation Links (Desktop) */}
        <ul className="hidden md:flex space-x-6 text-lg cursor-pointer">
          <li><a onClick={() => handleNavigation("/")} className="hover:text-gray-400 transition">Home</a></li>
          <li><a onClick={() => handleNavigation("/about")} className="hover:text-gray-400 transition">About</a></li>
          <li><a onClick={() => handleNavigation("/vent")} className="hover:text-gray-400 transition">Vent</a></li>
          <li><a onClick={() => handleNavigation("/contact")} className="hover:text-gray-400 transition">Contact</a></li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col items-center space-y-4 bg-gray-800 py-4 mt-2 rounded-lg cursor-pointer transition-all duration-300">
          <li><a onClick={() => handleNavigation("/")} className="block text-lg hover:text-gray-400 transition">Home</a></li>
          <li><a onClick={() => handleNavigation("/about")} className="block text-lg hover:text-gray-400 transition">About</a></li>
          <li><a onClick={() => handleNavigation("/vent")} className="block text-lg hover:text-gray-400 transition">Vent</a></li>
          <li><a onClick={() => handleNavigation("/contact")} className="block text-lg hover:text-gray-400 transition">Contact</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
