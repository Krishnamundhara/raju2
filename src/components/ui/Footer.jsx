// import React from 'react';
// import { FaInstagram,  FaFacebookF,
//   FaTwitter,
//   FaYoutube,
//   FaStore,
//   FaPhoneAlt } from 'react-icons/fa';

// const Footer = () => {
//   return (
//     <footer className="bg-gray-100 text-gray-900 py-6 px-4 mt-10">
//       <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        
//         {/* Brand */}
//         <div className="text-xl font-bold mb-4 md:mb-0">
//           ⚡ Raju Industries
//         </div>

//         {/* Links */}
//         <div className="flex gap-6 text-sm">
//           <a href="/about" className="hover:underline">About</a>
//           <a href="/products" className="hover:underline">Products</a>
//           <a href="/contact" className="hover:underline">Contact</a>
//         </div>

//         {/* Social Icons */}
//         {/* instagram, facebook ,x,youtube, indiamart,justdial */}
//         <div className="flex gap-4 mt-4 md:mt-0">
//           {/* <a href="https://github.com" target="_blank" rel="noopener noreferrer">
//             <FaGithub className="text-2xl hover:text-gray-400" />
//           </a>
//           <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
//             <FaLinkedin className="text-2xl hover:text-gray-400" />
//           </a> */}
//           <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
//             <FaInstagram className="text-2xl hover:text-pink-500" />
//           </a>
//           <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
//             <FaFacebookF className="text-2xl hover:text-blue-600" />
//           </a>
//           <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
//             <FaYoutube className="text-2xl hover:text-red-600" />
//           </a>
//           <a href="https://x.com" target="_blank" rel="noopener noreferrer">
//             <FaTwitter className="text-2xl hover:text-blue-400" />
//           </a>
//           <a href="https://indiamart.com" target="_blank" rel="noopener noreferrer">
//             <FaStore className="text-2xl hover:text-red-600" />
//           </a>
//           <a href="https://justdial.com" target="_blank" rel="noopener noreferrer">
//             <FaPhoneAlt className="text-2xl hover:text-green-600" />
//           </a>
//         </div>
//       </div>

//       {/* Copyright */}
//       <div className="text-center text-sm mt-4 text-gray-500">
//         © {new Date().getFullYear()} Raju Industries. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;





import React from 'react';
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaStore,
  FaPhoneAlt
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 py-8 px-4 border-t border-gray-200">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

        {/* Left: Brand */}
        <div className="text-lg font-semibold">
          Raju Industries
          <div className="text-sm text-gray-500 mt-1">Empowering Manufacturing Since 1993</div>
        </div>

        {/* Middle: Navigation */}
        <div className="flex justify-center gap-6 text-sm">
          <a href="/about" className="hover:text-blue-600 transition">About</a>
          <a href="/products" className="hover:text-blue-600 transition">Products</a>
          <a href="/contact" className="hover:text-blue-600 transition">Contact</a>
        </div>

        {/* Right: Social Links */}
        <div className="flex justify-end gap-4 text-gray-600">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram className="text-xl hover:text-pink-500 transition" />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebookF className="text-xl hover:text-blue-700 transition" />
          </a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">
            <FaTwitter className="text-xl hover:text-blue-500 transition" />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <FaYoutube className="text-xl hover:text-red-600 transition" />
          </a>
          <a href="https://indiamart.com" target="_blank" rel="noopener noreferrer" aria-label="IndiaMART">
            <FaStore className="text-xl hover:text-indigo-600 transition" />
          </a>
          <a href="https://justdial.com" target="_blank" rel="noopener noreferrer" aria-label="Justdial">
            <FaPhoneAlt className="text-xl hover:text-green-600 transition" />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-xs text-gray-400 mt-6">
        © {new Date().getFullYear()} Raju Industries. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
