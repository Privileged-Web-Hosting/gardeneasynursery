import React, { useState } from 'react';
import { Leaf, MapPin, Clock, Phone, MessageCircle, ShoppingBag, Menu, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/nurseryData';

export default function Header({ bagCount, onOpenBag }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span className="top-strip-item">
            <MapPin size={14} /> {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
          </span>
          <span className="top-strip-item">
            <Clock size={14} /> {SITE_CONFIG.hours}
          </span>
          <a className="top-strip-item" href={`tel:${SITE_CONFIG.displayPhone.replace(/\s+/g, '')}`}>
            <Phone size={14} /> {SITE_CONFIG.displayPhone}
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="container">
          <div className="header-inner">
            <a href="#top" className="brand" aria-label="Garden Easy Nursery Home">
              <div className="brand-mark">
                <Leaf size={22} />
              </div>
              <div>
                <div className="brand-name">{SITE_CONFIG.businessName}</div>
                <div className="brand-sub">{SITE_CONFIG.tagline}</div>
              </div>
            </a>

            <nav className="nav-links" aria-label="Main navigation">
              <a href="#collections">Plants &amp; Catalog</a>
              <a href="#supplies">Tools &amp; Supplies</a>
              <a href="#about">Our 10+ Years</a>
              <a href="#contact">Visit &amp; Contact</a>
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="bag-pill"
                onClick={onOpenBag}
                aria-label={`Open WhatsApp order list (${bagCount} items)`}
              >
                <ShoppingBag size={16} />
                <span>Order List</span>
                {bagCount > 0 && <span className="bag-count">{bagCount}</span>}
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm header-desktop-cta"
              >
                <MessageCircle size={16} />
                Shop Now
              </a>

              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
            <a href="#collections" onClick={() => setMenuOpen(false)}>
              Plants &amp; Catalog
            </a>
            <a href="#supplies" onClick={() => setMenuOpen(false)}>
              Tools &amp; Supplies
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              Our 10+ Years
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Visit &amp; Contact
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              onClick={() => setMenuOpen(false)}
            >
              <MessageCircle size={17} />
              Shop Now on WhatsApp
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
