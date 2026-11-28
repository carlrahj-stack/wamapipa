"use client";

import { useState } from "react";

const services = [
  { number: "01", title: "Residential Collection", text: "Dependable scheduled waste collection that keeps homes, estates and neighbourhoods clean.", icon: "⌂" },
  { number: "02", title: "Commercial Waste", text: "Practical waste management for offices, shops, restaurants and growing businesses.", icon: "▦" },
  { number: "03", title: "Bulk Waste Removal", text: "A convenient solution for larger loads, clear-outs and one-time collection needs.", icon: "▤" },
  { number: "04", title: "Special Collections", text: "Tell us what needs collecting and our team will help arrange the right service.", icon: "✳" },
];

const steps = [
  ["01", "Explore services", "Choose the collection service that suits your needs."],
  ["02", "Send a request", "Share your location, waste type and preferred date."],
  ["03", "Get confirmation", "Our team contacts you to confirm the arrangements."],
  ["04", "Collection day", "We coordinate your collection and help keep your space clean."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "Residential Collection", location: "", date: "", details: "" });
  const whatsapp = "254700000000"; // Replace with Wamapipa's confirmed WhatsApp number.
  const update = (key: keyof typeof form, value: string) => setForm((old) => ({ ...old, [key]: value }));
  const sendRequest = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = [
      "Hello Wamapipa, I would like to request a waste collection.",
      "Name: " + form.name,
      "Phone: " + form.phone,
      "Service: " + form.service,
      "Location: " + form.location,
      "Preferred date: " + (form.date || "To be agreed"),
      "Details: " + (form.details || "Not provided"),
    ].join("\n");
    window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <main>
      <div className="topline"><div className="container topline-inner"><span>Cleaner environments. Better futures.</span><span className="topline-right">Reliable waste solutions for homes & businesses</span></div></div>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="Wamapipa home"><span className="brand-mark">↻</span><span className="brand-copy"><strong>WAMAPIPA</strong><small>WASTE MANAGEMENT</small></span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "✕" : "☰"}</button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}><a href="#home" onClick={() => setMenuOpen(false)}>Home</a><a href="#about" onClick={() => setMenuOpen(false)}>About us</a><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#process" onClick={() => setMenuOpen(false)}>How it works</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a><a className="nav-cta" href="#request" onClick={() => setMenuOpen(false)}>Request collection <span>↗</span></a></nav>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" aria-hidden="true"></div><div className="hero-shade"></div>
        <div className="container hero-content"><div className="eyebrow light"><span></span> RESPONSIBLE WASTE SOLUTIONS</div><h1>A cleaner city<br/>starts with <em>us.</em></h1><p>Reliable waste collection and management for homes, businesses and communities. Together, let&apos;s build a cleaner, greener tomorrow.</p><div className="hero-actions"><a className="button button-lime" href="#request">Book a collection <span>↗</span></a><a className="text-link light-link" href="#services">Explore our services <span>→</span></a></div><div className="hero-note"><span className="note-icon">✳</span><span>REDUCE <b>·</b> REUSE <b>·</b> RECYCLE</span></div></div>
        <div className="hero-bottom"><div className="container hero-bottom-inner"><span>WASTE LESS. LIVE BETTER.</span><span className="hero-bottom-line"></span><span>YOUR PARTNER IN A CLEANER ENVIRONMENT</span></div></div>
      </section>

      <section className="intro section-pad" id="about"><div className="container intro-grid"><div><div className="eyebrow"><span></span> WHO WE ARE</div><h2>Waste managed<br/>with <em>purpose.</em></h2></div><div className="intro-copy"><p className="lead">Wamapipa Waste Management is committed to making professional waste collection more accessible, reliable and responsible.</p><p>Working with an established garbage collection operator, we aim to deliver dependable services that make it easier for households and businesses to manage waste responsibly.</p><a className="text-link" href="#contact">Get to know us <span>→</span></a></div></div></section>

      <section className="services section-pad" id="services"><div className="container"><div className="section-heading"><div><div className="eyebrow"><span></span> WHAT WE DO</div><h2>Solutions for every<br/><em>kind of waste.</em></h2></div><p>From everyday household waste to larger commercial collections, we make waste management straightforward.</p></div><div className="service-grid">{services.map((s) => <article className="service-card" key={s.number}><div className="service-top"><span className="service-icon">{s.icon}</span><span className="service-number">{s.number}</span></div><h3>{s.title}</h3><p>{s.text}</p><a href="#request" aria-label={"Request " + s.title}>Request service <span>↗</span></a></article>)}</div></div></section>

      <section className="values"><div className="container values-grid"><div><div className="eyebrow light"><span></span> OUR COMMITMENT</div><h2>Small actions.<br/><em>Lasting impact.</em></h2><p>Cleaner surroundings are built through consistent action. We want to help make responsible waste management part of everyday life.</p></div><div className="value-list"><div><b>01</b><span><strong>Reliability</strong><small>Clear communication and dependable collection coordination.</small></span></div><div><b>02</b><span><strong>Responsibility</strong><small>Encouraging better waste handling and cleaner communities.</small></span></div><div><b>03</b><span><strong>Convenience</strong><small>A simple way to request the waste collection you need.</small></span></div></div></div></section>

      <section className="process section-pad" id="process"><div className="container"><div className="eyebrow"><span></span> SIMPLE FROM START TO FINISH</div><div className="section-heading process-heading"><h2>Collection, made <em>easy.</em></h2><p>A straightforward journey from your first enquiry to a confirmed collection.</p></div><div className="steps-grid">{steps.map((s) => <div className="step" key={s[0]}><span className="step-number">{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div></div></section>

      <section className="request-section section-pad" id="request"><div className="container request-grid"><div className="request-copy"><div className="eyebrow light"><span></span> LET&apos;S GET IT SORTED</div><h2>Need a collection?<br/><em>We&apos;re here to help.</em></h2><p>Send us your details and collection requirements. Our team will follow up to discuss availability and confirm the next steps.</p><div className="request-points"><span>✓ Easy request process</span><span>✓ Residential & commercial</span><span>✓ Confirmation from our team</span></div></div><form className="request-form" onSubmit={sendRequest}><div className="form-heading"><span>01 / COLLECTION ENQUIRY</span><h3>Request a collection</h3></div>{submitted && <div className="success-message">Your request has been prepared in WhatsApp. Please send the message to complete your enquiry.</div>}<div className="form-row"><label>Your name<input required value={form.name} onChange={e => update("name", e.target.value)} placeholder="Full name"/></label><label>Phone number<input required type="tel" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="+254 7XX XXX XXX"/></label></div><label>Service required<select value={form.service} onChange={e => update("service", e.target.value)}><option>Residential Collection</option><option>Commercial Waste</option><option>Bulk Waste Removal</option><option>Special Collection</option></select></label><div className="form-row"><label>Collection location<input required value={form.location} onChange={e => update("location", e.target.value)} placeholder="Estate, area or town"/></label><label>Preferred date<input type="date" value={form.date} onChange={e => update("date", e.target.value)}/></label></div><label>Anything else we should know?<textarea rows={3} value={form.details} onChange={e => update("details", e.target.value)} placeholder="Tell us about your collection needs..."/></label><button className="button button-lime submit-button" type="submit">Continue with WhatsApp <span>↗</span></button><small className="form-footnote">Submitting opens WhatsApp with your enquiry details for you to send.</small></form></div></section>

      <section className="contact section-pad" id="contact"><div className="container contact-grid"><div><div className="eyebrow"><span></span> START A CONVERSATION</div><h2>Let&apos;s make<br/>cleaner <em>happen.</em></h2></div><div className="contact-info"><p>Have a question or need help choosing a service? Get in touch with our team.</p><a href={"https://wa.me/" + whatsapp} target="_blank" rel="noreferrer"><span>WHATSAPP</span><strong>Chat with our team ↗</strong></a><a href="mailto:info@wamapipa.co.ke"><span>EMAIL</span><strong>info@wamapipa.co.ke ↗</strong></a><div><span>LOCATION</span><strong>Kenya</strong></div></div></div></section>

      <footer className="footer"><div className="container footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">↻</span><span className="brand-copy"><strong>WAMAPIPA</strong><small>WASTE MANAGEMENT</small></span></a><p>Cleaner environments.<br/>Better futures.</p><a className="back-top" href="#home">BACK TO TOP ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Wamapipa Waste Management</span><span>REDUCE · REUSE · RECYCLE</span></div></footer>
    </main>
  );
}