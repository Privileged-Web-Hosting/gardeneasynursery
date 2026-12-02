import React, { useState } from 'react';
import { MapPin, Phone, Clock, MessageCircle, ExternalLink, Send } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/nurseryData';

export default function ContactSection() {
  const [customerName, setCustomerName] = useState('');
  const [enquiryText, setEnquiryText] = useState('');

  const handleEnquirySubmit = (event) => {
    event.preventDefault();
    const cleanName = customerName.trim();
    const cleanNote = enquiryText.trim();
    const composedMessage = cleanNote
      ? `Hi Garden Easy Nursery!${cleanName ? ` My name is ${cleanName}.` : ''} I'm looking for: ${cleanNote}`
      : SITE_CONFIG.defaultWhatsAppMessage;

    window.open(buildWhatsAppUrl(composedMessage), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="section-pad contact-section">
      <div className="container">
        <span className="eyebrow">Visit or Message Us</span>
        <h2 className="section-heading">Find Garden Easy Nursery in Wanowrie, Pune</h2>
        <p className="section-lead">
          Drop by to browse our shade-house collection in person, call us for stock updates, or
          start a WhatsApp chat to order plants and supplies directly.
        </p>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-items">
              <div className="contact-row">
                <div className="contact-icon">
                  <MapPin size={19} />
                </div>
                <div>
                  <strong>Nursery Address</strong>
                  <span>
                    {SITE_CONFIG.businessName}, {SITE_CONFIG.addressLine1},{' '}
                    {SITE_CONFIG.addressLine2}
                  </span>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-icon">
                  <Phone size={19} />
                </div>
                <div>
                  <strong>Phone &amp; WhatsApp</strong>
                  <a href={`tel:${SITE_CONFIG.displayPhone.replace(/\s+/g, '')}`}>
                    {SITE_CONFIG.displayPhone}
                  </a>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-icon">
                  <Clock size={19} />
                </div>
                <div>
                  <strong>Opening Hours</strong>
                  <span>{SITE_CONFIG.hours}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={17} />
                Shop Now on WhatsApp
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Open Google Maps
                <ExternalLink size={15} />
              </a>
            </div>

            <div className="social-pills">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Instagram <ExternalLink size={13} />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Facebook <ExternalLink size={13} />
              </a>
              <a
                href={SITE_CONFIG.socials.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Google Business <ExternalLink size={13} />
              </a>
            </div>

            <form className="quick-enquiry-form" onSubmit={handleEnquirySubmit}>
              <h3>Quick WhatsApp Order / Enquiry</h3>
              <p>Type what you need and we&apos;ll open it straight in a WhatsApp chat with our shop.</p>
              <div className="form-grid">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Your name (optional)"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
                <textarea
                  rows="3"
                  className="form-input"
                  placeholder="e.g., 2 Phalaenopsis orchids, 10kg vermicompost, terracotta pots..."
                  value={enquiryText}
                  onChange={(e) => setEnquiryText(e.target.value)}
                />
                <button type="submit" className="btn btn-primary">
                  <Send size={15} />
                  Send via WhatsApp
                </button>
              </div>
            </form>
          </div>

          <div className="map-card">
            <iframe
              title="Garden Easy Nursery Wanowrie Pune Location"
              src={SITE_CONFIG.googleMapsEmbedUrl}
              className="map-frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-footer">
              <div>
                <strong style={{ display: 'block', color: 'var(--forest-900)', fontSize: '0.95rem' }}>
                  {SITE_CONFIG.businessName}
                </strong>
                <span style={{ fontSize: '0.84rem', color: 'var(--ink-500)' }}>
                  {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
                </span>
              </div>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                Get Directions
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
