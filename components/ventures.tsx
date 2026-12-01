import { portfolio, projects, type Project } from '@/data/portfolio';

function FeaturedInitiative({ project }: { project: Project }) {
  // Conserver l'ancre de la carte AfroAtlas déjà publiée.
  const headingId = project.id === 'afroatlas' ? 'venture-flagship' : `initiative-${project.id}`;
  return <article className="venture-flagship" aria-labelledby={headingId}>
    <div>
      <p className="eyebrow">INITIATIVE PHARE · {project.stage}</p>
      <h3 id={headingId}>{project.name}</h3>
      {project.pitch && <p className="venture-pitch">{project.pitch}</p>}
      <p>{project.description}</p>
      <h4>Mon rôle</h4><p>{project.role}</p>
      <div className="project-links">
        {project.demo && <a className="button primary" href={project.demo} target="_blank" rel="noopener noreferrer">Visiter {project.name} <span aria-hidden="true">↗</span><span className="sr-only"> (nouvel onglet)</span></a>}
        {project.github && <a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer">Voir le code <span aria-hidden="true">↗</span></a>}
      </div>
    </div>
    {project.outcome && <ul className="venture-outcome" aria-label={`Résultats de ${project.name}`}>{project.outcome.map(item => <li key={item}>{item}</li>)}</ul>}
  </article>;
}

export function Ventures() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const status = portfolio.entrepreneur;
  // La mise en avant est un choix éditorial indépendant de la catégorie technique.
  const flagships = projects.filter(project => project.featuredInitiative === true);
  const others = projects.filter(project => project.category === 'Entrepreneurship' && !project.featuredInitiative);
  return <>
    <article className="snee-card" aria-labelledby="snee-title"><div><p className="eyebrow">JUSTIFICATIF · {status.year}</p><h3 id="snee-title">{status.title}</h3><p>{status.description}</p><small>Délivré par le {status.issuer}, sous l’égide du {status.authority}.</small><a className="button primary" href={`${base}${status.document}`} target="_blank" rel="noopener noreferrer">Voir l’attestation <span aria-hidden="true">↗</span><span className="sr-only"> (image, nouvel onglet)</span></a></div><a className="snee-proof" href={`${base}${status.document}`} target="_blank" rel="noopener noreferrer" aria-label="Agrandir l’attestation du statut national étudiant-entrepreneur"><img src={`${base}${status.document}`} alt="Attestation du statut national étudiant-entrepreneur 2026-2027 délivrée à Frédéric Rayan Minlang Ngba" width={1102} height={772} loading="lazy" /></a></article>
    {flagships.map(project => <FeaturedInitiative key={project.id} project={project} />)}
    <div className="venture-grid">{others.map(project => <article key={project.id}><span className="venture-index">{project.stage?.toUpperCase()}</span><h3>{project.name}</h3><p>{project.description}</p><h4>Mon rôle</h4><p>{project.role}</p></article>)}</div>
  </>;
}
