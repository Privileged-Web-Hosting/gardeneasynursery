import React from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { TRUST_PILLARS, buildWhatsAppUrl } from '../data/nurseryData';

const EQUIPMENT_HIGHLIGHTS = [
  'Bypass pruning shears & garden scissors',
  'Hand trowels, cultivators & forks',
  'Terracotta, ceramic & hanging planters',
  'Organic vermicompost & cow manure',
  'Washed coco peat, perlite & orchid bark',
  'Neem oil, neem cake & organic boosters',
  'Watering cans, mist sprayers & hoses',
  'Custom potting soil blends for balconies',
];

export default function SuppliesAndHeritage() {
  return (
    <>
      <section id="supplies" className="section-pad supplies-section">
        <div className="container supplies-grid">
          <div>
            <span className="eyebrow">Gardening Equipment &amp; Horticultural Supplies</span>
            <h2 className="section-heading">Built for Serious Care &amp; Easy Home Gardening</h2>
            <p className="section-lead">
              Healthy plants begin with the right soil, drainage, and dependable tools. Stock up on
              clean, tried-and-tested horticultural supplies recommended by our Wanowrie nursery team.
            </p>

            <ul className="supplies-list">
              {EQUIPMENT_HIGHLIGHTS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#88b38b" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl(
                "Hi Garden Easy Nursery! I'd like to enquire about gardening tools, pots, and soil/fertilizer supplies."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} />
              Ask About Tools &amp; Soil on WhatsApp
            </a>
          </div>

          <div className="supplies-photo-grid">
            <div className="supplies-photo">
              <img
                src="./images/gardening-tools-supplies.jpg"
                alt="Gardening tools, pruning shears, watering can, and organic potting mix"
                loading="lazy"
              />
            </div>
            <div className="supplies-photo">
              <img
                src="./images/terracotta-planters.jpg"
                alt="Terracotta pots, ceramic planters, coco peat blocks, and vermicompost"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-pad">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">Our Story · Est. 10+ Years</span>
            <h2 className="section-heading">Rooted in Wanowrie for Over a Decade</h2>
            <p className="section-lead" style={{ marginBottom: '1.25rem' }}>
              For more than 10 years, Garden Easy Nursery has been a neighborhood sanctuary for plant
              lovers, apartment gardeners, and landscape enthusiasts across Wanowrie, NIBM, Kondhwa,
              and Camp.
            </p>
            <p className="section-lead" style={{ marginBottom: '1.75rem' }}>
              We believe buying a plant should come with honest advice—how much Pune afternoon sun it
              can handle, which pot lets its roots breathe, and how to keep rare orchids blooming year
              after year.
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hi Garden Easy Nursery! Can you help me pick the right plants for my space?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={17} />
              Get Plant Recommendations
            </a>
          </div>

          <div className="pillars-grid">
            {TRUST_PILLARS.map((pillar) => (
              <article key={pillar.stat} className="pillar-card">
                <div className="pillar-stat">{pillar.stat}</div>
                <h3>{pillar.label}</h3>
                <p>{pillar.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
