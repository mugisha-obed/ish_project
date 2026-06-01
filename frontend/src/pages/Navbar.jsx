import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar({ handleLogout }) {
    const [isOpen, setIsOpen] = useState(false);
    
    // Updated IDs to lowercase structural path strings matching your Router configuration
    const menuItems = [
        { path: '/supplier', label: 'Supplier' },
        { path: '/shipment', label: 'Shipment' },
        { path: '/delivery', label: 'Delivery' },
        { path: '/reports', label: 'Reports' }
    ];

    return (
        <nav className="bg-slate-900 text-white w-full md:w-64 md:min-h-screen p-4 flex flex-col justify-between shadow-xl">
            <div>
                <div className="flex justify-between items-center border-b border-slate-700 pb-4 mb-6">
                    <h1 className="text-xl font-bold tracking-wider text-emerald-400">SupplyNet Ltd</h1>
                    {/* Mobile Toggle Button */}
                    <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>☰</button>
                </div>
                
                {/* Main Navigation Links */}
                <div className={`${isOpen ? 'block' : 'hidden'} md:block space-y-2`}>
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsOpen(false)} // Safely closes mobile overlay drawer on click
                            className={({ isActive }) => `
                                block w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                                    isActive 
                                    ? 'bg-emerald-600 text-white shadow-lg' 
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }
                            `}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>
            </div>
            
            {/* Session Action Footer */}
            <div className={`${isOpen ? 'block' : 'hidden'} md:block mt-4 border-t border-slate-700 pt-4`}>
                <button 
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-red-400 hover:bg-red-950/40 hover:text-red-300 rounded-lg font-medium transition-all"
                >
                    Logout Option
                </button>
            </div>
        </nav>
    );
}