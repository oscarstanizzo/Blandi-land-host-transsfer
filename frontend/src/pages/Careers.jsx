import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, DollarSign, CheckCircle2, ArrowRight, Mail } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";

const JOBS = [
  {
    title: "Assistant Store Manager",
    type: "Full-Time · Etobicoke, ON",
    salary: "$52,000 – $62,000 / year",
    summary:
      "Support the Store Manager in daily operations of The Lawn Barber's Etobicoke office and yard, including scheduling, customer relations, inventory and crew leadership.",
    responsibilities: [
      "Oversee daily scheduling of lawn care crews and equipment",
      "Lead customer service and respond to client inquiries",
      "Manage inventory of fuel, supplies and small equipment",
      "Train new crew members on safety and brand standards",
      "Generate weekly reports for senior leadership",
    ],
    qualifications: [
      "2+ years in retail, operations or service management",
      "Strong leadership and communication skills",
      "Valid Ontario G driver's licence",
      "Comfort using scheduling software (Jobber, Google Workspace)",
      "Post-secondary diploma in Business or related field preferred",
    ],
    benefits: [
      "Health and dental benefits after 90 days",
      "Paid vacation and statutory holidays",
      "Performance-based annual bonus",
      "Annual professional development budget",
    ],
  },
  {
    title: "Lawn Care Technician",
    type: "Seasonal Full-Time · Etobicoke, ON",
    salary: "$22 – $26 / hour",
    summary:
      "Hands-on role delivering high-quality mowing, edging, trimming and lawn treatments at residential and commercial properties across Etobicoke.",
    responsibilities: [
      "Operate commercial mowers, trimmers and blowers safely",
      "Apply fertilizers and weed treatments per safety protocols",
      "Perform property assessments and recommend services",
      "Maintain equipment in clean, ready-to-use condition",
      "Communicate professionally with customers on-site",
    ],
    qualifications: [
      "Valid Ontario G driver's licence with clean record",
      "Physical ability to lift 25 kg and work outdoors",
      "Experience with commercial lawn equipment preferred",
      "Pesticide applicator licence considered an asset",
      "Reliable, punctual and team-oriented",
    ],
    benefits: [
      "Hourly premium for licenced applicators",
      "Company-provided uniforms and PPE",
      "Overtime opportunities throughout summer",
      "End-of-season performance bonus",
    ],
  },
  {
    title: "Landscaping Crew Member",
    type: "Seasonal Full-Time · Etobicoke, ON",
    salary: "$20 – $24 / hour",
    summary:
      "Support landscaping projects including garden installation, sod laying, mulching, hardscape prep and seasonal clean-ups across the Etobicoke region.",
    responsibilities: [
      "Assist with garden design installations and plantings",
      "Lay sod, spread mulch and prepare soil beds",
      "Operate hand tools and small power equipment",
      "Support hardscape projects (interlock, edging, retaining walls)",
      "Maintain a clean and safe job site",
    ],
    qualifications: [
      "Previous landscaping or outdoor labour experience preferred",
      "Strong work ethic and willingness to learn",
      "Physical stamina for full-day outdoor work",
      "Ontario G or G2 licence preferred",
      "Team-oriented attitude with a focus on quality",
    ],
    benefits: [
      "Training in landscape design and installation",
      "Pathway to promotion within The Lawn Barber",
      "Daily lunch stipend on long-haul jobs",
      "Friendly, supportive crew culture",
    ],
  },
];

export default function CareersPage() {
  return (
    <div data-testid="careers-page">
      <PageHero
        eyebrow="Careers"
        title="Sharpen your career, outdoors."
        subtitle="Join a Etobicoke crew that takes pride in clean cuts, clean trucks and a cleaner planet. We invest in our people first."
        image="https://images.pexels.com/photos/28965891/pexels-photo-28965891.jpeg"
        testid="careers-hero"
      />

      {/* Why us */}
      <section className="tlb-section bg-white" data-testid="why-us">
        <div className="tlb-container">
          <SectionHeader
            eyebrow="Why Work With Us"
            title="Great people. Better lawns. Best summer of your life."
            align="center"
          />
          <div className="grid md:grid-cols-3 gap-6 mt-14">
            {[
              { title: "Real Growth", desc: "Promotion paths from crew member to manager — most of our leadership came up from the truck." },
              { title: "Right Tools", desc: "We invest in the best commercial equipment, PPE and battery-powered tech so you can do your best work." },
              { title: "True Team", desc: "We hire for character first. Expect respect, support and Friday lunches on us." },
            ].map((b, i) => (
              <div key={i} className="tlb-card" data-testid={`why-${i}`}>
                <h3 className="font-sub font-semibold text-xl text-black">{b.title}</h3>
                <p className="mt-3 font-body text-sm text-black/70 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job listings */}
      <section className="tlb-section bg-[#F6F8F5]" data-testid="job-listings">
        <div className="tlb-container space-y-8">
          <SectionHeader
            eyebrow="Open Positions"
            title="Three roles. One sharp team."
          />

          {JOBS.map((job, i) => (
            <article
              key={i}
              className="bg-white border border-[#E5E7EB] p-8 md:p-10"
              data-testid={`job-${i}`}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
                <div>
                  <div className="tlb-eyebrow mb-2 flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> {job.type}
                  </div>
                  <h3 className="font-heading font-bold text-2xl md:text-3xl text-black">{job.title}</h3>
                </div>
                <div className="flex items-center gap-2 font-sub font-semibold text-[#2E7D32]">
                  <DollarSign className="w-5 h-5" /> {job.salary}
                </div>
              </div>

              <p className="mt-6 font-body text-base text-black/80 leading-relaxed">{job.summary}</p>

              <div className="grid md:grid-cols-3 gap-8 mt-8">
                <div>
                  <h4 className="font-sub font-semibold text-sm uppercase tracking-widest text-[#2E7D32] mb-3">Responsibilities</h4>
                  <ul className="space-y-2 font-body text-sm text-black/80">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#2E7D32] mt-0.5 flex-shrink-0" />{r}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-sub font-semibold text-sm uppercase tracking-widest text-[#2E7D32] mb-3">Qualifications</h4>
                  <ul className="space-y-2 font-body text-sm text-black/80">
                    {job.qualifications.map((r) => (
                      <li key={r} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#2E7D32] mt-0.5 flex-shrink-0" />{r}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-sub font-semibold text-sm uppercase tracking-widest text-[#2E7D32] mb-3">Benefits</h4>
                  <ul className="space-y-2 font-body text-sm text-black/80">
                    {job.benefits.map((r) => (
                      <li key={r} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#2E7D32] mt-0.5 flex-shrink-0" />{r}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center gap-4">
                <Link to="/contact" className="tlb-btn-primary" data-testid={`apply-${i}`}>
                  Apply Now <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="mailto:careers@thelawnbarber.ca" className="inline-flex items-center gap-2 font-sub font-semibold text-sm text-black hover:text-[#2E7D32]">
                  <Mail className="w-4 h-4" /> careers@thelawnbarber.ca
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
