import React from 'react';
import { MessageCircle, ArrowDownRight, Award, MapPin } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/nurseryData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <Award size={15} />
            Trusted Neighborhood Nursery · 10+ Years in Wanowrie
          </div>

          <h1 className="hero-title">
            Bring Living <em>Greenery</em> &amp; Rare Blooms Home.
          </h1>

          <p className="hero-copy">
            From apartment-friendly indoor greens and exotic Phalaenopsis orchids to sun-hardy
            succulents, outdoor flowers, and professional gardening equipment—<strong>Garden Easy
            Nursery</strong> has helped Pune grow healthier gardens for over a decade.
          </p>

          <div className="hero-cta-row">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} />
              Shop Now on WhatsApp
            </a>
            <a href="#collections" className="btn btn-outline">
              Explore Plants &amp; Tools
              <ArrowDownRight size={17} />
            </a>
          </div>

          <div className="hero-metrics">
            <div className="hero-metric">
              <strong>{SITE_CONFIG.yearsExperience} Years</strong>
              <span>Horticultural Experience</span>
            </div>
            <div className="hero-metric">
              <strong>Orchids &amp; Exotics</strong>
              <span>Curated Specialty Stock</span>
            </div>
            <div className="hero-metric">
              <strong>All Supplies</strong>
              <span>Pots, Soil, Compost &amp; Tools</span>
            </div>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-image-frame">
            <img
              src="./images/hero-nursery.jpg"
              alt="Sunlit greenery, indoor plants, and terracotta pots at Garden Easy Nursery in Wanowrie, Pune"
            />
          </div>

          <div className="hero-float-card">
            <strong>
              <MapPin size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
              Wanowrie, Pune
            </strong>
            <p>
              Walk in daily or tap <em>Shop Now</em> to chat directly with our nursery team on WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
