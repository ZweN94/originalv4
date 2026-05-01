import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Cookie, Linkedin } from "lucide-react";
import logo from "@/assets/logo-jahn.png";

const COOKIE_CONSENT_KEY = "cookie-consent";

// XING icon as custom SVG since it's not in Lucide
const XingIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
    <path d="M18.188 0c-.517 0-.741.325-.927.66 0 0-7.455 13.224-7.702 13.657.015.024 4.919 9.023 4.919 9.023.17.308.436.66.967.66h3.454c.211 0 .375-.078.463-.22.089-.151.089-.346-.009-.536l-4.879-8.916c-.004-.006-.004-.016 0-.022L22.139.756c.095-.191.097-.387.006-.535C22.056.078 21.894 0 21.686 0h-3.498zM3.648 4.74c-.211 0-.385.074-.473.216-.09.149-.078.339.02.531l2.34 4.05c.004.01.004.016 0 .021L1.86 16.051c-.099.188-.093.381 0 .529.085.142.239.234.45.234h3.461c.518 0 .766-.348.945-.667l3.734-6.609-2.378-4.155c-.172-.315-.434-.659-.962-.659H3.648v.016z" />
  </svg>
);

const Footer = () => {
  const navigate = useNavigate();
  const [clickCount, setClickCount] = useState(0);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openCookieSettings = () => {
    localStorage.removeItem(COOKIE_CONSENT_KEY);
    window.dispatchEvent(new CustomEvent("open-cookie-settings"));
  };

  const handleSecretClick = () => {
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }
    
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount >= 10) {
      setClickCount(0);
      navigate("/admin/login");
      return;
    }
    
    clickTimeoutRef.current = setTimeout(() => {
      setClickCount(0);
    }, 3000);
  };

  return (
    <footer className="py-8 md:py-12 border-t border-border">
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        <div className="flex flex-col gap-6 md:gap-8">
          {/* Top Row: Logo and Social Links */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            {/* Logo */}
            <div className="flex items-center">
              <img src={logo} alt="Jahn Projektpartner Logo" className="h-8 md:h-10 w-auto object-contain" />
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-4 md:gap-6">
              <a
                href="https://www.linkedin.com/in/angelo-jahn/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors duration-300 group"
                aria-label="Angelo Jahn auf LinkedIn"
              >
                <div className="w-9 h-9 md:w-10 md:h-10 bg-muted rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="text-[10px] md:text-xs">Angelo Jahn</span>
              </a>
              <a
                href="https://de.linkedin.com/company/jahn-projektpartner"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors duration-300 group"
                aria-label="Jahn Projektpartner auf LinkedIn"
              >
                <div className="w-9 h-9 md:w-10 md:h-10 bg-muted rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="text-[10px] md:text-xs">Unternehmen</span>
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-border" />

          {/* Bottom Row: Links and Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Links */}
            <div className="flex items-center gap-4 md:gap-6 flex-wrap justify-center">
              <div className="flex items-center gap-0">
                <a
                  href="/impressum"
                  className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Impressum
                </a>
                <button
                  onClick={handleSecretClick}
                  className="w-6 h-6 cursor-default focus:outline-none"
                  aria-hidden="true"
                  tabIndex={-1}
                />
              </div>
              <a
                href="/datenschutz"
                className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Datenschutz
              </a>
              <button
                onClick={openCookieSettings}
                className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
              >
                <Cookie className="w-3 h-3 md:w-3.5 md:h-3.5" />
                Cookie-Einstellungen
              </button>
            </div>

            {/* Copyright */}
            <p className="text-xs md:text-sm text-muted-foreground text-center">
              © {new Date().getFullYear()} Jahn Projektpartner GmbH
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
