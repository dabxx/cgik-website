import React, { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { getNavRoutes } from "../config/Routes";
import "./home.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navRoutes = getNavRoutes();

  return (
    <header className="cog-header">
      <div className="cog-header__utility">
        <div className="cog-header__utility-inner">
          <span>CHURCH OF GOD · KORAMANGALA, BENGALURU</span>
          <a href="https://maps.google.com/?q=Church+of+God+Koramangala+Bangalore" target="_blank" rel="noopener noreferrer">
            <span className="cog-header__live-dot" /> A place for you in the heart of the city
          </a>
        </div>
      </div>

      <nav className="cog-nav" aria-label="Main navigation">
        <div className="cog-nav__inner">
          <Link className="cog-brand" to="/home" aria-label="Church of God Koramangala home" onClick={() => setIsMenuOpen(false)}>
            <span className="cog-brand__mark">
              <img src="/images/church-logo.png" alt="" />
            </span>
            <span className="cog-brand__text">
              <strong>CHURCH OF GOD</strong>
              <span>KORAMANGALA · BENGALURU</span>
            </span>
          </Link>

          <div id="main-navigation" className={`cog-nav__links${isMenuOpen ? " is-open" : ""}`}>
            {navRoutes.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                onClick={() => setIsMenuOpen(false)}
                aria-current={location.pathname === route.path ? "page" : undefined}
                className={`cog-nav__link${location.pathname === route.path ? " is-active" : ""}`}
              >
                {route.name}
              </Link>
            ))}
            <Link className="cog-nav__mobile-visit" to="/contact" onClick={() => setIsMenuOpen(false)}>
              Plan a visit <ArrowUpRight size={15} />
            </Link>
          </div>

          <Link className="cog-nav__visit" to="/contact">
            Plan a visit <ArrowUpRight size={15} />
          </Link>

          <button
            type="button"
            className="cog-nav__toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
