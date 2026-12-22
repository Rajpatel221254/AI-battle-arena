import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../modules/auth/hooks/useAuth";
import { ArenaLogoMark, MenuIcon } from "./Icons";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!isAuthenticated) {
    return null;
  }

  const navLinks = [
    { to: "/dashboard", label: "Overview" },
    { to: "/battle", label: "Battle" },
    { to: "/history", label: "History" },
  ];

  const isActive = (path: string) => location.pathname === path;

  const initials = user?.name
    ? user.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("")
    : "U";

  return (
    <header className="sticky top-0 z-40 w-full h-14 bg-surface/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
        {/* Left: Brand + Environment Tag */}
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            to="/dashboard"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-7 h-7 rounded-md bg-elevated border border-border-strong flex items-center justify-center text-ink group-hover:border-ink-subtle transition-colors duration-150">
              <ArenaLogoMark className="w-4 h-4" />
            </div>
            <span className="font-display font-semibold tracking-tight text-ink text-sm sm:text-base">
              Arena
            </span>
          </Link>
          <span className="text-border-strong font-mono text-sm select-none hidden sm:inline">
            /
          </span>
          <span className="font-mono text-[11px] text-ink-muted bg-elevated border border-border px-2 py-0.5 rounded hidden sm:inline-flex items-center">
            eval-prod
          </span>
        </div>

        {/* Center: Primary Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-6 h-full" aria-label="Primary">
          {navLinks.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`h-full inline-flex items-center text-sm transition-colors duration-150 border-b-2 ${
                  active
                    ? "text-ink font-medium border-accent"
                    : "text-ink-muted hover:text-ink border-transparent"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: User Pill + Sign out + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-elevated border border-border">
            <span className="w-5 h-5 rounded-full bg-border-strong text-ink font-mono text-[10px] font-semibold flex items-center justify-center">
              {initials}
            </span>
            <span className="text-xs font-medium text-ink max-w-[140px] truncate">
              {user?.name || "User"}
            </span>
          </div>

          <button
            type="button"
            onClick={logout}
            className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-md text-xs font-medium text-ink-muted hover:text-ink hover:bg-elevated transition-colors duration-150 cursor-pointer"
          >
            Sign out
          </button>

          {/* Mobile trigger */}
          <div className="md:hidden relative">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="p-2 rounded-md text-ink-muted hover:text-ink hover:bg-elevated border border-transparent hover:border-border transition-colors duration-150 cursor-pointer"
            >
              <MenuIcon className="w-4 h-4" />
            </button>

            {mobileOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-lg bg-surface border border-border shadow-2xl shadow-black/60 py-1.5 animate-enter">
                <div className="px-3.5 py-2 border-b border-border flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-border-strong text-ink font-mono text-[10px] font-semibold flex items-center justify-center">
                    {initials}
                  </span>
                  <span className="text-xs font-medium text-ink truncate">
                    {user?.name}
                  </span>
                </div>
                <div className="py-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3.5 py-2 text-sm transition-colors duration-150 ${
                        isActive(link.to)
                          ? "text-ink font-medium bg-elevated"
                          : "text-ink-muted hover:text-ink hover:bg-elevated/60"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="pt-1 border-t border-border">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-3.5 py-2 text-xs font-medium text-lose hover:bg-elevated/60 transition-colors duration-150 cursor-pointer"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
