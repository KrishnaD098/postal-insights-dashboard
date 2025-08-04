//account/src/app/sidebar.tsx
'use client'
import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, Home, Settings, BarChart3, Menu, X } from 'lucide-react';

export default function Sidebar() {
    const [isMasterOpen, setMasterOpen] = useState(false);
    const [isReportsOpen, setReportsOpen] = useState(false);
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    return (
        <>
            {/* Hamburger Menu Button */}
            <button
                onClick={() => setSidebarOpen(!isSidebarOpen)}
                className="fixed top-4 left-4 z-50 p-2 bg-slate-800 text-white rounded-lg shadow-lg hover:bg-slate-700 transition-colors duration-200 lg:hidden"
            >
                {isSidebarOpen ? (
                    <X className="w-6 h-6" />
                ) : (
                    <Menu className="w-6 h-6" />
                )}
            </button>

            {/* Overlay for mobile */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            {/* Sidebar */}
            <div className={`fixed lg:static w-64 h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-2xl transform transition-transform duration-300 ease-in-out z-40 ${
                isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
            }`}>
                {/* Header */}
                <div className="p-6 border-b border-slate-700">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white">Accountiez</h2>
                        {/* Close button for mobile */}
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="p-1 hover:bg-slate-700 rounded lg:hidden"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="p-4">
                    <ul className="space-y-2">
                        {/* Dashboard Link */}
                        <li>
                            <Link
                                href="http://localhost:3002"
                                className="flex items-center p-3 rounded-lg hover:bg-slate-700/50 transition-all duration-200 group"
                            >
                                <Home className="w-5 h-5 mr-3 text-slate-400 group-hover:text-white transition-colors" />
                                <span className="font-medium">Dashboard</span>
                            </Link>
                        </li>

                        {/* Master Dropdown */}
                        <li>
                            <button
                                onClick={() => setMasterOpen(!isMasterOpen)}
                                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-slate-700/50 transition-all duration-200 group"
                            >
                                <div className="flex items-center">
                                    <Settings className="w-5 h-5 mr-3 text-slate-400 group-hover:text-white transition-colors" />
                                    <span className="font-medium">Master</span>
                                </div>
                                <div className="transition-transform duration-200">
                                    {isMasterOpen ? (
                                        <ChevronDown className="w-4 h-4 text-slate-400" />
                                    ) : (
                                        <ChevronRight className="w-4 h-4 text-slate-400" />
                                    )}
                                </div>
                            </button>

                            {/* Submenu with smooth animation */}
                            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                isMasterOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                            }`}>
                                <ul className="mt-2 ml-8 space-y-1">
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Pincode Management
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Post Office Master
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Branch Types
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Delivery Status
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Regions & Districts
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Service Types
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </li>

                        {/* Reports Dropdown */}
                        <li>
                            <button
                                onClick={() => setReportsOpen(!isReportsOpen)}
                                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-slate-700/50 transition-all duration-200 group"
                            >
                                <div className="flex items-center">
                                    <BarChart3 className="w-5 h-5 mr-3 text-slate-400 group-hover:text-white transition-colors" />
                                    <span className="font-medium">Reports</span>
                                </div>
                                <div className="transition-transform duration-200">
                                    {isReportsOpen ? (
                                        <ChevronDown className="w-4 h-4 text-slate-400" />
                                    ) : (
                                        <ChevronRight className="w-4 h-4 text-slate-400" />
                                    )}
                                </div>
                            </button>

                            {/* Reports Submenu with smooth animation */}
                            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                isReportsOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                            }`}>
                                <ul className="mt-2 ml-8 space-y-1">
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Post Office Report
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Branch Analysis
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Delivery Statistics
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="flex items-center p-2 text-sm rounded-md hover:bg-slate-700/30 transition-colors duration-200 text-slate-300 hover:text-white"
                                        >
                                            <div className="w-2 h-2 bg-slate-500 rounded-full mr-3"></div>
                                            Regional Summary
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </li>
                    </ul>
                </nav>

                {/* Footer */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
                    <div className="text-xs text-slate-400 text-center">
                        © 2025 Your App
                    </div>
                </div>
            </div>
        </>
    );
}