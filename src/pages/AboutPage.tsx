import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Breadcrumb from '../components/ui/Breadcrumb';
import GoldDivider from '../components/ui/GoldDivider';
import LuxuryImage from '../components/ui/LuxuryImage';

export default function AboutPage() {
  const { siteContent } = useApp();

  return (
    <div className="bg-warm-ivory min-h-screen">
      {/* Header */}
      <div className="bg-rich-maroon text-warm-ivory py-16 sm:py-24">
        <div className="container-luxury text-center max-w-3xl">
          <Breadcrumb
            items={[{ label: 'About Us' }]}
            className="justify-center text-warm-ivory/75 mb-5"
          />
          <p className="text-label mb-3">Elegance Woven in Tradition</p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light uppercase tracking-wide mb-5">
            {siteContent.brandStoryHeading}
          </h1>
          <GoldDivider className="mb-5" />
          <p className="font-heading italic text-xl text-warm-ivory/90">
            Draped in Grace, Rooted in Tradition
          </p>
        </div>
      </div>

      {/* Main Editorial Story */}
      <div className="container-luxury py-16 sm:py-20 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] max-w-lg mx-auto overflow-hidden shadow-luxury">
              <LuxuryImage
                src={siteContent.brandStoryImage}
                alt="Anupoonam Sarees Heritage"
                aspectClass="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-label">Our Philosophy</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-light text-charcoal">
              Every Saree Tells a Story
            </h2>
            <p className="text-base sm:text-lg text-charcoal/85 leading-relaxed">
              {siteContent.brandStoryText}
            </p>
            <p className="text-base text-charcoal/70 leading-relaxed">
              {siteContent.brandStorySecondaryText}
            </p>
            <div className="p-6 bg-soft-cream/70 border-l-2 border-antique-gold">
              <p className="font-heading italic text-xl text-charcoal">
                &ldquo;A saree is not merely worn; it carries blessings, ancestral looms, and memories passed from mother to daughter.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Master Weaver Clusters',
              copy: 'From Varanasi’s katan silk brocades to Kanchipuram’s korvai borders and Yeola’s Paithani looms, every motif respects regional lineage.',
            },
            {
              title: 'Uncompromising Purity',
              copy: 'Curated pure mulberry silk, Chanderi cotton-silk, sheer organza, and breathable linen selected for drape, comfort, and longevity.',
            },
            {
              title: 'Modern Indian Grace',
              copy: 'Designed for brides, mothers, collectors, and contemporary women celebrating weddings, festivals, and quiet everyday elegance.',
            },
          ].map((pillar) => (
            <div key={pillar.title} className="bg-white border border-antique-gold/25 p-8">
              <span className="block w-8 h-px bg-antique-gold mb-4" />
              <h3 className="font-heading text-2xl text-charcoal mb-3">{pillar.title}</h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">{pillar.copy}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center pt-4">
          <Link to="/shop" className="btn-primary inline-flex items-center gap-3">
            <span>Explore Our Collection</span>
            <ArrowRight className="w-4 h-4 text-antique-gold" />
          </Link>
        </div>
      </div>
    </div>
  );
}
