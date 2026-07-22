import { Plus, Trash2 } from 'lucide-react';
import type { ContactInfo } from '../../types';
import { makeId } from '../../lib/id';
import { removeAt, updateAt } from '../formHelpers';

interface ContactSectionProps {
  contact: ContactInfo;
  onChange: (contact: ContactInfo) => void;
}

export default function ContactSection({ contact, onChange }: ContactSectionProps) {
  function set<K extends keyof ContactInfo>(key: K, value: ContactInfo[K]) {
    onChange({ ...contact, [key]: value });
  }

  return (
    <div className="section-card">
      <div className="section-card-header">
        <h3>Contact</h3>
      </div>
      <div className="section-card-body">
        <div className="field-row">
          <div className="field">
            <label htmlFor="contact-name">Full name</label>
            <input
              id="contact-name"
              value={contact.fullName}
              onChange={(e) => set('fullName', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="contact-title">Professional title</label>
            <input
              id="contact-title"
              value={contact.title}
              onChange={(e) => set('title', e.target.value)}
            />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              type="email"
              value={contact.email}
              onChange={(e) => set('email', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="contact-phone">Phone</label>
            <input
              id="contact-phone"
              value={contact.phone}
              onChange={(e) => set('phone', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="contact-location">Location</label>
            <input
              id="contact-location"
              value={contact.location}
              onChange={(e) => set('location', e.target.value)}
            />
          </div>
        </div>

        {contact.links.map((link, index) => (
          <div className="bullet-row" key={link.id}>
            <input
              aria-label="Link label"
              placeholder="Label (e.g. LinkedIn)"
              value={link.label}
              style={{ maxWidth: 160 }}
              onChange={(e) =>
                onChange({ ...contact, links: updateAt(contact.links, index, { label: e.target.value }) })
              }
            />
            <input
              aria-label="Link URL"
              placeholder="URL"
              value={link.url}
              onChange={(e) =>
                onChange({ ...contact, links: updateAt(contact.links, index, { url: e.target.value }) })
              }
            />
            <button
              type="button"
              className="icon-btn"
              aria-label="Remove link"
              onClick={() => onChange({ ...contact, links: removeAt(contact.links, index) })}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={() =>
            onChange({ ...contact, links: [...contact.links, { id: makeId(), label: '', url: '' }] })
          }
        >
          <Plus size={14} />
          Add link
        </button>
      </div>
    </div>
  );
}
