import Link from 'next/link';

// El enlace a Talentoría solo aparece cuando la página pasa href a propósito,
// para que no haya un enlace repetido en todo el sitio.
export default function ExpertCallout({ text, linkText = 'Ver más en Talentoría', variant = 'inline', href = null }) {

  if (variant === 'banner') {
    return (
      <div className="expert-callout-banner" role="complementary" aria-label="Recurso experto">
        <p>💡 {text}</p>
        {href && <a href={href} target="_blank" rel="noopener noreferrer">{linkText} →</a>}
      </div>
    );
  }

  return (
    <div className="expert-callout" role="complementary" aria-label="Nota de expertos">
      <span className="expert-callout-icon" aria-hidden="true">✦</span>
      <div className="expert-callout-content">
        <p>{text}</p>
        {href && (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {linkText} →
          </a>
        )}
      </div>
    </div>
  );
}
