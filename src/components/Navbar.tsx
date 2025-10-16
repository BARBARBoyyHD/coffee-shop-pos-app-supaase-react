import { Link, useLocation } from "react-router-dom";
import { Coffee, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "./ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useEffect } from "react";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true); // 👈 show/hide navbar
  const [lastScrollY, setLastScrollY] = useState(0);

  const isActive = (path: string) => location.pathname === path;

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  // 🧭 Detect scroll direction
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // scrolling down → hide navbar
        setIsVisible(false);
      } else {
        // scrolling up → show navbar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const NavLinks = (
    <>
      <Link
        to="/dashboard"
        onClick={closeMenu}
        className={`text-sm font-medium transition-colors hover:text-primary ${
          isActive("/dashboard") ? "text-primary" : "text-muted-foreground"
        }`}
      >
        Dashboard
      </Link>
      <Link
        to="/menu"
        onClick={closeMenu}
        className={`text-sm font-medium transition-colors hover:text-primary ${
          isActive("/menu") ? "text-primary" : "text-muted-foreground"
        }`}
      >
        Menu
      </Link>
      <Link
        to="/menu-list"
        onClick={closeMenu}
        className={`text-sm font-medium transition-colors hover:text-primary ${
          isActive("/menu-list") ? "text-primary" : "text-muted-foreground"
        }`}
      >
        Menu List
      </Link>
      <Link
        to="/orders"
        onClick={closeMenu}
        className={`text-sm font-medium transition-colors hover:text-primary ${
          isActive("/orders") ? "text-primary" : "text-muted-foreground"
        }`}
      >
        Orders
      </Link>
      <Link
        to="/inventory"
        onClick={closeMenu}
        className={`text-sm font-medium transition-colors hover:text-primary ${
          isActive("/inventory") ? "text-primary" : "text-muted-foreground"
        }`}
      >
        Inventory
      </Link>
    </>
  );

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 bg-card border-b border-border shadow-soft transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2">
            <Coffee className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">
              Coffee POS
            </span>
          </Link>

          {/* Desktop Menu */}
          {!isMobile ? (
            <div className="flex items-center gap-6">
              {NavLinks}
              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-border">
                <span className="text-sm text-muted-foreground">
                  {user?.email}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          ) : (
            /* Mobile Hamburger */
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMenu}
                className="p-2"
              >
                {menuOpen ? (
                  <X className="h-6 w-6 text-foreground" />
                ) : (
                  <Menu className="h-6 w-6 text-foreground" />
                )}
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobile && menuOpen && (
          <div className="flex flex-col gap-4 pb-4 border-t border-border animate-slide-down">
            <div className="flex flex-col gap-3 mt-3">{NavLinks}</div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="text-sm text-muted-foreground">
                {user?.email?.length > 15
                  ? user.email.slice(0, 15) + "..."
                  : user?.email}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  logout();
                  closeMenu();
                }}
                className="gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
