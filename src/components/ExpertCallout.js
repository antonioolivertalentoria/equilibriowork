import Link from 'next/link';

export default function ExpertCallout({ text, linkText = 'Ver más en Talentoría', variant = 'inline' }) {
  const href = 'https://talentoria.com/nom-035/';

  if (variant === 'banner') {
    return (
      <div className="expert-callout-banner" role="complementary" aria-label="Recurso experto">
        <p>💡 {text}</p>
        <a href={href} target="_blank" rel="noopener noreferrer">{linkText} →</a>
      </div>
    );
  }

  return (
    <div className="expert-callout" role="complementary" aria-label="Nota de expertos">
      <span className="expert-callout-icon" aria-hidden="true">✦</span>
      <div className="expert-callout-content">
        <p>{text}</p>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {linkText} →
        </a>
      </div>
    </div>
  );
}
