"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserCircle, QrCode, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  {
    href: "/profile",
    label: "My ID",
    icon: UserCircle,
  },
  {
    href: "/scan",
    label: "Scan",
    icon: QrCode,
  },
  {
    href: "/contacts",
    label: "Contacts",
    icon: Users,
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 z-50 pointer-events-none">
      <div className="pointer-events-auto max-w-md mx-auto glass rounded-2xl flex items-center justify-around p-2 shadow-2xl shadow-primary/20">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300",
                isActive ? "text-primary" : "text-muted hover:text-slate-200"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-primary/10 rounded-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className={cn("w-6 h-6", isActive && "fill-current opacity-20")} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium mt-1">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

