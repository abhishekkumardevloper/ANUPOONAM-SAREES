import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Breadcrumb from '../components/ui/Breadcrumb';
import GoldDivider from '../components/ui/GoldDivider';

const INFO_PAGES: Record<string, { title: string; subtitle: string; sections: { heading: string; body: string }[] }> = {
  contact: {
    title: 'Contact Us',
    subtitle: 'Concierge & Atelier Assistance (Editable Demo Contact Settings)',
    sections: [
      {
        heading: 'Private Styling & Bridal Appointments',
        body: 'Reach out to our saree specialists for fabric guidance, trousseau curations, and personalised draping advice.',
      },
      {
        heading: 'Demo Storefront Notice',
        body: 'Contact fields below are managed dynamically via Admin > Website Content Management.',
      },
    ],
  },
  shipping: {
    title: 'Shipping Information',
    subtitle: 'Sample Shipping Guidelines for Storefront Preview',
    sections: [
      {
        heading: 'Dispatch & Presentation',
        body: 'In this mock-data showcase, sample orders above ₹4,999 display complimentary shipping, while orders below ₹4,999 display a sample ₹149 insured shipping fee. Live Shiprocket integration will be connected in the backend phase.',
      },
      {
        heading: 'Protective Packaging',
        body: 'Each silk saree is envisioned to ship in breathable archival packaging suited for delicate zari weaves.',
      },
    ],
  },
  returns: {
    title: 'Returns & Exchanges',
    subtitle: 'Sample Care & Exchange Guidelines',
    sections: [
      {
        heading: 'Eligibility (Mock Policy Preview)',
        body: 'Sarees must be unworn, unwashed, with original tags and folding intact. Customized fall/pico alterations will be noted at checkout in production.',
      },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Helpful Answers About Sarees & This Mock Storefront',
    sections: [
      {
        heading: 'Are these real products or live inventory?',
        body: 'No. This is Phase 1 of the ANUPOONAM SAREES storefront built with realistic sample data, localStorage persistence, and a functional demo admin dashboard.',
      },
      {
        heading: 'Do sarees include a blouse piece?',
        body: 'Yes, individual saree product pages specify exact saree length (typically 5.5m to 6.5m) and unstitched blouse piece details.',
      },
      {
        heading: 'How should I care for pure silk & zari sarees?',
        body: 'We recommend dry cleaning only, storing wrapped in soft muslin away from direct sunlight and moisture.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Demo Showcase Data Storage Notice',
    sections: [
      {
        heading: 'Browser Local Storage',
        body: 'In this Phase 1 mock storefront, cart items, wishlist items, sample orders, and admin CMS edits are stored locally in your browser via localStorage. No personal or payment data is transmitted to any external server.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Demo Storefront Terms',
    sections: [
      {
        heading: 'Demonstration Purpose',
        body: 'All prices, promotions, coupon codes, and order workflows shown on this website are simulated mock records for design and functional preview.',
      },
    ],
  },
};

export default function InfoPage() {
  const { topic = 'contact' } = useParams<{ topic: string }>();
  const { siteContent } = useApp();
  const page = INFO_PAGES[topic] || INFO_PAGES.contact;

  return (
    <div className="bg-warm-ivory min-h-screen py-12 sm:py-16">
      <div className="container-luxury max-w-3xl">
        <Breadcrumb items={[{ label: page.title }]} className="mb-6" />

        <div className="text-center mb-10">
          <p className="text-label mb-2">{siteContent.contactSettings.brandName}</p>
          <h1 className="font-heading text-4xl sm:text-5xl font-light text-charcoal mb-3">
            {page.title}
          </h1>
          <GoldDivider className="mb-3" />
          <p className="text-sm text-charcoal/65">{page.subtitle}</p>
        </div>

        <div className="bg-white border border-antique-gold/25 p-6 sm:p-10 space-y-8 shadow-card">
          {topic === 'contact' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 p-5 bg-soft-cream/60 border border-antique-gold/25 text-sm">
              <div>
                <span className="text-[10px] tracking-widest uppercase text-charcoal/55 block">Email</span>
                <span className="font-medium text-charcoal">{siteContent.contactSettings.supportEmail}</span>
              </div>
              <div>
                <span className="text-[10px] tracking-widest uppercase text-charcoal/55 block">Concierge Phone</span>
                <span className="font-medium text-charcoal">{siteContent.contactSettings.supportPhone}</span>
              </div>
              <div>
                <span className="text-[10px] tracking-widest uppercase text-charcoal/55 block">Atelier Address</span>
                <span className="font-medium text-charcoal">{siteContent.contactSettings.boutiqueAddress}</span>
              </div>
              <div>
                <span className="text-[10px] tracking-widest uppercase text-charcoal/55 block">Hours</span>
                <span className="font-medium text-charcoal">{siteContent.contactSettings.workingHours}</span>
              </div>
            </div>
          )}

          {page.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h2 className="font-heading text-2xl text-charcoal">{sec.heading}</h2>
              <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">{sec.body}</p>
            </div>
          ))}

          <div className="pt-4 border-t border-soft-cream flex justify-between items-center">
            <Link to="/shop" className="btn-primary py-3 px-6">
              Continue Shopping
            </Link>
            <Link to="/orders" className="text-xs uppercase tracking-widest text-royal-red hover:underline">
              Track Sample Orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
