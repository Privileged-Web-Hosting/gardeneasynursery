import React from 'react';
import { X, MessageCircle, Trash2 } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/nurseryData';

export default function OrderBagDrawer({ isOpen, items, onClose, onUpdateQty, onClear }) {
  if (!isOpen) return null;

  const lines = items.map(
    (item, idx) => `${idx + 1}. ${item.name} × ${item.qty} (${item.priceHint})`
  );
  const compiledMessage =
    items.length > 0
      ? `Hi Garden Easy Nursery! I'd like to order / check stock for:\n${lines.join('\n')}\n\nPlease let me know availability and total.`
      : undefined;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="WhatsApp order list">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>Your WhatsApp List</h2>
          <button
            type="button"
            className="qty-btn"
            onClick={onClose}
            aria-label="Close order list"
          >
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', paddingBlock: '2.5rem', color: 'var(--ink-500)' }}>
              <p style={{ marginBottom: '1rem' }}>
                Your order list is empty. Add items with <strong>+ List</strong> or jump straight
                into a WhatsApp chat with us!
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
              </a>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="drawer-item">
                <img src={item.image} alt={item.name} />
                <div className="drawer-item-info">
                  <strong>{item.name}</strong>
                  <span>{item.priceHint}</span>
                </div>
                <div className="qty-controls">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQty(item.id, item.qty - 1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    −
                  </button>
                  <span style={{ minWidth: '1.25rem', textAlign: 'center', fontWeight: 600 }}>
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQty(item.id, item.qty + 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div style={{ borderTop: '1px solid var(--border-soft)', paddingTop: '1rem', display: 'grid', gap: '0.65rem' }}>
            <a
              href={buildWhatsAppUrl(compiledMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: '100%' }}
            >
              <MessageCircle size={17} />
              Send Order on WhatsApp ({items.reduce((sum, i) => sum + i.qty, 0)} items)
            </a>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onClear}
              style={{ width: '100%' }}
            >
              <Trash2 size={14} />
              Clear List
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
