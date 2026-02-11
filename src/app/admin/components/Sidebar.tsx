"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    CalendarDays,
    Users,
    Settings,
    LogOut
} from 'lucide-react';

const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { name: 'Bookings', icon: CalendarDays, href: '/admin?view=bookings' },
    { name: 'Reports', icon: CalendarDays, href: '/admin?view=reports' },
    { name: 'Guests', icon: Users, href: '/admin?view=guests' },
    { name: 'Settings', icon: Settings, href: '/admin/settings' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-airbnb-light flex flex-col z-50">
            <div className="p-6">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-airbnb-red rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xl">C</span>
                    </div>
                    <span className="font-bold text-xl text-airbnb-black">CityView</span>
                </Link>
            </div>

            <nav className="flex-1 px-4 py-6 flex flex-col gap-2">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href || (pathname === '/admin' && item.href.includes(new URLSearchParams(window.location.search).get('view') || 'dashboard'));
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive
                                ? 'bg-blue-50 text-blue-600 font-bold shadow-sm'
                                : 'text-airbnb-gray hover:bg-gray-50 hover:text-airbnb-black'
                                }`}
                        >
                            <item.icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-airbnb-gray group-hover:text-airbnb-black'}`} />
                            <span className="text-[15px]">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-airbnb-light">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-airbnb-gray hover:text-airbnb-red hover:bg-red-50 rounded-xl transition-all duration-200">
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
}
