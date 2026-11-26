import { useState } from 'react';
import { Save, RotateCcw, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import type { SiteContent } from '../../types';

export default function ContentManagement() {
  const { siteContent } = useApp();
  const { updateSiteContent, resetSiteContent } = useAdmin();

  const [draft, setDraft] = useState<SiteContent>(siteContent);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteContent(draft);
  };

  const handleReset = () => {
    resetSiteContent();
    setTimeout(() => {
      window.location.reload();
    }, 250);
  };

  return (
    <form onSubmit={handleSave} className="max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-label mb-1">Live Storefront CMS (Mock Persistence)</p>
          <h1 className="font-heading text-3xl text-charcoal">
            Website Content Management
          </h1>
          <p className="text-xs text-charcoal/65 mt-1">
            Changes saved here immediately reflect on the customer storefront.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary py-2.5 px-4 text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button type="submit" className="btn-primary py-2.5 px-5 text-xs">
            <Save className="w-4 h-4 text-antique-gold" />
            <span>Publish Changes</span>
          </button>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="admin-card space-y-4">
        <h2 className="font-heading text-2xl text-charcoal border-b border-soft-cream pb-2">
          Homepage Hero Banner
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="form-label">Eyebrow Label</label>
            <input
              type="text"
              value={draft.hero.eyebrow}
              onChange={(e) =>
                setDraft({ ...draft, hero: { ...draft.hero, eyebrow: e.target.value } })
              }
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label">Main Hero Heading</label>
            <input
              type="text"
              value={draft.hero.heading}
              onChange={(e) =>
                setDraft({ ...draft, hero: { ...draft.hero, heading: e.target.value } })
              }
              className="form-input"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="form-label">Hero Subheading</label>
            <input
              type="text"
              value={draft.hero.subheading}
              onChange={(e) =>
                setDraft({ ...draft, hero: { ...draft.hero, subheading: e.target.value } })
              }
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label">Primary Button Label</label>
            <input
              type="text"
              value={draft.hero.cta1Text}
              onChange={(e) =>
                setDraft({ ...draft, hero: { ...draft.hero, cta1Text: e.target.value } })
              }
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label">Hero Image URL</label>
            <input
              type="url"
              value={draft.hero.image}
              onChange={(e) =>
                setDraft({ ...draft, hero: { ...draft.hero, image: e.target.value } })
              }
              className="form-input"
            />
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="admin-card space-y-4">
        <div className="flex items-center justify-between border-b border-soft-cream pb-2">
          <h2 className="font-heading text-2xl text-charcoal">
            Promotional Announcement Bar
          </h2>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                announcements: [
                  ...draft.announcements,
                  { id: `ann-${Date.now()}`, text: 'New Promotional Announcement', link: '/shop', isActive: true },
                ],
              })
            }
            className="btn-secondary py-1.5 px-3 text-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Message</span>
          </button>
        </div>

        <div className="space-y-3">
          {draft.announcements.map((ann, idx) => (
            <div key={ann.id} className="flex flex-wrap items-center gap-3 p-3 bg-warm-ivory/60 border border-soft-cream">
              <input
                type="checkbox"
                checked={ann.isActive}
                onChange={(e) => {
                  const next = [...draft.announcements];
                  next[idx] = { ...ann, isActive: e.target.checked };
                  setDraft({ ...draft, announcements: next });
                }}
                className="accent-royal-red"
                aria-label="Enable announcement"
              />
              <input
                type="text"
                value={ann.text}
                onChange={(e) => {
                  const next = [...draft.announcements];
                  next[idx] = { ...ann, text: e.target.value };
                  setDraft({ ...draft, announcements: next });
                }}
                className="form-input flex-1 min-w-[200px] bg-white"
              />
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    announcements: draft.announcements.filter((_, i) => i !== idx),
                  })
                }
                className="p-2 text-royal-red hover:bg-red-50"
                aria-label="Remove announcement"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Story */}
      <section className="admin-card space-y-4">
        <h2 className="font-heading text-2xl text-charcoal border-b border-soft-cream pb-2">
          Brand Story Section
        </h2>
        <div>
          <label className="form-label">Heading</label>
          <input
            type="text"
            value={draft.brandStoryHeading}
            onChange={(e) => setDraft({ ...draft, brandStoryHeading: e.target.value })}
            className="form-input"
          />
        </div>
        <div>
          <label className="form-label">Story Copy</label>
          <textarea
            rows={3}
            value={draft.brandStoryText}
            onChange={(e) => setDraft({ ...draft, brandStoryText: e.target.value })}
            className="form-input"
          />
        </div>
        <div>
          <label className="form-label">Newsletter Heading &amp; Subheading</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={draft.newsletterHeading}
              onChange={(e) => setDraft({ ...draft, newsletterHeading: e.target.value })}
              className="form-input"
            />
            <input
              type="text"
              value={draft.newsletterSubheading}
              onChange={(e) => setDraft({ ...draft, newsletterSubheading: e.target.value })}
              className="form-input"
            />
          </div>
        </div>
      </section>

      {/* Sample Testimonials */}
      <section className="admin-card space-y-4">
        <h2 className="font-heading text-2xl text-charcoal border-b border-soft-cream pb-2">
          Testimonials (Demo Content)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {draft.testimonials.map((t, idx) => (
            <div key={t.id} className="p-4 border border-soft-cream space-y-2.5 bg-warm-ivory/40">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={t.name}
                  onChange={(e) => {
                    const next = [...draft.testimonials];
                    next[idx] = { ...t, name: e.target.value };
                    setDraft({ ...draft, testimonials: next });
                  }}
                  className="form-input bg-white text-xs"
                  placeholder="Customer name"
                />
                <input
                  type="text"
                  value={t.location}
                  onChange={(e) => {
                    const next = [...draft.testimonials];
                    next[idx] = { ...t, location: e.target.value };
                    setDraft({ ...draft, testimonials: next });
                  }}
                  className="form-input bg-white text-xs"
                  placeholder="City"
                />
              </div>
              <textarea
                rows={2}
                value={t.review}
                onChange={(e) => {
                  const next = [...draft.testimonials];
                  next[idx] = { ...t, review: e.target.value };
                  setDraft({ ...draft, testimonials: next });
                }}
                className="form-input bg-white text-xs"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Editable Mock Contact Settings */}
      <section className="admin-card space-y-4">
        <h2 className="font-heading text-2xl text-charcoal border-b border-soft-cream pb-2">
          Editable Business Contact Settings (Mock Storefront Footer)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="form-label">Support Email</label>
            <input
              type="text"
              value={draft.contactSettings.supportEmail}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  contactSettings: { ...draft.contactSettings, supportEmail: e.target.value },
                })
              }
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label">Support Phone</label>
            <input
              type="text"
              value={draft.contactSettings.supportPhone}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  contactSettings: { ...draft.contactSettings, supportPhone: e.target.value },
                })
              }
              className="form-input"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="form-label">Boutique Address</label>
            <input
              type="text"
              value={draft.contactSettings.boutiqueAddress}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  contactSettings: { ...draft.contactSettings, boutiqueAddress: e.target.value },
                })
              }
              className="form-input"
            />
          </div>
        </div>
      </section>
    </form>
  );
}
