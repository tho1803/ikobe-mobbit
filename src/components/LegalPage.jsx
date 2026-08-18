/*
 * Stellt Impressum und Datenschutzerklärung dar.
 *
 * Der Inhalt kommt aus src/data/legal.js. Ein Abschnitt besteht aus einer
 * Überschrift und Blöcken; ein Block ist entweder ein Absatz (Zeichenkette)
 * oder eines der Objekte { address }, { contact }, { list }.
 */
export default function LegalPage({ doc, onBack }) {
  return (
    <div className="legal-page">
      <h1>{doc.title}</h1>

      {doc.sections.map((section) => (
        <section
          key={section.heading}
          className={section.lead ? 'legal-section legal-section-lead' : 'legal-section'}
        >
          <h2>{section.heading}</h2>
          {section.blocks.filter(Boolean).map((block, i) => renderBlock(block, i))}
        </section>
      ))}

      <button type="button" className="legal-back" onClick={onBack}>
        Zurück
      </button>
    </div>
  );
}

function renderBlock(block, i) {
  if (typeof block === 'string') {
    return <p key={i}>{block}</p>;
  }

  if (block.address) {
    return (
      <address key={i} className="legal-address">
        {block.address.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </address>
    );
  }

  if (block.contact) {
    return (
      <dl key={i} className="legal-contact">
        {block.contact.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>
              {item.href ? (
                <a href={item.href} rel="noopener noreferrer">
                  {item.value}
                </a>
              ) : (
                item.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  if (block.list) {
    return (
      <ul key={i} className="legal-list">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  return null;
}
