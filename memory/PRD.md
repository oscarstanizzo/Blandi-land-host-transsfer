# The Lawn Barber — Product Requirements Document

## Original Problem
Build a professional, modern, visually appealing marketing website for **The Lawn Barber**, a lawn care and landscaping business in Etobicoke, Ontario, Canada. The site doubles as a Grade 12 Business Management culminating project demonstrating branding, leadership, strategic planning, and social responsibility concepts.

## Branding
- Name: The Lawn Barber
- Tagline: "Where Every Lawn Gets a Fresh Cut"
- Colors: #2E7D32 (dark green), #81C784 (light green), #000000, #FFFFFF
- Fonts: Montserrat (H1/H2), Poppins (subheadings), Open Sans (body)

## Tech Stack
- Frontend: React 19 + React Router 7 + Tailwind CSS + shadcn/ui + lucide-react + sonner
- Backend: FastAPI + MongoDB (motor) — single `/api/contact` POST/GET endpoint
- Deployment: Supervisor-managed services

## Pages Implemented (Dec 2025)
1. **Home** — hero, stats, promo, services preview, community CTA, testimonials, final CTA
2. **About Us** — story, mission, vision, 5 core values (Customer Satisfaction, Reliability, Professionalism, Sustainability, Teamwork)
3. **Services** — 6 service cards (Lawn Mowing, Landscaping, Yard Clean-Up, Seasonal Maintenance, Commercial, Snow Removal "coming soon"), 4-step process
4. **Leadership & Community** — Green Communities Program (1 tree per 10 customers), 4 pillars, impact stats
5. **Careers** — 3 detailed job listings (Assistant Store Manager, Lawn Care Technician, Landscaping Crew Member) with responsibilities, qualifications, salary, benefits
6. **Gallery** — 12 stock images with lightbox modal
7. **Strategic Plan** — Mission, Vision, SWOT (4 quadrants), 5-year SMART goal, 3 objectives, 3 projects, 4 KPIs
8. **Contact** — full quote form (Name, Email, Phone, Service, Message) saved to MongoDB, info card, service area, embedded Google Map of Etobicoke, ON

## Backend Endpoints
- `GET /api/health` — health check
- `POST /api/contact` — submit quote/contact request (name, email, phone, service, message)
- `GET /api/contact` — list submissions (admin/internal)

## User Personas
- Etobicoke homeowners seeking reliable weekly lawn care
- Commercial property managers needing contracted maintenance
- Job seekers looking for outdoor seasonal work
- Grade 12 Business Management teacher / project evaluator

## Core Requirements (Static)
- Mobile-friendly responsive layout
- Strong contrast, plenty of whitespace
- Maximum 3 fonts
- Professional navigation menu (8 pages)
- All interactive elements have data-testid attributes
- Contact form stored in MongoDB

## Backlog (P1/P2)
- P1: Admin dashboard to view contact submissions
- P1: Email notifications when a quote is submitted (SendGrid/Resend)
- P2: Online booking + calendar integration
- P2: Customer testimonials submission flow
- P2: Snow removal service launch microsite
- P2: Blog / seasonal lawn care tips

## Next Action Items
- Optional: integrate email notifications via Resend/SendGrid for quote submissions
- Optional: add admin login + dashboard to view contact submissions
- Optional: add real photographs once provided by the business
