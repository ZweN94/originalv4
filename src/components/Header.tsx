import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isKarriereOpen, setIsKarriereOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    {
      label: "Home",
      href: isHomePage ? "#home" : "/"
    },
    {
      label: "Über Uns",
      href: "/ueber-uns"
    },
    {
      label: "Portfolio",
      href: "/portfolio"
    },
    {
      label: "Karriere",
      href: "/karriere",
      subLinks: [
        { label: "Übersicht", href: "/karriere" },
        { label: "Stellenangebote", href: "/karriere#stellenangebote" }
      ]
    },
    {
      label: "FAQ",
      href: isHomePage ? "#faq" : "/#faq"
    }
  ];

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const renderNavLink = (link: {
    label: string;
    href: string;
    subLinks?: { label: string; href: string }[];
  }) => {
    const baseClasses = "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300";
    
    // If has subLinks, render dropdown with clickable main link
    if (link.subLinks) {
      return (
        <div key={link.label} className="relative group">
          <div className="flex items-center gap-1">
            <Link to={link.href} className={baseClasses}>
              {link.label}
            </Link>
            <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform group-hover:rotate-180" />
          </div>
          <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            <div className="bg-card border border-border rounded-xl shadow-lg py-2 min-w-[180px]">
              {link.subLinks.map((subLink) => (
                <Link
                  key={subLink.label}
                  to={subLink.href}
                  className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                >
                  {subLink.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      );
    }

    const isRouterLink = link.href.startsWith("/") && !link.href.startsWith("/#");
    if (isRouterLink) {
      return (
        <Link key={link.label} to={link.href} className={baseClasses}>
          {link.label}
        </Link>
      );
    }
    
    // Handle anchor links with smooth scroll
    if (link.href.startsWith("#")) {
      return (
        <a 
          key={link.label} 
          href={link.href} 
          onClick={(e) => handleAnchorClick(e, link.href)}
          className={baseClasses}
        >
          {link.label}
        </a>
      );
    }
    
    return (
      <a key={link.label} href={link.href} className={baseClasses}>
        {link.label}
      </a>
    );
  };

  const renderMobileNavLink = (link: {
    label: string;
    href: string;
    subLinks?: { label: string; href: string }[];
  }) => {
    const baseClasses = "text-base font-medium text-foreground hover:text-primary transition-colors py-2";
    
    // If has subLinks, render expandable with direct link
    if (link.subLinks) {
      return (
        <div key={link.label} className="space-y-1">
          <div className="flex items-center justify-between">
            <Link
              to={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={baseClasses}
            >
              {link.label}
            </Link>
            <button
              onClick={() => setIsKarriereOpen(!isKarriereOpen)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Untermenü öffnen"
            >
              <ChevronDown className={`w-5 h-5 transition-transform ${isKarriereOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
          <AnimatePresence>
            {isKarriereOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="pl-4 space-y-1 border-l-2 border-primary/30 ml-2 overflow-hidden"
              >
                {link.subLinks.map((subLink) => (
                  <Link
                    key={subLink.label}
                    to={subLink.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {subLink.label}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }

    const isRouterLink = link.href.startsWith("/") && !link.href.startsWith("/#");
    if (isRouterLink) {
      return (
        <Link key={link.label} to={link.href} onClick={() => setIsMenuOpen(false)} className={baseClasses}>
          {link.label}
        </Link>
      );
    }
    return (
      <a key={link.label} href={link.href} onClick={() => setIsMenuOpen(false)} className={baseClasses}>
        {link.label}
      </a>
    );
  };

  return (
    <>
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-2 sm:top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-4"
      >
        <div className={`flex items-center justify-between transition-all duration-300 bg-background/95 backdrop-blur-md border border-border shadow-lg rounded-full px-3 sm:px-6 ${
          isScrolled ? "h-14 sm:h-16 py-1.5 sm:py-2" : "h-14 sm:h-20 py-2 sm:py-3"
        } max-w-5xl w-full`}>
          {/* Logo */}
          <Link to="/" className="flex items-center -ml-2 sm:-ml-6">
            <motion.img 
              alt="Jahn Projektpartner Logo" 
              src="/lovable-uploads/ea071e8d-0fb6-4dcd-bc11-6aab3096dd2e.png" 
              animate={{ 
                height: isScrolled ? 36 : 40,
                transition: { duration: 0.3, ease: "easeInOut" }
              }}
              className="w-auto border-0 object-contain sm:hidden"
              style={{ height: isScrolled ? 36 : 40 }}
            />
            <motion.img 
              alt="Jahn Projektpartner Logo" 
              src="/lovable-uploads/ea071e8d-0fb6-4dcd-bc11-6aab3096dd2e.png" 
              animate={{ 
                height: isScrolled ? 48 : 64,
                transition: { duration: 0.3, ease: "easeInOut" }
              }}
              className="w-auto border-0 object-contain hidden sm:block"
              style={{ height: isScrolled ? 48 : 64 }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(renderNavLink)}
          </nav>

          {/* Desktop CTA Section */}
          <div className="hidden md:flex items-center gap-3">
            <Button asChild className="rounded-full px-5 h-9 text-sm">
              <a href={isHomePage ? "#kontakt" : "/#kontakt"}>
                Kontakt
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="md:hidden p-2 -mr-1 text-foreground hover:bg-muted rounded-full transition-colors" 
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu - Full Screen Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden fixed top-20 left-3 right-3 z-50 bg-background border border-border rounded-2xl shadow-2xl overflow-hidden max-h-[calc(100vh-6rem)]"
            >
              {/* Decorative gradient top */}
              <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
              
              <nav className="px-4 py-5 flex flex-col gap-1 overflow-y-auto">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {renderMobileNavLink(link)}
                  </motion.div>
                ))}
                
                {/* Mobile CTA Button */}
                <motion.div 
                  className="mt-4 pt-4 border-t border-border"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <a 
                    href={isHomePage ? "#kontakt" : "/#kontakt"}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                  >
                    <Mail className="w-4 h-4" />
                    Kontakt aufnehmen
                  </a>
                </motion.div>
                
                {/* Quick contact info */}
                <motion.div 
                  className="mt-4 pt-4 border-t border-border space-y-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <a 
                    href="tel:01741964752" 
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    0174 1964 752
                  </a>
                  <a 
                    href="mailto:info@jahn-projektpartner.de" 
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    info@jahn-projektpartner.de
                  </a>
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;