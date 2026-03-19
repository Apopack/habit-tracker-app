import { Link } from "wouter";
import { LayoutDashboard, Map, Compass, CalendarCheck, User } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/wayfinding", icon: Map, label: "Map" },
  { path: "/explore", icon: Compass, label: "Explore" },
  { path: "/plan", icon: CalendarCheck, label: "My Plan" },
  { path: "/account", icon: User, label: "Account" },
];

interface BottomNavProps {
  currentPath: string;
  unreadCount: number;
}

export default function BottomNav({ currentPath, unreadCount }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-lg border-t border-gray-100 z-50 pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = currentPath === path;
          return (
            <Link key={path} href={path}>
              <button className="flex flex-col items-center gap-0.5 px-3 py-1 relative">
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={`p-1.5 rounded-xl transition-colors ${
                    isActive ? "bg-primary/10" : ""
                  }`}
                >
                  <Icon
                    size={22}
                    className={isActive ? "text-primary" : "text-gray-400"}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />
                </motion.div>
                <span
                  className={`text-[10px] font-medium ${
                    isActive ? "text-primary" : "text-gray-400"
                  }`}
                >
                  {label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full"
                  />
                )}
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
