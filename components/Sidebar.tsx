"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  Mail,
  BarChart3,
  FileText,
  Settings,
  PlusCircle,
  Home,
} from "lucide-react";

const menuItems = [
  { href: "/", label: "Dashboard", icon: <Home size={20} /> },
  { href: "/customers", label: "Customers", icon: <Users size={20} /> },
  { href: "/campaigns", label: "Campaigns", icon: <Mail size={20} /> },
  { href: "/templates", label: "Templates", icon: <FileText size={20} /> },
  { href: "/analytics", label: "Analytics", icon: <BarChart3 size={20} /> },
  { href: "/settings", label: "Settings", icon: <Settings size={20} /> },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-600">EmailPro</h1>
        <p className="text-sm text-gray-500 mt-1">Marketing Platform</p>
      </div>

      <nav className="px-4">
        <div className="mb-6">
          <Link
            href="/customers/new"
            className="flex items-center gap-3 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusCircle size={20} />
            <span>New Customer</span>
          </Link>
        </div>

        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  pathname === item.href
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

      </nav>
    </aside>
  );
}