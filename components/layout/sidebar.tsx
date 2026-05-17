"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  CreditCard,
  Settings,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  BarChart2,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUserStore } from "@/store/user-store";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { href: "/dashboard",             icon: LayoutDashboard, label: "Dashboard" },
      { href: "/dashboard/signals",     icon: BarChart2,       label: "My Signals" },
      { href: "/dashboard/indicators",  icon: TrendingUp,      label: "Indicators" },
    ],
  },
  {
    label: "Account",
    items: [
      { href: "/dashboard/academy",     icon: BookOpen,        label: "Academy" },
      { href: "/dashboard/billing",     icon: CreditCard,      label: "Billing" },
      { href: "/dashboard/discord",     icon: MessageSquare,   label: "Discord" },
      { href: "/dashboard/settings",    icon: Settings,        label: "Settings" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUserStore();

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 56 : 220 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative flex flex-col h-full bg-bg-elevated border-r border-border overflow-hidden shrink-0"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-3.5 h-14 border-b border-border shrink-0">
        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-accent-green/10 border border-accent-green/20 shrink-0">
          <TrendingUp size={14} className="text-accent-green" />
        </div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
              className="text-sm font-display font-semibold text-text-primary whitespace-nowrap overflow-hidden"
            >
              Trade<span className="text-accent-green">Market</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-4 p-2 flex-1 overflow-y-auto overflow-x-hidden">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-0.5">
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-2 py-1 text-2xs font-mono font-semibold text-text-muted tracking-[0.1em] uppercase"
                >
                  {group.label}
                </motion.span>
              )}
            </AnimatePresence>

            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={cn(
                    "relative flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm transition-colors duration-150",
                    isActive
                      ? "bg-accent-green/10 text-accent-green"
                      : "text-text-secondary hover:text-text-primary hover:bg-bg-overlay"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-lg bg-accent-green/10"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.35 }}
                    />
                  )}
                  <Icon
                    size={15}
                    className={cn("relative z-10 shrink-0", isActive && "text-accent-green")}
                  />
                  <AnimatePresence>
                    {!sidebarCollapsed && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.12 }}
                        className="relative z-10 whitespace-nowrap text-xs font-medium"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom: logout */}
      <div className="p-2 border-t border-border shrink-0">
        <button
          className="flex items-center gap-2.5 w-full px-2 py-2 rounded-lg text-xs text-text-muted hover:text-accent-red hover:bg-accent-red-glow transition-colors duration-150"
          title={sidebarCollapsed ? "Sign out" : undefined}
        >
          <LogOut size={14} className="shrink-0" />
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
              >
                Sign out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-[4.5rem] flex items-center justify-center w-6 h-6 rounded-full bg-bg-elevated border border-border text-text-muted hover:text-text-primary hover:border-border-strong transition-colors duration-150 z-10"
      >
        {sidebarCollapsed ? <ChevronRight size={11} /> : <ChevronLeft size={11} />}
      </button>
    </motion.aside>
  );
}
