import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/nurseryData';

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3 className="footer-title">{SITE_CONFIG.businessName}</h3>
              <p style={{ margin: '0 0 1rem', maxWidth: '40ch', fontSize: '0.92rem' }}>
                Your neighborhood plant &amp; gardening destination in Wanowrie, Pune for 10+ years—indoor
                foliage, outdoor blooms, exotic orchids, succulents, and complete horticultural
                supplies.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={15} />
                Shop Now on WhatsApp
              </a>
            </div>

            <div>
              <h4 className="footer-heading">Explore</h4>
              <ul className="footer-links">
                <li>
                  <a href="#collections">Indoor &amp; Outdoor Plants</a>
                </li>
                <li>
                  <a href="#collections">Orchids &amp; Succulents</a>
                </li>
                <li>
                  <a href="#supplies">Gardening Tools &amp; Soil</a>
                </li>
                <li>
                  <a href="#about">10+ Years Story</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Visit &amp; Connect</h4>
              <ul className="footer-links">
                <li>{SITE_CONFIG.addressLine1}</li>
                <li>{SITE_CONFIG.addressLine2}</li>
                <li>
                  <a href={`tel:${SITE_CONFIG.displayPhone.replace(/\s+/g, '')}`}>
                    {SITE_CONFIG.displayPhone}
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                    Google Maps Directions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.businessName}. Wanowrie, Pune.
            </span>
            <span>Static Showcase · Built for Direct WhatsApp Ordering</span>
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Shop Now on WhatsApp"
      >
        <MessageCircle size={20} />
        <span>Shop Now</span>
      </a>
    </>
  );
}
