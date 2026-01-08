// import React from 'react'
// import { Link } from "react-router-dom";


// function Navbar() {
//     return (
//         <nav className="bg-white shadow-md">
//             <div className=" max-w-6xl mx-auto px-4">
//                 <div className=" flex justify-between items-center py-4">
//                     {/* Logo / Restaurant Name */}
//                     <div>
//                         <Link to="/" className="text-2xl font-bold text-indigo-600">
//                             FreshBite
//                         </Link>
//                     </div>

//                     {/* Navigation Links */}
//                     <ul className="flex space-x-8">
//                         <li>
//                             <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">
//                                 Home
//                             </Link>
//                         </li>
//                         <li>
//                             <Link to="/menu" className="text-gray-700 hover:text-indigo-600 font-medium">
//                                 Menu
//                             </Link>
//                         </li>
//                         <li>
//                             <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium">
//                                 About
//                             </Link>
//                         </li>
//                         <li>
//                             <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium">
//                                 Contact
//                             </Link>
//                         </li>
//                     </ul>
//                 </div>
//             </div>
//         </nav>
//     )
// }

// export default Navbar

import React, { useState } from "react";
import { Link } from "react-router-dom";
// import { Menu, X } from "lucide-react"; // optional icons, you can replace with your SVG

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex justify-between items-center py-4">

                    {/* Logo */}
                    <div>
                        <Link to="/" className="text-2xl font-bold text-indigo-600">
                            FreshBite
                        </Link>
                    </div>

                    {/* Desktop Links */}
                    <ul className="hidden md:flex space-x-8">
                        <li>
                            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/menu" className="text-gray-700 hover:text-indigo-600 font-medium">
                                Menu
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium">
                                Contact
                            </Link>
                        </li>
                    </ul>

                    {/* Mobile Hamburger */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 focus:outline-none text-2xl">
                            {isOpen ? "✖" : "☰"}
                        </button>

                    </div>

                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <ul className="md:hidden flex flex-col space-y-4 pb-4 text-center">
                        <li>
                            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium" onClick={() => setIsOpen(false)}>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/menu" className="text-gray-700 hover:text-indigo-600 font-medium" onClick={() => setIsOpen(false)}>
                                Menu
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium" onClick={() => setIsOpen(false)}>
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium" onClick={() => setIsOpen(false)}>
                                Contact
                            </Link>
                        </li>
                    </ul>
                )}

            </div>
        </nav>
    );
}

export default Navbar;

