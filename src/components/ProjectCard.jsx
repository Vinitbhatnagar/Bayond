import { ArrowUpRight } from 'lucide-react';

function ProjectVisual({ theme }) {
  if (theme === 'cutout') return <div className="visual visual-cutout"><div className="cutout-top"><span>CUTOUT®</span><span>CURATED / 001</span></div><div className="cutout-title">GOOD<br/>FINDS<br/><i>ONLY.</i></div><div className="cutout-bottom"><span>PRE-LOVED. RE-IMAGINED.</span><span>EXPLORE ↗</span></div><div className="cutout-stamp">OBJECTS<br/>WITH<br/>HISTORY</div></div>;
  if (theme === 'yatra') return <div className="visual visual-yatra"><div className="yatra-nav">YATRA <span>JOURNEYS, REIMAGINED.</span></div><div className="yatra-copy"><small>FIND YOUR SOMEWHERE</small><strong>TAKE THE<br/><i>SCENIC</i> ROUTE.</strong><span>Explore places worth remembering.</span></div><div className="yatra-sun"/><div className="yatra-land land-one"/><div className="yatra-land land-two"/><div className="yatra-foot">DISCOVER INDIA <span>01 — 04</span></div></div>;
  return <div className="visual visual-local"><div className="local-nav">SUNDAY / CAFÉ <span>MENU&nbsp;&nbsp; ABOUT&nbsp;&nbsp; FIND US</span></div><div className="local-copy"><small>GOOD COFFEE. SLOW MORNINGS.</small><strong>YOUR<br/><i>DAILY</i><br/>PAUSE.</strong><span>Made with care, served with warmth.</span></div><div className="coffee-cup"><div className="coffee-inner"/></div><div className="local-footer">OPEN DAILY · 8 AM — 8 PM</div></div>;
}

export default function ProjectCard({ project }) {
  return <a className="project-card" href={project.url} aria-label={`Discuss a project like ${project.name}`}>
    <div className="project-image"><ProjectVisual theme={project.theme}/><span className="project-open"><ArrowUpRight size={20}/></span></div>
    <div className="project-meta"><span>{project.number} / {project.category}</span><span>{project.year}</span></div>
    <div className="project-heading"><h3>{project.name}</h3><p>{project.description}</p></div>
    <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
  </a>;
}
