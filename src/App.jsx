import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Asterisk, MoveUpRight } from 'lucide-react';
import ProjectCard from './components/ProjectCard';
import { projects } from './data/projects';

const EMAIL = 'YOUR_EMAIL@example.com'; // Replace with your real email before publishing.

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Project enquiry — ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nBusiness: ${data.get('business')}\nEmail: ${data.get('email')}\nProject: ${data.get('type')}\nBudget: ${data.get('budget')}\n\n${data.get('message')}`);
    if (EMAIL.startsWith('YOUR_')) { setSent(true); return; }
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return <>
    <header className="site-header">
      <a href="#top" className="wordmark" onClick={closeMenu}>BAEYOND<span>®</span></a>
      <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
        <a href="#work" onClick={closeMenu}>WORK <sup>03</sup></a>
        <a href="#services" onClick={closeMenu}>SERVICES</a>
        <a href="#about" onClick={closeMenu}>ABOUT</a>
        <a href="#contact" onClick={closeMenu}>CONTACT <ArrowUpRight size={13}/></a>
      </nav>
      <a className="header-availability" href="#contact"><span/> AVAILABLE FOR SELECT PROJECTS</a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-kicker"><span>INDEPENDENT DIGITAL STUDIO</span><span>BASED IN INDIA · WORKING EVERYWHERE</span></div>
        <div className="hero-main"><h1>Beyond<br/><span>the ordinary</span><i>®</i></h1><div className="hero-aside"><span className="asterisk"><Asterisk size={42}/></span><p>Thoughtful websites.<br/>Meaningful digital experiences.<br/>Technology with purpose.</p><a href="#work" className="text-link">EXPLORE SELECTED WORK <ArrowDown size={14}/></a></div></div>
        <div className="hero-bottom"><p>I DESIGN & BUILD DIGITAL EXPERIENCES<br/>FOR BUSINESSES READY TO MOVE FORWARD.</p><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span></div>
        <div className="hero-line"/>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-label"><span>01 / THE STUDIO</span><span>A LITTLE INTRODUCTION</span></div>
        <div className="intro-content"><p className="eyebrow">DESIGN-MINDED. TECH-DRIVEN.</p><h2>Good digital work<br/>should <em>feel simple.</em></h2><div className="intro-bottom"><p>BAEYOND is an independent digital studio focused on creating modern websites and useful digital experiences. I bring design thinking, frontend development and AI-assisted workflows together to help businesses show up better online.</p><a href="#contact" className="round-link" aria-label="Start a project"><ArrowUpRight/></a></div></div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-label"><span>02 / SELECTED WORK</span><span>CONCEPTS & DIGITAL BUILDS</span></div>
        <div className="section-heading"><h2>Selected<br/><em>work.</em></h2><p>A few explorations in building useful, distinctive digital experiences. Each project is an opportunity to make the complex feel clear.</p></div>
        <div className="project-grid">{projects.map(project => <ProjectCard key={project.number} project={project}/>)}</div>
        <p className="work-note">* Selected independent concepts and self-initiated projects. Not presented as commissioned client work.</p>
      </section>

      <section className="services-section" id="services"><div className="section-wrap"><div className="section-label"><span>03 / WHAT I DO</span><span>FROM FIRST IDEA TO LIVE WEBSITE</span></div><div className="services-intro"><h2>Small details.<br/><em>Big picture.</em></h2><p>Whether you need a first website or a more thoughtful digital presence, the focus stays the same: make it clear, make it useful, make it work.</p></div>
        <div className="service-list">
          <article className="service-row"><span>01</span><div><h3>Website design & development</h3><p>Responsive, modern websites that communicate your business clearly and make it easy for people to take action.</p></div><span className="service-type">WEB / FRONTEND</span><ArrowUpRight/></article>
          <article className="service-row"><span>02</span><div><h3>E-commerce experiences</h3><p>Thoughtful digital storefronts, product catalogues and shopping journeys designed around your customers.</p></div><span className="service-type">COMMERCE</span><ArrowUpRight/></article>
          <article className="service-row"><span>03</span><div><h3>AI-powered web solutions</h3><p>Practical AI features and smart workflows that improve the experience without adding complexity.</p></div><span className="service-type">AI / INTEGRATION</span><ArrowUpRight/></article>
          <article className="service-row"><span>04</span><div><h3>Ongoing website care</h3><p>Content updates, small improvements and maintenance to keep your website current after launch.</p></div><span className="service-type">SUPPORT</span><ArrowUpRight/></article>
        </div>
      </div></section>

      <section className="approach section-wrap"><div className="section-label"><span>04 / THE APPROACH</span><span>STRAIGHTFORWARD BY DESIGN</span></div><div className="approach-grid"><h2>Clear thinking.<br/><em>Careful making.</em></h2><div className="steps"><div><span>01 / UNDERSTAND</span><p>Start with your business, your audience and what the website needs to achieve.</p></div><div><span>02 / SHAPE</span><p>Define the structure and visual direction before moving into development.</p></div><div><span>03 / BUILD</span><p>Develop, test and refine a responsive experience across devices.</p></div><div><span>04 / LAUNCH</span><p>Go live with a clear handover and support options agreed in advance.</p></div></div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap"><div className="section-label"><span>05 / MAKE SOMETHING GOOD</span><span>HAVE A PROJECT IN MIND?</span></div><div className="contact-head"><p className="eyebrow">LET'S START A CONVERSATION</p><h2>Have a good<br/>one in <em>mind?</em></h2><p className="contact-sub">Tell me a little about what you're building. I'll get back to you to discuss the next step.</p></div>
        <form className="contact-form" onSubmit={handleSubmit}><div className="form-grid"><label>Your name<input name="name" placeholder="Name" required/></label><label>Business / brand<input name="business" placeholder="Business name"/></label><label>Email address<input name="email" type="email" placeholder="you@example.com" required/></label><label>Project type<select name="type" defaultValue=""><option value="" disabled>Select a service</option><option>Business website</option><option>E-commerce</option><option>AI integration</option><option>Website maintenance</option><option>Something else</option></select></label><label>Approx. budget<select name="budget" defaultValue=""><option value="" disabled>Select a range</option><option>Under ₹5,000</option><option>₹5,000 – ₹10,000</option><option>₹10,000 – ₹20,000</option><option>₹20,000+</option><option>Not sure yet</option></select></label><label className="full-field">A little about your project<textarea name="message" rows="4" placeholder="What do you have in mind?" required/></label></div><button className="submit-button" type="submit">SEND PROJECT ENQUIRY <ArrowUpRight size={17}/></button>{sent && <p className="form-note">Contact email is not configured yet. Add your email in src/App.jsx before publishing.</p>}</form>
      </div></section>
    </main>

    <footer className="site-footer section-wrap"><div className="footer-top"><a href="#top" className="footer-logo">BAEYOND<span>®</span></a><p>BUILT BEYOND ORDINARY.</p><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© 2026 BAEYOND. INDEPENDENT DIGITAL STUDIO.</span><span>DESIGN / DEVELOPMENT / AI</span><span>MADE WITH INTENTION.</span></div></footer>
  </>;
}
export default App;
