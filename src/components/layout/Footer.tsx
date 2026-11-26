import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

export default function Footer() {
  const { siteContent, showToast } = useApp();
  const { contactSettings } = siteContent;

  const handleSocialClick = (platform: string) => {
    showToast(`Social preview: Follow @anupoonamsarees on ${platform} (Demo storefront link).`, 'info');
  };

  return (
    <footer className="bg-charcoal text-warm-ivory border-t border-antique-gold/30">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h2 className="font-heading text-2xl font-medium tracking-[0.25em] text-warm-ivory uppercase">
                {contactSettings.brandName}
              </h2>
              <p className="font-heading italic text-antique-gold text-base mt-1">
                "{contactSettings.tagline}"
              </p>
            </div>
            <p className="text-sm text-warm-ivory/70 leading-relaxed max-w-sm">
              Celebrating timeless Indian textile craftsmanship through handwoven Banarasi,
              Kanjivaram, and contemporary heritage drapes crafted for generations.
            </p>
            <div className="text-xs text-warm-ivory/60 space-y-1 pt-2">
              <p>{contactSettings.boutiqueAddress}</p>
              <p>Email: {contactSettings.supportEmail}</p>
              <p>Concierge: {contactSettings.supportPhone}</p>
              <p className="text-warm-ivory/45">{contactSettings.workingHours}</p>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pt-3">
              <button
                onClick={() => handleSocialClick('Instagram')}
                className="w-9 h-9 border border-warm-ivory/20 flex items-center justify-center text-warm-ivory/80 hover:border-antique-gold hover:text-antique-gold transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </button>
              <button
                onClick={() => handleSocialClick('Facebook')}
                className="w-9 h-9 border border-warm-ivory/20 flex items-center justify-center text-warm-ivory/80 hover:border-antique-gold hover:text-antique-gold transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </button>
              <button
                onClick={() => handleSocialClick('Pinterest')}
                className="w-9 h-9 border border-warm-ivory/20 flex items-center justify-center text-warm-ivory/80 hover:border-antique-gold hover:text-antique-gold transition-colors"
                aria-label="Pinterest"
              >
                <span className="font-heading text-sm font-semibold">P</span>
              </button>
              <button
                onClick={() => handleSocialClick('YouTube')}
                className="w-9 h-9 border border-warm-ivory/20 flex items-center justify-center text-warm-ivory/80 hover:border-antique-gold hover:text-antique-gold transition-colors"
                aria-label="YouTube"
              >
                <YoutubeIcon />
              </button>
            </div>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-3">
            <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-antique-gold mb-5">
              Customer Care
            </h3>
            <ul className="space-y-3 text-sm text-warm-ivory/75">
              <li>
                <Link to="/info/contact" className="hover:text-antique-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/info/shipping" className="hover:text-antique-gold transition-colors">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link to="/info/returns" className="hover:text-antique-gold transition-colors">
                  Returns and Exchanges
                </Link>
              </li>
              <li>
                <Link to="/info/faq" className="hover:text-antique-gold transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-antique-gold transition-colors">
                  Track Your Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="lg:col-span-2">
            <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-antique-gold mb-5">
              Information
            </h3>
            <ul className="space-y-3 text-sm text-warm-ivory/75">
              <li>
                <Link to="/about" className="hover:text-antique-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-antique-gold transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/info/privacy" className="hover:text-antique-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/info/terms" className="hover:text-antique-gold transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-antique-gold/90 hover:text-antique-gold transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Portal (Demo)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-antique-gold mb-5">
              Categories
            </h3>
            <ul className="space-y-3 text-sm text-warm-ivory/75">
              <li>
                <Link to="/shop/silk-sarees" className="hover:text-antique-gold transition-colors">
                  Silk Sarees
                </Link>
              </li>
              <li>
                <Link to="/shop/banarasi-sarees" className="hover:text-antique-gold transition-colors">
                  Banarasi Sarees
                </Link>
              </li>
              <li>
                <Link to="/shop/wedding-collection" className="hover:text-antique-gold transition-colors">
                  Wedding Collection
                </Link>
              </li>
              <li>
                <Link to="/shop/designer-sarees" className="hover:text-antique-gold transition-colors">
                  Designer Sarees
                </Link>
              </li>
              <li>
                <Link to="/shop/festive-collection" className="hover:text-antique-gold transition-colors">
                  Festive Collection
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Mock Notice */}
        <div className="mt-14 pt-8 border-t border-warm-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warm-ivory/50">
          <p>
            &copy; {new Date().getFullYear()} {contactSettings.brandName}. Mock E-Commerce Showcase.
          </p>
          <p className="text-center sm:text-right">
            Demo storefront powered by sample data. No real payments or orders are processed.
          </p>
        </div>
      </div>
    </footer>
  );
}
