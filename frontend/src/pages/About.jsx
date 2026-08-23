import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShieldCheck, Briefcase, Leaf, Users, ArrowRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";

const VALUES = [
  { icon: Heart, title: "Customer Satisfaction", desc: "Every interaction is centred on the homeowner. We listen first, then deliver." },
  { icon: ShieldCheck, title: "Reliability", desc: "Show up on time. Do what we said. No excuses, no missed visits." },
  { icon: Briefcase, title: "Professionalism", desc: "Uniformed, insured, and trained crews. Sharp tools and sharper standards." },
  { icon: Leaf, title: "Sustainability", desc: "Native plant choices where they suit the site, and disposal we handle properly. No greenwashing." },
  { icon: Users, title: "Teamwork", desc: "We grow together. Our crew supports one another and shares every win." },
];

export default function AboutPage() {
  return (
    <div data-testid="about-page">
      <PageHero
        eyebrow="About Us"
        title="Etobicoke's Local Lawn Specialists."
        subtitle="A family-rooted lawn care and landscaping company serving residential and commercial clients across the Etobicoke region."
        image="https://images.unsplash.com/photo-1734079692160-fcbe4be6ab96?crop=entropy&cs=srgb&fm=jpg&q=85&w=1920"
        testid="about-hero"
      />

      {/* Story */}
      <section className="tlb-section bg-white" data-testid="about-story">
        <div className="tlb-container grid lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-2">
            <SectionHeader
              eyebrow="Our Story"
              title="Born in Etobicoke. Rooted in service."
            />
          </div>
          <div className="lg:col-span-3 space-y-5 font-body text-base md:text-lg text-black/80 leading-relaxed">
            <p>
              Blandi Land was founded on a simple idea: lawn care should feel as polished as a
              barber's haircut — precise, consistent and personal. From day one, we've worked
              alongside homeowners, property managers and small businesses across Etobicoke to
              deliver outdoor spaces they can be proud of.
            </p>
            <p>
              We're more than a mowing crew. We are landscape designers, sustainability champions
              and community partners — and we treat every yard like our own.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="tlb-section bg-[#F1F2ED]" data-testid="mission-vision">
        <div className="tlb-container grid md:grid-cols-2 gap-6">
          <div className="bg-white border-l-8 border-[#476932] p-10" data-testid="mission-card">
            <div className="tlb-eyebrow mb-3">Mission Statement</div>
            <h3 className="font-heading font-bold text-2xl md:text-3xl text-black leading-tight">
              Helping Etobicoke maintain beautiful, healthy, well-kept outdoor spaces.
            </h3>
            <p className="mt-5 font-body text-black/75 leading-relaxed">
              Blandi Land offers lawn maintenance and landscaping services to both residential
              and business clients in the Etobicoke region. Our mission is to help customers
              maintain beautiful, healthy, and well-kept outdoor spaces through reliable service,
              skilled employees, and environmentally responsible practices.
            </p>
          </div>
          <div className="bg-[#476932] text-white p-10" data-testid="vision-card">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#B3C97F] font-sub font-semibold mb-3">
              Vision Statement
            </div>
            <h3 className="font-heading font-bold text-2xl md:text-3xl leading-tight">
              The most respected lawn care brand in Etobicoke.
            </h3>
            <p className="mt-5 font-body text-white/90 leading-relaxed">
              Blandi Land strives to establish itself as the most respected and recognizable
              lawn care and landscaping company in the Etobicoke area by providing excellent
              services, broadening its client base, and adopting sustainable landscaping practices
              that benefit both customers and the environment.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="tlb-section bg-white" data-testid="values-section">
        <div className="tlb-container">
          <SectionHeader
            eyebrow="Core Values"
            title="Five values, sharpened every day."
            subtitle="They shape how we hire, how we work and how we treat every property in our care."
            align="center"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-14">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="tlb-card text-center" data-testid={`value-${i}`}>
                  <div className="w-14 h-14 bg-[#476932] text-white inline-flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-sub font-semibold text-lg text-black">{v.title}</h3>
                  <p className="mt-3 font-body text-sm text-black/70 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#000] text-white" data-testid="about-cta">
        <div className="tlb-container py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <h3 className="font-heading font-bold text-2xl md:text-4xl">
            Want to work with a team that cares?
          </h3>
          <Link to="/contact" className="tlb-btn-primary" data-testid="about-cta-btn">
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
