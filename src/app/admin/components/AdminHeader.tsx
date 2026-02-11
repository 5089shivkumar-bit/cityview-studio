"use client";

import { Bell, Search } from 'lucide-react';

interface AdminHeaderProps {
    title: string;
}

export default function AdminHeader({ title }: AdminHeaderProps) {
    return (
        <header className="h-24 bg-white border-b border-airbnb-light flex items-center justify-between px-10 sticky top-0 z-40 shadow-sm">
            <h1 className="text-2xl font-extrabold text-airbnb-black tracking-tight">{title}</h1>

            <div className="flex items-center gap-6">
                <div className="relative group">
                    <Search className="w-5 h-5 text-airbnb-gray absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-airbnb-black transition-colors" />
                    <input
                        type="text"
                        placeholder="Search bookings..."
                        className="pl-10 pr-4 py-2 bg-gray-50 border border-airbnb-light rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 w-64 transition-all"
                    />
                </div>

                <button className="p-2 text-airbnb-gray hover:bg-gray-50 rounded-full relative transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-airbnb-red rounded-full border-2 border-white"></span>
                </button>

                <div className="flex items-center gap-3 pl-4 border-l border-airbnb-light">
                    <div className="text-right">
                        <p className="text-sm font-semibold text-airbnb-black">Admin User</p>
                        <p className="text-xs text-airbnb-gray">Property Manager</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
                        AD
                    </div>
                </div>
            </div>
        </header>
    );
}
