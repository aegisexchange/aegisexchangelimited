import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/site/Logo";
import {
  LayoutDashboard,
  Folder,
  FileLock2,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

const nav = [
  {
    section: "Workspace",
    items: [
      { to: "/portal/dashboard", label: "Overview", icon: LayoutDashboard, badge: null as string | null },
      { to: "/portal/cases", label: "My Cases", icon: Folder, badge: "3" },
      { to: "/portal/vault", label: "Document Vault", icon: FileLock2, badge: null },
      { to: "/portal/messages", label: "Messages", icon: MessageSquare, badge: "2" },
    ],
  },
  {
    section: "Account",
    items: [
      { to: "/portal/settings", label: "Settings", icon: Settings, badge: null as string | null },
    ],
  },
] as const;

export function AppShell({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle?: string;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false);
    setNotifOpen(false);
  }, [pathname]);

  const NavList = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {nav.map((group) => (
        <div key={group.section} className={mobile ? "mt-6 first:mt-0" : "mt-8 first:mt-10"}>
          <div className="px-3 text-[10px] uppercase tracking-[0.22em] text-bone/40 mb-2">
            {group.section}
          </div>
          <div className="space-y-0.5">
            {group.items.map(({ to, label, icon: Icon, badge }) => {
              const active = pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`group relative flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors ${
                    active
                      ? "bg-bone/[0.08] text-bone"
                      : "text-bone/60 hover:text-bone hover:bg-bone/[0.04]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      active ? "text-gold" : "text-bone/50 group-hover:text-gold/80"
                    }`}
                  />
                  <span className="flex-1">{label}</span>
                  {badge && (
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-sm bg-gold/15 text-gold">
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );

  const SidebarInner = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <Link to="/" aria-label="Home">
          <Logo light />
        </Link>
        <button
          onClick={() => setOpen(false)}
          className="lg:hidden text-bone/60 hover:text-bone"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Case pill */}
      <div className="mt-6 rounded-sm border border-bone/10 bg-bone/[0.04] p-3">
        <div className="text-[10px] uppercase tracking-[0.22em] text-gold">Active case</div>
        <div className="mt-1 text-sm text-bone">AGS-482910</div>
        <div className="mt-2 flex items-center gap-2 text-[11px] text-bone/60">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-gold/70 opacity-75 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          Phase 03 · On track
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto -mx-1 px-1">
        <NavList />
      </nav>

      <div className="mt-6 border-t border-bone/10 pt-4 space-y-1">
        <Link
          to="/faq"
          className="flex items-center gap-3 rounded-sm px-3 py-2 text-sm text-bone/60 hover:text-bone hover:bg-bone/[0.04]"
        >
          <HelpCircle className="h-4 w-4" /> Help & FAQ
        </Link>
        <Link
          to="/portal"
          className="flex items-center gap-3 rounded-sm px-3 py-2 text-sm text-bone/60 hover:text-gold"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </Link>
        <div className="mt-3 flex items-center gap-2 px-3 text-[10px] text-bone/40">
          <ShieldCheck className="h-3 w-3 text-gold" /> AES-256 · SOC 2 aligned
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-secondary flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex sticky top-0 h-screen w-[272px] shrink-0 bg-navy text-bone p-6 border-r border-navy-800">
        {SidebarInner}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-navy/60 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] bg-navy text-bone p-6 lg:hidden"
            >
              {SidebarInner}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-hairline">
          <div className="px-4 md:px-8 py-4 flex items-center gap-4">
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden -ml-1 h-9 w-9 grid place-items-center rounded-sm text-navy hover:bg-secondary"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0 flex-1">
              <div className="eyebrow text-[10px]">Client Portal</div>
              <h1 className="mt-0.5 font-serif text-xl md:text-2xl text-navy truncate">
                {title}
              </h1>
            </div>

            {/* Search */}
            <div className="hidden md:flex relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Search case, file, message…"
                className="w-full rounded-sm border border-hairline bg-card pl-9 pr-3 py-2 text-sm focus:border-navy focus:outline-none"
              />
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((v) => !v)}
                className="relative h-9 w-9 grid place-items-center rounded-sm border border-hairline text-navy hover:border-navy transition-colors"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-gold" />
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-80 rounded-sm border border-hairline bg-card shadow-elevated overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-hairline flex items-center justify-between">
                      <div className="font-serif text-sm text-navy">Notifications</div>
                      <button className="text-[11px] text-muted-foreground hover:text-gold">
                        Mark all read
                      </button>
                    </div>
                    <ul className="max-h-80 overflow-y-auto">
                      {[
                        { t: "Freeze request accepted by exchange", d: "2 min ago", dot: true },
                        { t: "Sofia Marchetti sent a message", d: "1 h ago", dot: true },
                        { t: "Forensic report added to vault", d: "Yesterday", dot: false },
                      ].map((n, i) => (
                        <li
                          key={i}
                          className="px-4 py-3 border-b border-hairline last:border-0 hover:bg-secondary flex items-start gap-3"
                        >
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                              n.dot ? "bg-gold" : "bg-transparent"
                            }`}
                          />
                          <div className="flex-1">
                            <div className="text-sm text-navy">{n.t}</div>
                            <div className="text-[11px] text-muted-foreground mt-0.5">
                              {n.d}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/portal/messages"
                      className="block px-4 py-2.5 text-xs text-center text-navy hover:text-gold border-t border-hairline"
                    >
                      View all →
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User */}
            <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-hairline">
              <div className="text-right hidden md:block">
                <div className="text-sm text-navy leading-tight">Marcus Delacroix</div>
                <div className="text-[11px] text-muted-foreground">Case AGS-482910</div>
              </div>
              <div className="h-9 w-9 rounded-full bg-navy text-gold grid place-items-center font-serif shadow-soft">
                M
              </div>
            </div>
          </div>
          {subtitle && (
            <div className="px-4 md:px-8 pb-3 -mt-1 text-sm text-muted-foreground">
              {subtitle}
            </div>
          )}
        </header>

        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="p-4 md:p-8 flex-1"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
