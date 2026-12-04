import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronDown,
  Database,
  Menu,
  Monitor,
  TrendingUp,
  X,
} from 'lucide-react';
import { useScroll } from '../../hooks/useScroll';
import { useOnClickOutside } from '../../hooks/useOnClickOutside';
import { servicesData } from '../../data/services';
import { SITE_CONFIG } from '../../data/siteConfig';
import { LiquidButton } from '../ui/liquid-glass-button';
import '../layout/Chrome.css';

const iconMap = {
  Cpu: Bot,
  Database: Database,
  Layout: Monitor,
  TrendingUp: TrendingUp,
};

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'About', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { scrolled } = useScroll(24);
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useOnClickOutside(dropdownRef, () => setDropdownOpen(false));

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');
  const isPathActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header className={`cw-site-header ${location.pathname === '/' ? 'is-home' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
        <Link className="cw-site-brand" to="/" aria-label="Emrald Technologies home">
          <img
            src={SITE_CONFIG.logoUrl}
            alt="Emrald Technologies official logo"
            width="212"
            height="212"
          />
          <span>{SITE_CONFIG.brandName}</span>
        </Link>

        <nav className="cw-site-desktop-nav" aria-label="Main navigation">
          <Link
            className={`cw-site-nav-link ${isPathActive('/') ? 'is-active' : ''}`}
            to="/"
            aria-current={location.pathname === '/' ? 'page' : undefined}
          >
            Home
          </Link>

          <div
            ref={dropdownRef}
            className="cw-site-dropdown-wrap"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link
              className={`cw-site-nav-link ${isServicesActive ? 'is-active' : ''}`}
              to="/services"
              aria-current={isServicesActive ? 'page' : undefined}
            >
              Services
            </Link>
            <button
              type="button"
              className="cw-site-dropdown-toggle"
              aria-label="Toggle services menu"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              aria-controls="cw-services-dropdown"
              onClick={() => setDropdownOpen((open) => !open)}
            >
              <ChevronDown size={14} aria-hidden="true" />
            </button>

            {dropdownOpen && (
              <div id="cw-services-dropdown" className="cw-site-dropdown-panel" role="menu" aria-label="Services submenu">
                <Link
                  to="/services"
                  className="cw-site-dropdown-all"
                  onClick={() => setDropdownOpen(false)}
                >
                  <span>All Services &amp; 25 Metro Markets</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>

                {servicesData.map((service) => {
                  const IconComponent = iconMap[service.iconName];
                  const active = location.pathname === `/services/${service.slug}`;
                  return (
                    <Link
                      key={service.id}
                      to={`/services/${service.slug}`}
                      className={`cw-site-dropdown-item ${active ? 'is-active' : ''}`}
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="cw-site-dropdown-icon">
                        <IconComponent size={16} aria-hidden="true" />
                      </span>
                      <div>
                        <strong>{service.title}</strong>
                        <span>{service.badgeText}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {navLinks
            .filter((item) => item.to !== '/')
            .map((item) => {
              const active = isPathActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`cw-site-nav-link ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}

          <LiquidButton
            href={SITE_CONFIG.strategyCallUrl}
            size="sm"
            className="h-[42px] px-4 text-[0.86rem]"
          >
            Free Strategy Call <ArrowUpRight size={16} aria-hidden="true" />
          </LiquidButton>
        </nav>

        <button
          className="cw-site-menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="cw-site-mobile-menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={26} />}
        </button>
      </header>

      {mobileMenuOpen && (
        <div
          className={`cw-site-mobile-menu ${location.pathname === '/' ? 'is-home' : ''}`}
          id="cw-site-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="cw-site-mobile-head">
            <Link
              className="cw-site-brand"
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Emrald Technologies home"
            >
              <img
                src={SITE_CONFIG.logoUrl}
                alt="Emrald Technologies official logo"
                width="720"
                height="1640"
              />
              <span>{SITE_CONFIG.brandName}</span>
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={22} />
            </button>
          </div>

          <nav className="cw-site-mobile-nav" aria-label="Mobile navigation">
            <Link
              to="/"
              className={isPathActive('/') ? 'is-active' : ''}
              aria-current={location.pathname === '/' ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <div className="cw-site-mobile-services">
              <span>Services</span>
              <Link
                to="/services"
                className={location.pathname === '/services' ? 'is-active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                All Services &amp; City Pages <ArrowRight size={16} aria-hidden="true" />
              </Link>
              {servicesData.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.slug}`}
                  className={location.pathname === `/services/${service.slug}` ? 'is-active' : ''}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {service.title} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>

            {navLinks
              .filter((item) => item.to !== '/')
              .map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={isPathActive(item.to) ? 'is-active' : ''}
                  aria-current={isPathActive(item.to) ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              ))}

            <div className="mt-5" onClick={() => setMobileMenuOpen(false)}>
              <LiquidButton
                href={SITE_CONFIG.strategyCallUrl}
                size="lg"
                className="w-full"
              >
                Book Free Strategy Call <ArrowUpRight size={18} aria-hidden="true" />
              </LiquidButton>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
