import React, { useState, useEffect } from "react";
import "./App.css";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const BUSINESS_NAME = "Lakshmi Enterprises";
const BUSINESS_EMAIL = "Lakshmienterprises0311@gmail.com";
const ADDRESS =
  "Ank Road, 1st Cross, Achutha Rao Layout, Near Ganapathi Urban Co-operative Bank, Shivamogga – 577201";

const NAV_LINKS = [
  { href: "#systems", label: "Solar Systems" },
  { href: "#installations", label: "Installations" },
  { href: "#process", label: "How It Works" },
  { href: "#estimator", label: "Estimator" },
  { href: "#faq", label: "FAQ" },
];

const CORE_SYSTEMS = [
  {
    code: "01 · GRID-TIED",
    title: "On-Grid Solar Systems",
    desc: "Generate clean daytime solar power and stay connected to the utility grid for continuous electricity and net-metering bill savings.",
    badge: "Best for Lower Bills",
    accent: "#e6a23c",
  },
  {
    code: "02 · INDEPENDENT",
    title: "Off-Grid Solar Systems",
    desc: "Generate and store your own solar energy in dedicated battery banks for reliable power even during grid outages or in remote areas.",
    badge: "Energy Independence",
    accent: "#2d6a4f",
  },
  {
    code: "03 · DUAL FLEX",
    title: "Hybrid Solar System",
    desc: "Combine solar panels, battery storage, and grid connectivity for uninterrupted, intelligent power management day and night.",
    badge: "Solar + Battery + Grid",
    accent: "#8c4a27",
  },
];

const PHOTO_SOLUTIONS = [
  {
    id: "res",
    tag: "RESIDENTIAL SOLAR",
    title: "Homes & Villas",
    subtitle: "Clean rooftop power for your family.",
    desc: "Cut monthly electricity bills with neat, leak-proof rooftop installations tailored for independent houses and apartments in Shivamogga.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "com",
    tag: "COMMERCIAL SOLAR",
    title: "Offices, Shops & Buildings",
    subtitle: "Turn idle roof space into savings.",
    desc: "High-yield commercial solar installations engineered to reduce operating costs and deliver dependable daytime energy.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "bat",
    tag: "STORAGE & BACKUP",
    title: "Battery & Hybrid Backup",
    subtitle: "Keep the lights on after dark.",
    desc: "Store excess afternoon sunshine in reliable battery banks for smooth power backup whenever the grid goes down.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
  },
];

const BENEFITS = [
  {
    metric: "Lower Bills",
    title: "Up to 90% Bill Reduction",
    desc: "Offset daytime and monthly electricity expenses with dependable clean solar generation.",
  },
  {
    metric: "Long Life",
    title: "25-Year Output Warranty",
    desc: "Tier-1 solar modules and sturdy mounting structures built for Indian weather.",
  },
  {
    metric: "Trusted Backing",
    title: "Authorized Distributor",
    desc: "Local Shivamogga service backed directly by Sumukha Enterprise engineering.",
  },
  {
    metric: "Eco Impact",
    title: "Clean & Sustainable",
    desc: "Reduce carbon emissions while increasing the long-term value of your property.",
  },
];

const STEPS = [
  {
    step: "STEP 01",
    title: "Free Rooftop Consultation",
    desc: "We visit your site in Shivamogga to assess roof space, shading, and electricity usage.",
  },
  {
    step: "STEP 02",
    title: "Custom Design & Quote",
    desc: "Clear proposal for On-Grid, Off-Grid, or Hybrid systems backed by Sumukha Enterprise.",
  },
  {
    step: "STEP 03",
    title: "Safe Rooftop Installation",
    desc: "Clean wiring, corrosion-proof structures, and precision installation with zero roof leakage.",
  },
  {
    step: "STEP 04",
    title: "Handover & Local Support",
    desc: "Complete testing, commissioning, and dependable post-installation service.",
  },
];

const FAQS = [
  {
    q: "What is the difference between On-Grid, Off-Grid, and Hybrid solar systems?",
    a: "On-Grid stays connected to the utility grid for bill savings via net metering. Off-Grid works independently using battery storage. Hybrid combines solar, battery backup, and grid power for maximum flexibility.",
  },
  {
    q: "Do you handle both residential and commercial installations?",
    a: "Yes. Lakshmi Enterprises provides turnkey rooftop solar installation for homes, villas, apartments, shops, offices, and commercial buildings across Shivamogga and nearby areas.",
  },
  {
    q: "What is your relationship with Sumukha Enterprise?",
    a: "Lakshmi Enterprises is an Authorized Distributor of Sumukha Enterprise, bringing Sumukha's solar engineering standards together with dedicated local service in Shivamogga.",
  },
  {
    q: "How can I request a quote or site visit?",
    a: `Click any Get Quote button on this page to send your details, or email us directly at ${BUSINESS_EMAIL}.`,
  },
];

export default function SolarHome({ onOpenPrivacy }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [segment, setSegment] = useState("residential");
  const [monthlyBill, setMonthlyBill] = useState(4500);
  const [tilt, setTilt] = useState({ x: 8, y: -10 });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "Shivamogga",
    solutionType: "On-Grid Solar Systems",
    monthlyBill: "₹4,500",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/health`).catch(() => {});
  }, []);

  const tariff = segment === "residential" ? 7.5 : 9.0;
  const estimatedKw = Math.max(1, Math.round(monthlyBill / tariff / 120));
  const annualSavings = Math.round(estimatedKw * 120 * 12 * tariff * 0.88);
  const roofSqFt = estimatedKw * 95;

  const handle3DMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-py * 18).toFixed(1)),
      y: Number((px * 20).toFixed(1)),
    });
  };

  const reset3D = () => setTilt({ x: 8, y: -10 });

  const openQuote = (preselected = "On-Grid Solar Systems") => {
    setMenuOpen(false);
    setStatus({ type: "", message: "" });
    setFormData((prev) => ({
      ...prev,
      solutionType: preselected,
      monthlyBill: `₹${monthlyBill.toLocaleString("en-IN")}`,
    }));
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!formData.name.trim() || cleanPhone.length < 10) {
      setStatus({
        type: "error",
        message: "Please enter your name and a valid 10-digit mobile number.",
      });
      return;
    }

    setSubmitting(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 35000);

    try {
      const res = await fetch(`${API_BASE_URL}/api/solar-quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          ...formData,
          phone: cleanPhone,
          businessContactTarget: BUSINESS_EMAIL,
          estimatedKw: `${estimatedKw} kW`,
          sourceWebsite: BUSINESS_NAME,
        }),
      });
      clearTimeout(timer);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Could not submit your request right now.");
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your inquiry has been sent to Lakshmi Enterprises. We will contact you shortly.",
      });
      setFormData({
        name: "",
        phone: "",
        city: "Shivamogga",
        solutionType: "On-Grid Solar Systems",
        monthlyBill: `₹${monthlyBill.toLocaleString("en-IN")}`,
      });
    } catch (err) {
      clearTimeout(timer);
      setStatus({
        type: "error",
        message:
          err.name === "AbortError"
            ? "Server is waking up—please tap Submit once more."
            : err.message || "Unable to submit quote request. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="le-root">
      {/* Clean Typography Header (No Logo) */}
            {/* Top Header — Logo Beside Lakshmi Enterprises */}
      <header className="le-header">
        <div className="le-wrap le-header__bar">
          <a href="#top" className="le-brand">
            <img
              src="/lakshmi-logo.png"
              alt="Lakshmi Enterprises Logo"
              className="le-brand__logo"
            />
            <div className="le-brand__text">
              <strong>LAKSHMI ENTERPRISES</strong>
              <small>Authorized Distributor · Sumukha Enterprise</small>
            </div>
          </a>

          <nav className="le-nav" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="le-header__actions">
            <button
              type="button"
              className="le-btn le-btn--gold le-btn--sm"
              onClick={() => openQuote()}
            >
              Get Quote
            </button>
            <button
              type="button"
              className="le-burger"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="le-mobile-drawer">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              onClick={() => setMenuOpen(false)}
            >
              {BUSINESS_EMAIL}
            </a>
          </div>
        )}
      </header>

      {/* Full Graphics & Animated 3D Hero Section */}
      <section id="top" className="le-hero">
        <div className="le-hero__grid-bg" aria-hidden="true" />
        <div className="le-orb le-orb--gold" aria-hidden="true" />
        <div className="le-orb le-orb--green" aria-hidden="true" />

        <div className="le-wrap le-hero__grid">
          <div className="le-hero__copy">
            <span className="le-pill">
              ◆ AUTHORIZED DISTRIBUTOR OF SUMUKHA ENTERPRISE
            </span>
            <h1 className="le-hero__title">
              Power Your Roof With{" "}
              <span className="le-gradient-text">Clean Solar Energy.</span>
            </h1>
            <p className="le-hero__lead">
              Lakshmi Enterprises brings reliable On-Grid, Off-Grid, and Hybrid
              rooftop solar installations for homes and commercial buildings in
              Shivamogga.
            </p>

            <div className="le-hero__actions">
              <button
                type="button"
                className="le-btn le-btn--brown le-btn--lg"
                onClick={() => openQuote()}
              >
                Request Free Site Survey →
              </button>
              <a href="#estimator" className="le-btn le-btn--outline le-btn--lg">
                Calculate Savings
              </a>
            </div>

            <div className="le-hero__stats">
              <div>
                <strong>25 Yrs</strong>
                <span>Panel Warranty</span>
              </div>
              <div>
                <strong>Up to 90%</strong>
                <span>Bill Reduction</span>
              </div>
              <div>
                <strong>Local</strong>
                <span>Shivamogga Team</span>
              </div>
            </div>
          </div>

          {/* Interactive 3D & Animated Vector Graphic Stage */}
          <div
            className="le-3d-stage"
            onMouseMove={handle3DMove}
            onMouseLeave={reset3D}
          >
            <div
              className="le-3d-card"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              {/* Spinning Sun Core */}
              <div className="le-3d-sun" aria-hidden="true">
                <span className="le-3d-sun__core" />
                <span className="le-3d-sun__ring" />
              </div>

              {/* Animated SVG Isometric Solar Array & Energy Flow */}
              <svg
                className="le-3d-svg"
                viewBox="0 0 420 320"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="lePanel" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2d6a4f" />
                    <stop offset="100%" stopColor="#1b4332" />
                  </linearGradient>
                  <linearGradient id="leRay" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f4b942" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#f4b942" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Animated Energy Rays */}
                <line
                  x1="315"
                  y1="68"
                  x2="215"
                  y2="152"
                  stroke="url(#leRay)"
                  strokeWidth="3"
                  strokeDasharray="7 7"
                  className="le-dash-anim"
                />
                <line
                  x1="315"
                  y1="68"
                  x2="132"
                  y2="232"
                  stroke="#52b788"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="le-dash-anim"
                />

                {/* 3D Tilted Solar Panel */}
                <polygon
                  points="100,165 232,102 326,152 194,215"
                  fill="url(#lePanel)"
                  stroke="#95d5b2"
                  strokeWidth="2"
                />
                <polygon
                  points="100,165 194,215 194,228 100,178"
                  fill="#0f291e"
                />
                <polygon
                  points="194,215 326,152 326,165 194,228"
                  fill="#163a2b"
                />

                {/* Panel Cell Grid Lines */}
                <line
                  x1="144"
                  y1="144"
                  x2="238"
                  y2="194"
                  stroke="#d8f3dc"
                  strokeWidth="1.2"
                  strokeOpacity="0.6"
                />
                <line
                  x1="188"
                  y1="123"
                  x2="282"
                  y2="173"
                  stroke="#d8f3dc"
                  strokeWidth="1.2"
                  strokeOpacity="0.6"
                />
                <line
                  x1="140"
                  y1="186"
                  x2="274"
                  y2="126"
                  stroke="#d8f3dc"
                  strokeWidth="1.2"
                  strokeOpacity="0.6"
                />

                {/* 3D Battery Block */}
                <polygon
                  points="48,228 92,206 136,228 92,250"
                  fill="#e6a23c"
                />
                <polygon
                  points="48,228 92,250 92,286 48,264"
                  fill="#b5761c"
                />
                <polygon
                  points="92,250 136,228 136,264 92,286"
                  fill="#945f12"
                />
              </svg>

              {/* Floating Animated Badges */}
              <div className="le-float-chip le-float-chip--top">
                <span className="le-dot le-dot--gold" />
                <div>
                  <strong>On-Grid · Off-Grid · Hybrid</strong>
                  <small>Complete Rooftop Systems</small>
                </div>
              </div>

              <div className="le-float-chip le-float-chip--bottom">
                <span className="le-dot le-dot--green" />
                <div>
                  <strong>Residential & Commercial</strong>
                  <small>Shivamogga · 577201</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="le-accent-bar" aria-hidden="true">
          <span className="le-bar-gold" />
          <span className="le-bar-green" />
        </div>
      </section>

      {/* Core Solar Systems */}
      <section id="systems" className="le-section">
        <div className="le-wrap">
          <div className="le-head">
            <span className="le-kicker">OUR SOLAR SYSTEMS</span>
            <h2>On-Grid, Off-Grid & Hybrid Solutions</h2>
            <p>
              Tailored rooftop systems engineered to match how your home or
              business uses electricity every day.
            </p>
          </div>

          <div className="le-grid-3">
            {CORE_SYSTEMS.map((svc) => (
              <article key={svc.title} className="le-sys-card">
                <div className="le-sys-card__top">
                  <span className="le-code">{svc.code}</span>
                  <span
                    className="le-badge"
                    style={{ borderColor: svc.accent, color: svc.accent }}
                  >
                    {svc.badge}
                  </span>
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
                <button
                  type="button"
                  className="le-text-btn"
                  onClick={() => openQuote(svc.title)}
                >
                  Get {svc.title} Quote →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Installations Showcase */}
      <section id="installations" className="le-section le-section--alt">
        <div className="le-wrap">
          <div className="le-head">
            <span className="le-kicker">SOLAR INSTALLATIONS</span>
            <h2>Residential, Commercial & Backup Power</h2>
            <p>
              Durable solar solutions built for homes, offices, shops, and
              commercial buildings across Shivamogga.
            </p>
          </div>

          <div className="le-grid-3">
            {PHOTO_SOLUTIONS.map((item) => (
              <article key={item.id} className="le-media-card">
                <div className="le-media-card__img-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="le-media-card__tag">{item.tag}</span>
                </div>
                <div className="le-media-card__body">
                  <h3>{item.title}</h3>
                  <strong>{item.subtitle}</strong>
                  <p>{item.desc}</p>
                  <button
                    type="button"
                    className="le-btn le-btn--brown le-btn--full"
                    onClick={() => openQuote(item.title)}
                  >
                    Inquire About {item.title}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits Strip */}
      <section className="le-section">
        <div className="le-wrap">
          <div className="le-head">
            <span className="le-kicker">WHY LAKSHMI ENTERPRISES</span>
            <h2>Practical Value & Dependable Performance</h2>
          </div>

          <div className="le-grid-4">
            {BENEFITS.map((b) => (
              <div key={b.title} className="le-benefit-card">
                <span className="le-benefit-badge">{b.metric}</span>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="process" className="le-section le-section--alt">
        <div className="le-wrap">
          <div className="le-head">
            <span className="le-kicker">HOW IT WORKS</span>
            <h2>Simple 4-Step Execution</h2>
          </div>

          <div className="le-grid-4">
            {STEPS.map((s) => (
              <div key={s.step} className="le-step-card">
                <span className="le-step-num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Solar Estimator */}
      <section id="estimator" className="le-section">
        <div className="le-wrap">
          <div className="le-estimator">
            <div className="le-estimator__left">
              <span className="le-kicker">INSTANT ESTIMATOR</span>
              <h2>Estimate Your Rooftop Solar Size</h2>
              <p>
                Slide your average monthly electricity bill to see the suggested
                system capacity and yearly savings.
              </p>

              <div className="le-toggle">
                <button
                  type="button"
                  className={segment === "residential" ? "is-active" : ""}
                  onClick={() => setSegment("residential")}
                >
                  Residential
                </button>
                <button
                  type="button"
                  className={segment === "commercial" ? "is-active" : ""}
                  onClick={() => setSegment("commercial")}
                >
                  Commercial
                </button>
              </div>

              <div className="le-slider-row">
                <span>Monthly Electricity Bill</span>
                <strong>₹{monthlyBill.toLocaleString("en-IN")}</strong>
              </div>
              <input
                type="range"
                min="1500"
                max="50000"
                step="500"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="le-slider"
              />
              <div className="le-slider-bounds">
                <span>₹1,500</span>
                <span>₹50,000+</span>
              </div>
            </div>

            <div className="le-estimator__right">
              <div className="le-kpi">
                <span>Suggested Capacity</span>
                <strong>{estimatedKw} kW</strong>
                <small>
                  Approx. {roofSqFt.toLocaleString("en-IN")} sq.ft roof
                </small>
              </div>
              <div className="le-kpi">
                <span>Est. Annual Savings</span>
                <strong>₹{annualSavings.toLocaleString("en-IN")}</strong>
                <small>Based on ~88% bill offset</small>
              </div>
              <button
                type="button"
                className="le-btn le-btn--gold le-btn--full"
                onClick={() => openQuote()}
              >
                Book Free Survey for {estimatedKw} kW →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Office Section */}
      <section id="contact" className="le-section le-section--alt">
        <div className="le-wrap">
          <div className="le-contact-card">
            <div>
              <span className="le-kicker">COMPANY PROFILE & OFFICE</span>
              <h2>Lakshmi Enterprises</h2>
              <p className="le-contact-sub">
                Authorized Distributor of Sumukha Enterprise
              </p>
              <div className="le-contact-info">
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
                </div>
                <div>
                  <strong>Address</strong>
                  <p>{ADDRESS}</p>
                </div>
              </div>
            </div>

            <div className="le-contact-cta">
              <h3>Ready to switch to solar?</h3>
              <p>
                Request a zero-obligation consultation and customized rooftop
                solar proposal.
              </p>
              <button
                type="button"
                className="le-btn le-btn--brown le-btn--full"
                onClick={() => openQuote()}
              >
                Get Your Free Solar Quote →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="le-section">
        <div className="le-wrap le-faq-wrap">
          <div className="le-head">
            <span className="le-kicker">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="le-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="le-faq-item">
                  <button
                    type="button"
                    className="le-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <strong>{isOpen ? "−" : "+"}</strong>
                  </button>
                  {isOpen && <p className="le-faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="le-section">
        <div className="le-wrap">
          <div className="le-cta-banner">
            <div>
              <span className="le-cta-tag">CLEAN ENERGY · SHIVAMOGGA</span>
              <h2>Turn Your Rooftop Into a 25-Year Power Plant</h2>
              <p>
                Get a transparent On-Grid, Off-Grid, or Hybrid solar proposal
                from Lakshmi Enterprises today.
              </p>
            </div>
            <button
              type="button"
              className="le-btn le-btn--gold le-btn--lg"
              onClick={() => openQuote()}
            >
              Get Free Quote →
            </button>
          </div>
        </div>
      </section>

      {/* Footer (No Logo) */}
      <footer className="le-footer">
        <div className="le-wrap le-footer__inner">
          <div>
            <strong>LAKSHMI ENTERPRISES</strong>
            <p>Authorized Distributor of Sumukha Enterprise · Shivamogga</p>
          </div>
          <div className="le-footer__right">
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
            {onOpenPrivacy && (
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPrivacy();
                }}
              >
                Privacy Policy
              </a>
            )}
            <small>
              © {new Date().getFullYear()} Lakshmi Enterprises. All rights
              reserved.
            </small>
          </div>
        </div>
      </footer>

      {/* Quote Modal */}
      {modalOpen && (
        <div
          className="le-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget && !submitting) setModalOpen(false);
          }}
        >
          <div className="le-modal">
            <div className="le-modal__head">
              <div>
                <span className="le-kicker">LAKSHMI ENTERPRISES</span>
                <h3>Request Solar Quote</h3>
              </div>
              <button
                type="button"
                className="le-modal__close"
                disabled={submitting}
                onClick={() => setModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="le-form">
              <label>
                Full Name *
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </label>

              <label>
                Mobile Number *
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </label>

              <label>
                Service Needed
                <select
                  value={formData.solutionType}
                  onChange={(e) =>
                    setFormData({ ...formData, solutionType: e.target.value })
                  }
                >
                  <option value="On-Grid Solar Systems">
                    On-Grid Solar Systems
                  </option>
                  <option value="Off-Grid Solar Systems">
                    Off-Grid Solar Systems
                  </option>
                  <option value="Hybrid Solar System">
                    Hybrid Solar System
                  </option>
                  <option value="Residential & Commercial Solar Installation">
                    Residential & Commercial Solar Installation
                  </option>
                </select>
              </label>

              <label>
                City / Area
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                />
              </label>

              {status.message && (
                <div
                  className={`le-alert ${
                    status.type === "success" ? "is-ok" : "is-err"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="le-btn le-btn--brown le-btn--full"
              >
                {submitting ? "Sending..." : "Submit Solar Inquiry →"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
