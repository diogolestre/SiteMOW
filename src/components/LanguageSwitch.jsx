import React, { useState } from 'react';

const copy = {
  pt: {
    nav: ['Empresa', 'Serviços', 'Indústrias', 'Projetos', 'Contactos'],
    eyebrow: 'ENGENHARIA · MANUTENÇÃO · CONFIANÇA',
    title: <>A manter a indústria<br /><em>em movimento.</em></>,
    intro: 'Soluções de manutenção industrial para operações que não podem parar.',
    cta: 'Conheça as nossas soluções',
    aboutTag: 'A MOW',
    aboutTitle: 'Fiabilidade técnica.\\nContinuidade operacional.',
    aboutText: 'Apoiamos ambientes industriais exigentes com serviços de manutenção preventiva, corretiva e preditiva, bem como manutenção e reparação de máquinas e equipamentos.',
    servicesTag: 'O QUE FAZEMOS',
    servicesTitle: 'Manutenção pensada para manter o ritmo.',
    services: [
      ['01', 'Manutenção preventiva', 'Prevenir falhas, reduzir paragens e prolongar a vida útil dos equipamentos.'],
      ['02', 'Manutenção corretiva', 'Intervenção técnica para diagnosticar e resolver avarias com eficácia.'],
      ['03', 'Manutenção preditiva', 'Acompanhar o estado dos equipamentos e antecipar necessidades de intervenção.'],
      ['04', 'Máquinas e equipamentos', 'Manutenção e reparação de equipamentos e sistemas industriais.']
    ],
    industriesTag: 'SETORES',
    industriesTitle: 'Conhecemos a exigência de cada ambiente.',
    industries: ['Indústria alimentar', 'Indústria farmacêutica'],
    projectsTag: 'PROJETOS',
    projectsTitle: 'Experiência aplicada no terreno.',
    projectName: 'Sistema de seleção para dois transportadores',
    projectText: 'Solução industrial · Integração e manutenção',
    contactTag: 'VAMOS FALAR',
    contactTitle: 'A sua operação merece estar sempre em movimento.',
    contactText: 'Fale connosco sobre as necessidades de manutenção da sua instalação.',
    contactBtn: 'Entrar em contacto',
    footer: 'Maintenance Operations World. Todos os direitos reservados.'
  },
  en: {
    nav: ['Company', 'Services', 'Industries', 'Projects', 'Contact'],
    eyebrow: 'ENGINEERING · MAINTENANCE · RELIABILITY',
    title: <>Keeping industry<br /><em>in motion.</em></>,
    intro: 'Industrial maintenance solutions for operations that cannot afford to stop.',
    cta: 'Explore our solutions',
    aboutTag: 'ABOUT MOW',
    aboutTitle: 'Technical reliability.\\nOperational continuity.',
    aboutText: 'We support demanding industrial environments with preventive, corrective and predictive maintenance, as well as industrial machinery and equipment repair.',
    servicesTag: 'WHAT WE DO',
    servicesTitle: 'Maintenance built to keep you moving.',
    services: [
      ['01', 'Preventive maintenance', 'Prevent failures, reduce downtime and extend equipment life.'],
      ['02', 'Corrective maintenance', 'Technical intervention to diagnose and resolve faults effectively.'],
      ['03', 'Predictive maintenance', 'Monitor equipment condition and anticipate maintenance needs.'],
      ['04', 'Machinery & equipment', 'Maintenance and repair of industrial equipment and systems.']
    ],
    industriesTag: 'INDUSTRIES',
    industriesTitle: 'We understand demanding environments.',
    industries: ['Food industry', 'Pharmaceutical industry'],
    projectsTag: 'PROJECTS',
    projectsTitle: 'Experience put to work.',
    projectName: 'Two-conveyor switching system',
    projectText: 'Industrial solution · Integration and maintenance',
    contactTag: 'LET’S TALK',
    contactTitle: 'Your operation deserves to keep moving.',
    contactText: 'Talk to us about the maintenance needs of your facility.',
    contactBtn: 'Get in touch',
    footer: 'Maintenance Operations World. All rights reserved.'
  }
};

export default function LanguageSwitch() {
  const [lang, setLang] = useState('pt');
  const t = copy[lang];
  const navIds = ['about', 'services', 'industries', 'projects', 'contact'];
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#top" aria-label="MOW home"><span className="brand-mark">M<span>O</span>W</span><small>MAINTENANCE OPERATIONS WORLD</small></a>
      <nav>{t.nav.map((label, i) => <a href={`#${navIds[i]}`} key={label}>{label}</a>)}</nav>
      <div className="header-actions">
        <button className={`lang ${lang === 'pt' ? 'active' : ''}`} onClick={() => setLang('pt')}>PT</button>
        <span className="lang-divider">/</span>
        <button className={`lang ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
        <a className="header-cta" href="#contact">↗</a>
      </div>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-grid"></div>
        <div className="hero-content">
          <div className="eyebrow"><span></span>{t.eyebrow}</div>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
          <a className="button-primary" href="#services">{t.cta}<b>↗</b></a>
          <div className="hero-foot"><span>01 — 05</span><span>INDUSTRIAL MAINTENANCE</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image"></div>
          <div className="image-caption"><span className="caption-dot"></span> ENGINEERED FOR PERFORMANCE</div>
          <div className="vertical-label">MOW / INDUSTRIAL SOLUTIONS</div>
        </div>
        <div className="hero-index">MOW<span>.</span></div>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-kicker">{t.aboutTag} <span> / 01</span></div>
        <div className="about-layout">
          <h2>{t.aboutTitle.split('\\n').map((line, i) => <React.Fragment key={i}>{line}{i === 0 && <br />}</React.Fragment>)}</h2>
          <div className="about-copy"><div className="blue-rule"></div><p>{t.aboutText}</p><a className="text-link" href="#contact">MOW — BUILT AROUND YOUR OPERATION <span>↗</span></a></div>
        </div>
        <div className="stats-row"><div><strong>360°</strong><span>INDUSTRIAL CARE</span></div><div><strong>24/7</strong><span>OPERATIONAL MINDSET</span></div><div><strong>01</strong><span>COMMITMENT: RELIABILITY</span></div></div>
      </section>

      <section className="services section-wrap" id="services">
        <div className="section-kicker">{t.servicesTag} <span> / 02</span></div>
        <div className="section-heading"><h2>{t.servicesTitle}</h2><span className="heading-cross">✳</span></div>
        <div className="service-grid">{t.services.map(([num, title, desc]) => <article className="service-card" key={num}><span className="service-number">{num}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="card-arrow">↗</span></article>)}</div>
      </section>

      <section className="industries" id="industries">
        <div className="industry-photo"></div><div className="industry-panel">
          <div className="section-kicker">{t.industriesTag} <span> / 03</span></div>
          <h2>{t.industriesTitle}</h2>
          {t.industries.map((item, i) => <div className="industry-item" key={item}><span>0{i + 1}</span><strong>{item}</strong><b>↗</b></div>)}
          <p className="industry-note">HIGH STANDARDS. PRECISE EXECUTION.</p>
        </div>
      </section>

      <section className="projects section-wrap" id="projects">
        <div className="section-kicker">{t.projectsTag} <span> / 04</span></div>
        <div className="section-heading"><h2>{t.projectsTitle}</h2><span className="project-count">SELECTED WORK / 001</span></div>
        <div className="project-feature">
          <div className="project-image"><div className="project-image-overlay">MOW <span>PROJECT 001</span></div></div>
          <div className="project-info"><span className="project-label">INDUSTRIAL SYSTEMS</span><h3>{t.projectName}</h3><p>{t.projectText}</p><a href="#contact" className="round-link">↗</a></div>
        </div>
        <p className="placeholder-note">Imagem de projeto ilustrativa — substituir pela fotografia original MOW na versão final.</p>
      </section>

      <section className="contact" id="contact">
        <div className="contact-inner"><div className="section-kicker">{t.contactTag} <span> / 05</span></div><h2>{t.contactTitle}</h2><p>{t.contactText}</p><a href="mailto:hello@moworld.pt" className="button-primary">{t.contactBtn}<b>↗</b></a><span className="contact-orbit"></span></div>
      </section>
    </main>
    <footer><a className="brand footer-brand" href="#top"><span className="brand-mark">M<span>O</span>W</span><small>MAINTENANCE OPERATIONS WORLD</small></a><span>© {new Date().getFullYear()} {t.footer}</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>;
}