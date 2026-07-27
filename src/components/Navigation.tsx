import { NavLink } from "react-router-dom";
import { Home, BookOpen, PhoneCall, Shield, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "../utils";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/rights", icon: BookOpen, label: "Rights & Laws" },
    { to: "/helplines", icon: PhoneCall, label: "Helplines & NGOs" },
    { to: "/chat", icon: Shield, label: "Secure Legal Chat" },
  ];

  return (
    <nav className="bg-[#0b4d3c] text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-[#a3e4d7]" />
            <span className="font-bold text-xl tracking-wide">HerVoice<span className="text-[#a3e4d7]">Pakistan</span></span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {links.map(({ to, icon: Icon, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) => cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive ? "bg-[#083b2e] text-white" : "text-gray-300 hover:bg-[#0d614b] hover:text-white"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-[#0d614b] focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0a4536]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium",
                  isActive ? "bg-[#083b2e] text-white" : "text-gray-300 hover:bg-[#0d614b] hover:text-white"
                )}
              >
                <Icon className="w-5 h-5" />
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
