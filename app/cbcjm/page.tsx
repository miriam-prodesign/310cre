"use client";

import { useState } from "react";
import "./cbcjm.css";

type Page = "home" | "about" | "contact";

const team = [
  ["James Kong", "Managing Principal", "/cbcjm/james-kong.jpg"],
  ["Kevin Kim", "Senior Vice President", "/cbcjm/kevin-kim.jpg"],
  ["Abu Majumder", "Executive Vice President", "/cbcjm/abu-majumder.jpg"],
  ["Michael Song", "Vice President", "/cbcjm/michael-song.jpg"],
  ["Jennifer Kim", "Accounting Manager", "/cbcjm/jennifer-kim.jpg"],
  ["Terry Russell", "Vice President", "/cbcjm/terry-russell.jpg"],
] as const;

const services = [
  { number: "01", title: "Development", line: "Create what comes next.", items: ["Planning + Entitlements", "Repositioning", "Tenant Improvements", "Capital Projects"] },
  { number: "02", title: "Property Management", line: "Protect the value between transactions.", items: ["Property Operations", "Tenant Relations", "Vendor Coordination", "Financial Oversight"] },
  { number: "03", title: "Brokerage", line: "Know the market before you move.", items: ["Leasing", "Acquisitions", "Dispositions", "Investment Sales"] },
];

export default function CBCJMPage() {
  const [page, setPage] = useState<Page>("home");

  return <main className="cbcjm-shell">
    <header className="cbcjm-nav">
      <button className="brand-button" onClick={() => setPage("home")}><img src="/cbcjm/cbcjm-logo.jpg" alt="Coldwell Banker Commercial JM Properties" /></button>
      <nav>{(["home", "about", "contact"] as Page[]).map(item => <button key={item} className={page === item ? "active" : ""} onClick={() => setPage(item)}>{item}</button>)}</nav>
    </header>

    {page === "home" && <>
      <section className="hero">
        <img src="/cbcjm/sbbc-hero.jpg" alt="South Bay Business Center" />
        <div className="hero-copy">
          <p className="caption">1 / South Bay Commercial Real Estate</p>
          <h1>The deal is only the beginning.</h1>
          <p className="garamond italic">Beyond the transaction.</p>
        </div>
      </section>

      <section className="services" id="services">
        <p className="caption">2 / Our Services</p>
        <div className="services-intro"><h2>One property.<br/>Three disciplines.</h2><p className="garamond">Development, property management and brokerage support the asset from planning through operations and transaction.</p></div>
        <div className="service-grid">{services.map((service, i) => <article key={service.title}>
          <div className="service-image"><img src={["/cbcjm/development.jpg", "/cbcjm/property-management.jpg", "/cbcjm/brokerage.jpg"][i]} alt="" /></div>
          <h3>{service.number} / {service.title}</h3><p className="garamond service-line">{service.line}</p>
          <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
        </article>)}</div>
      </section>

      <section className="southbay">
        <div className="southbay-image"><img src="/cbcjm/sbbc-hero.jpg" alt="South Bay commercial property" /></div>
        <div className="southbay-copy"><p className="caption">3 / South Bay Since 1997</p><h2>Local market.<br/>Long-term view.</h2><p className="garamond">Development, property management and brokerage backed by decades of hands-on South Bay commercial real estate experience.</p><p className="cities garamond">Torrance · Carson · Gardena · Hawthorne · Lawndale · Lomita · El Segundo · Inglewood · Manhattan Beach · Hermosa Beach · Redondo Beach · Palos Verdes · Harbor City · San Pedro · Wilmington</p><button className="text-link" onClick={() => setPage("contact")}>Start a conversation →</button></div>
      </section>
    </>}

    {page === "about" && <>
      <section className="page-hero"><p className="caption">About CBCJM</p><h1>Local knowledge.<br/>Long-term view.</h1><p className="garamond">A South Bay commercial real estate firm connecting development, property management and brokerage.</p></section>
      <section className="split-page"><div className="split-copy"><h2>Built around<br/>the property.</h2><p className="garamond">Coldwell Banker Commercial · JM Properties has served South Bay commercial real estate since 1997. Our work spans development, day-to-day property operations, leasing and transactions—giving clients a practical perspective on both the market and the asset.</p></div><div className="team-grid">{team.map(([name,title,img]) => <article className="person" key={name}><img src={img} alt={name}/><div><h3>{name}</h3><p className="garamond">{title}</p></div></article>)}</div></section>
    </>}

    {page === "contact" && <>
      <section className="page-hero"><p className="caption">Contact</p><h1>Start a conversation.</h1><p className="garamond">Tell us about the property, opportunity or challenge you’re working through.</p></section>
      <section className="split-page contact-layout"><div className="split-copy"><h2>How can<br/>we help?</h2><p className="garamond">Choose the path that best fits what you need. We’ll route your inquiry to the right part of the team.</p></div><form><label>Name</label><input/><label>Email</label><input type="email"/><label>I’m interested in</label><select><option>Development</option><option>Property Management</option><option>Brokerage</option><option>General Inquiry</option></select><label>Message</label><textarea/><button type="button">Send Inquiry</button></form></section>
    </>}

    <footer><span>Coldwell Banker Commercial · JM Properties</span><span>South Bay, California</span></footer>
  </main>;
}
