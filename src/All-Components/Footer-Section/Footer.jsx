import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        <div>
          <div className="flex justify-center md:justify-start items-center gap-3 mb-4">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              className="fill-white"
            >
              <path d="M22.672 15.226l-2.432.811.841 2.515c.33 1.019-.209 2.127-1.23 2.456-1.15.325-2.148-.321-2.463-1.226l-.84-2.518-5.013 1.677.84 2.517c.391 1.203-.434 2.542-1.831 2.542-.88 0-1.601-.564-1.86-1.314l-.842-2.516-2.431.809c-1.135.328-2.145-.317-2.463-1.229-.329-1.018.211-2.127 1.231-2.456l2.432-.809-1.621-4.823-2.432.808c-1.355.384-2.558-.59-2.558-1.839 0-.817.509-1.582 1.327-1.846l2.433-.809-.842-2.515c-.33-1.02.211-2.129 1.232-2.458 1.02-.329 2.13.209 2.461 1.229l.842 2.515 5.011-1.677-.839-2.517c-.403-1.238.484-2.553 1.843-2.553.819 0 1.585.509 1.85 1.326l.841 2.517 2.431-.81c1.02-.33 2.131.211 2.461 1.229.332 1.018-.21 2.126-1.23 2.456l-2.433.809 1.622 4.823 2.433-.809c1.242-.401 2.557.484 2.557 1.838 0 .819-.51 1.583-1.328 1.847z" />
            </svg>
            <h2 className="text-2xl font-bold tracking-wide">
              Hero.IO Tech Solution
            </h2>
          </div>
          <p className="opacity-90">Innovating reliable tech since 1992</p>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-gray-200 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-200 transition">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-200 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-200 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex justify-center md:justify-start gap-5">
            
            <a href="#" className="hover:scale-110 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                className="fill-white hover:fill-blue-300 transition-colors"
              >
                <path d="M24 4.557a9.93 9.93 0 0 1-2.828.775A4.932 4.932 0 0 0 23.337 3c-.951.564-2.005.974-3.127 1.195A4.918 4.918 0 0 0 16.616 3c-2.72 0-4.932 2.208-4.932 4.932 0 .39.044.765.128 1.124C7.728 8.84 4.1 6.86 1.671 3.884a4.936 4.936 0 0 0-.666 2.475c0 1.708.87 3.215 2.19 4.099a4.903 4.903 0 0 1-2.229-.616v.062c0 2.385 1.697 4.374 3.946 4.826a4.935 4.935 0 0 1-2.224.084c.63 1.963 2.445 3.392 4.6 3.432A9.875 9.875 0 0 1 0 19.54 13.936 13.936 0 0 0 7.548 21.75c9.142 0 14.307-7.721 13.995-14.646A10.004 10.004 0 0 0 24 4.557z" />
              </svg>
            </a>
            
            <a href="#" className="hover:scale-110 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                className="fill-white hover:fill-red-400 transition-colors"
              >
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zM9 15.999v-8l8 3.993-8 4.007z" />
              </svg>
            </a>
            
            <a href="#" className="hover:scale-110 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                className="fill-white hover:fill-blue-400 transition-colors"
              >
                <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      
      <div className="border-t border-white/20 my-8 mx-auto w-4/5"></div>

      <p className="text-center text-sm opacity-80">
        © {new Date().getFullYear()} Hero.IO Tech Solution. — All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
