import { Link } from "react-router-dom";
import logo from "../../assets/logo.bmp";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import './Navbar.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'navbar-scrolled' : ''} ${darkMode ? 'navbar-dark' : 'navbar-light'}`}>
      <nav className="container mx-auto flex flex-wrap justify-between items-center px-4 sm:px-6 py-4">
        {/* Logo and Company Name */}
        <Link 
          to="/" 
          className="logo-container flex items-center gap-3 group transition-all duration-300"
        >
          <img 
            src={logo} 
            alt="Raju Industries Logo" 
            className="h-8 sm:h-10 w-auto transform group-hover:scale-105 transition-transform duration-300" 
          />
          <span className={`text-lg sm:text-xl font-bold transition-all duration-300 ${darkMode ? 'text-white' : 'bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-blue-800'}`}>
            Raju Industries
          </span>
        </Link>

        {/* Theme Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md transition-colors duration-200"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          
          <button 
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
            aria-label="Toggle mobile menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Navigation Links */}
        <ul className={`${
          isMenuOpen ? 'flex mobile-menu' : 'hidden'
        } lg:flex flex-col lg:flex-row w-full lg:w-auto gap-4 lg:gap-8 items-center mt-4 lg:mt-0`}>
          {[
            { to: "/", text: "Home" },
            { to: "/about", text: "About" },
            { to: "/products", text: "Products" },
            { to: "/contact", text: "Contact" },
          ].map((link) => (
            <li key={link.text}>
              <Link
                to={link.to}
                className="nav-link block py-2 px-4 rounded-md text-base font-medium relative group transition-colors duration-300"
              >
                {link.text}
                <span className="absolute inset-0 bg-blue-50 dark:bg-blue-900/30 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-md -z-10"></span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

// import { Link } from "react-router-dom";

// import logo from "../../assets/logo.bmp";

// // Navbar component definition
// export default function Navbar() {
//   return (
//     // Sticky header with white background and shadow
//     <header className="bg-white shadow sticky top-0 z-50">
//       <nav className="container mx-auto flex justify-between items-center px-6 py-4">

//         {/* Logo + Company Name (both are wrapped in a Link to redirect to Home) */}
//         <Link to="/" className="flex items-center space-x-2">
//           {/* Logo image (height and width adjusted) */}
//           <img src={logo} alt="Raju Industries Logo" className="h-8 w-8" />

//           {/* Company name styled as bold and large */}
//           <span className="text-xl font-bold text-gray-800">Raju Industries</span>
//         </Link>

//         {/* Right-side navigation menu */}
//         <ul className="flex space-x-6 items-center text-gray-700">
//           {/* Each Link navigates to a different page */}
//           <li>
//             <Link to="/">Home</Link>
//           </li>
//           <li>
//             <Link to="/about">About</Link>
//           </li>
//           <li>
//             <Link to="/products">Products</Link>
//           </li>
//           <li>
//             <Link to="/contact">Contact</Link>
//           </li>
//         </ul>
//       </nav>
//     </header>
//   );
// }
