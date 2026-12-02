import React, { useState } from 'react';
import { MessageCircle, Plus, Check, Sparkles } from 'lucide-react';
import { CATEGORIES, CATALOG_ITEMS, SPECIALTIES, buildWhatsAppUrl } from '../data/nurseryData';

export default function CatalogSection({ bagItems, onAddToBag }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems =
    activeCategory === 'all'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

  const isItemInBag = (id) => bagItems.some((item) => item.id === id);

  return (
    <>
      <section className="section-pad specialties-section">
        <div className="container">
          <span className="eyebrow">
            <Sparkles size={14} /> What We Specialize In
          </span>
          <h2 className="section-heading">Everything Your Garden Needs Under One Shade Net</h2>
          <p className="section-lead">
            Whether you are styling a bright Wanowrie apartment balcony, collecting rare orchids,
            or stocking up on organic compost and pruning tools, we nurture healthy stock ready to
            thrive in Pune&apos;s climate.
          </p>

          <div className="specialties-grid">
            {SPECIALTIES.map((spec) => (
              <article key={spec.title} className="specialty-card">
                <span className="specialty-accent">{spec.accent}</span>
                <h3>{spec.title}</h3>
                <p>{spec.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="collections" className="section-pad">
        <div className="container">
          <div className="catalog-header">
            <div>
              <span className="eyebrow">Curated Storefront</span>
              <h2 className="section-heading">Plants, Exotics &amp; Supplies</h2>
              <p className="section-lead">
                Order any item individually via WhatsApp or build a quick list to confirm live
                availability, sizes, and pot options with us directly.
              </p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter nursery products">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="catalog-grid">
            {filteredItems.map((item) => {
              const inBag = isItemInBag(item.id);
              const singleOrderMsg = `Hi Garden Easy Nursery! I'd like to shop for: ${item.name} (${item.priceHint}). Please share current availability and photos.`;

              return (
                <article key={item.id} className="product-card">
                  <div className="product-img-wrap">
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <span className="product-badge">{item.badge}</span>
                  </div>

                  <div className="product-body">
                    <div className="product-meta">
                      <span className="product-cat">{item.categoryLabel}</span>
                      <span className="product-price">{item.priceHint}</span>
                    </div>

                    <h3 className="product-title">{item.name}</h3>
                    <p className="product-desc">{item.description}</p>

                    <div className="care-tags">
                      {item.careTags.map((tag) => (
                        <span key={tag} className="care-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="product-actions">
                      <a
                        href={buildWhatsAppUrl(singleOrderMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm"
                      >
                        <MessageCircle size={15} />
                        Shop Now
                      </a>

                      <button
                        type="button"
                        className={`btn-bag-add ${inBag ? 'added' : ''}`}
                        onClick={() => onAddToBag(item)}
                        title="Add to multi-item WhatsApp list"
                      >
                        {inBag ? <Check size={14} /> : <Plus size={14} />}
                        {inBag ? 'Added' : 'List'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
