import { portfolio } from '@/data/portfolio';
export function AiLearning() {
  const { intro, cases, method } = portfolio.aiLearning;
  return <>
    <p className="ai-intro">{intro}</p>
    <div className="ai-grid">{cases.map(item => <article className="ai-card" key={item.project}>
      <p className="eyebrow">{item.project}</p><h3>{item.model}</h3><p className="ai-kind">{item.kind}</p>
      <p>{item.choice}</p>
      <h4>{item.metricsTitle}</h4>
      <dl className="ai-metrics">{item.metrics.map(metric => <div key={metric.label} className={'chosen' in metric && metric.chosen ? 'chosen' : undefined}><dt>{metric.label}{'chosen' in metric && metric.chosen ? ' · retenu' : ''}</dt><dd>{metric.value}</dd></div>)}</dl>
      <h4>Ce que j’en ai appris</h4>
      <ul>{item.lessons.map(lesson => <li key={lesson}>{lesson}</li>)}</ul>
    </article>)}</div>
    <p className="ai-method"><strong>Comment je travaille avec l’IA.</strong> {method}</p>
  </>;
}
