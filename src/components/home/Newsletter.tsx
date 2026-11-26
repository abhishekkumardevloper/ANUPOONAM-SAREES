import { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import GoldDivider from '../ui/GoldDivider';

export default function Newsletter() {
  const { siteContent, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Thank you for joining ANUPOONAM SAREES (Demo subscription).', 'success');
  };

  return (
    <section className="section-padding bg-rich-maroon text-warm-ivory relative overflow-hidden">
      <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-antique-gold/25" />

      <div className="container-luxury relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-label mb-3">Private Atelier Dispatch</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-light tracking-wider uppercase mb-4">
            {siteContent.newsletterHeading}
          </h2>
          <GoldDivider className="mb-5" />
          <p className="text-sm sm:text-base text-warm-ivory/80 mb-8 leading-relaxed">
            {siteContent.newsletterSubheading}
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 px-6 py-4 bg-warm-ivory/10 border border-antique-gold/50 text-sm text-antique-gold">
              <CheckCircle className="w-5 h-5" />
              <span>Welcome to the Anupoonam Circle (Demo confirmation).</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="flex-1 px-5 py-3.5 bg-warm-ivory/10 border border-antique-gold/40 text-warm-ivory placeholder:text-warm-ivory/50 text-sm focus:border-antique-gold focus:bg-warm-ivory/15"
              />
              <button
                type="submit"
                className="btn-gold px-7 py-3.5 shrink-0 inline-flex items-center justify-center gap-2"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
