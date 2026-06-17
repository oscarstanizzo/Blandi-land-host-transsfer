import React from "react";
import { Link } from "react-router-dom";
import {
  Scissors,
  Leaf,
  Sparkles,
  Calendar,
  Building2,
  Snowflake,
  ArrowRight,
  Check,
  Star,
  MapPin,
} from "lucide-react";
import { SectionHeader } from "../components/SectionHeader";

const SERVICES = [
  { icon: Scissors, title: "Lawn Mowing", desc: "Crisp, even cuts that keep your grass thick, healthy and barber-sharp." },
  { icon: Leaf, title: "Landscaping", desc: "Custom garden beds, planting, mulching and outdoor design." },
  { icon: Sparkles, title: "Yard Clean-Up", desc: "Leaf, debris and brush removal that leaves your property spotless." },
  { icon: Calendar, title: "Seasonal Maintenance", desc: "Spring openings, fall closings and year-round upkeep schedules." },
];

const STATS = [
  { value: "10+", label: "Years of Combined Experience" },
  { value: "500+", label: "Etobicoke Lawns Served" },
  { value: "98%", label: "Customer Satisfaction" },
  { value: "1 Tree", label: "Planted Per 10 New Clients" },
];

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    location: "Mimico, ON",
    quote:
      "Hands-down the most reliable lawn crew we've ever hired. They show up on time and the cut is razor-sharp every single week.",
  },
  {
    name: "James K.",
    location: "The Kingsway, ON",
    quote:
      "Beyond the great work, I love that 10% of new clients results in a tree planted in our community. Excellent values.",
  },
  {
    name: "Patricia L.",
    location: "Long Branch",
    quote:
      "Switched from a big chain — The Lawn Barber's pricing is fair, the team is friendly, and my lawn has never looked better.",
  },
];

export default function HomePage() {
  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section
        className="relative min-h-[88vh] flex items-center text-white overflow-hidden"
        data-testid="home-hero"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1558904541-efa843a96f01?crop=entropy&cs=srgb&fm=jpg&q=85&w=1920)",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" aria-hidden="true" />

        <div className="relative tlb-container py-24 w-full">
          <div className="max-w-3xl tlb-fade-up">
            <div className="inline-flex items-center gap-2 bg-[#2E7D32] text-white px-4 py-2 mb-6">
              <MapPin className="w-4 h-4 text-[#81C784]" />
              <span className="font-sub font-semibold text-xs uppercase tracking-[0.3em]">
                Etobicoke · Ontario
              </span>
            </div>
            <h1
              className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tighter"
              data-testid="hero-title"
            >
              Where Every Lawn<br />
              <span className="text-[#81C784]">Gets a Fresh Cut.</span>
            </h1>
            <p
              className="mt-8 font-body text-base md:text-xl text-white/85 max-w-2xl leading-relaxed"
              data-testid="hero-subtitle"
            >
              Professional lawn care with a commitment to greener communities. Sharp cuts, clean
              edges and a sustainable approach — proudly serving Etobicoke homes and businesses.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="tlb-btn-primary" data-testid="hero-quote-cta">
                Request a Free Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/services" className="tlb-btn-outline bg-transparent border-white text-white hover:bg-white hover:text-[#2E7D32]" data-testid="hero-services-cta">
                Our Services
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-6 text-sm font-body">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#81C784] text-[#81C784]" />
                ))}
              </div>
              <span className="text-white/80">Rated 5.0 by Etobicoke homeowners</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#000] text-white" data-testid="stats-section">
        <div className="tlb-container grid grid-cols-2 md:grid-cols-4 gap-8 py-14">
          {STATS.map((s, i) => (
            <div key={i} className="text-center" data-testid={`stat-${i}`}>
              <div className="font-heading font-extrabold text-3xl md:text-5xl text-[#81C784]">
                {s.value}
              </div>
              <div className="font-sub text-xs md:text-sm uppercase tracking-widest mt-2 text-white/80">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="tlb-section bg-white" data-testid="promo-section">
        <div className="tlb-container grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHeader
              eyebrow="The Barber Difference"
              title="Professional Lawn Care with a Commitment to Greener Communities."
              subtitle="We treat every lawn like a fresh haircut: precise, consistent, and finished with care. Behind every blade is a team that takes pride in clean lines, sharp results, and helping Etobicoke grow greener — one yard at a time."
              testid="promo-header"
            />
            <ul className="mt-8 space-y-3 font-body text-base text-black/85">
              {[
                "Trained, uniformed and insured crews",
                "Eco-friendly equipment and practices",
                "Transparent pricing — no surprise fees",
                "One tree planted per 10 new customers",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0 w-5 h-5 bg-[#2E7D32] text-white inline-flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link to="/about" className="tlb-link text-[#2E7D32] inline-flex items-center gap-2 border-b-2 border-[#2E7D32] pb-1" data-testid="promo-about-link">
                Learn About Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1592595896616-c37162298647?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200"
              alt="Beautiful landscaped property"
              className="w-full h-[520px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#2E7D32] text-white p-6 max-w-xs hidden md:block">
              <div className="font-heading font-bold text-2xl">Free Quotes</div>
              <p className="font-body text-sm text-white/90 mt-1">
                Within 24 hours. No commitment, no pressure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="tlb-section bg-[#F6F8F5]" data-testid="home-services-section">
        <div className="tlb-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <SectionHeader
              eyebrow="What We Do"
              title="Sharp Service. Healthy Lawns."
              subtitle="From weekly maintenance to full landscape transformations, we handle every detail with precision."
              testid="services-preview-header"
            />
            <Link to="/services" className="tlb-link text-black hover:text-[#2E7D32] inline-flex items-center gap-2" data-testid="services-view-all">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="tlb-card" data-testid={`service-card-${i}`}>
                  <div className="w-12 h-12 bg-[#2E7D32] text-white inline-flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-sub font-semibold text-xl text-black">{s.title}</h3>
                  <p className="mt-3 font-body text-sm text-black/70 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMUNITY CTA */}
      <section className="relative bg-[#2E7D32] text-white overflow-hidden" data-testid="home-community-banner">
        <div className="tlb-container py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#81C784] font-sub font-semibold mb-4">
              <Leaf className="w-4 h-4" /> Green Communities Program
            </div>
            <h2 className="font-heading font-bold text-3xl md:text-5xl leading-tight">
              For every 10 new customers, we plant 1 tree in Etobicoke.
            </h2>
            <p className="mt-5 font-body text-white/85 max-w-xl leading-relaxed">
              It's our way of giving back. Cleaner air, cooler streets, stronger neighbourhoods —
              one client at a time.
            </p>
            <div className="mt-7">
              <Link to="/community" className="inline-flex items-center gap-2 bg-white text-[#2E7D32] px-7 py-3.5 font-sub font-semibold text-sm uppercase tracking-wider hover:bg-[#81C784] hover:text-black transition" data-testid="community-learn-cta">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1625766924110-efbb2db1d1d0?w=600&q=85" alt="Green community" className="w-full h-64 object-cover" />
            <img src="https://images.unsplash.com/photo-1647664876984-611e1666dc83?w=600&q=85" alt="Landscaping project" className="w-full h-64 object-cover mt-10" />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="tlb-section bg-white" data-testid="testimonials-section">
        <div className="tlb-container">
          <SectionHeader
            eyebrow="What Etobicoke Says"
            title="A reputation built one lawn at a time."
            align="center"
          />
          <div className="grid md:grid-cols-3 gap-6 mt-14">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="tlb-card" data-testid={`testimonial-${i}`}>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#2E7D32] text-[#2E7D32]" />
                  ))}
                </div>
                <p className="font-body text-base text-black/85 leading-relaxed">"{t.quote}"</p>
                <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                  <div className="font-sub font-semibold text-black">{t.name}</div>
                  <div className="font-body text-sm text-black/60">{t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#000] text-white" data-testid="final-cta-section">
        <div className="tlb-container py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-heading font-bold text-2xl md:text-4xl tracking-tight">
              Ready for a fresh cut?
            </h3>
            <p className="font-body text-white/75 mt-2">
              Book a free, no-obligation quote for your property today.
            </p>
          </div>
          <Link to="/contact" className="tlb-btn-primary" data-testid="final-cta">
            Request a Free Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
