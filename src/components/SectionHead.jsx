export default function SectionHead({ id, label, title, note, lead }) {
  return (
    <header className="section-head">
      <div className="section-head__meta" data-reveal>
        <span className="label">{label}</span>
        {note && <span className="section-head__note">{note}</span>}
      </div>
      <div className="section-head__body">
        <h2 className="section-title" id={id} data-split>
          {title}
        </h2>
        {lead && (
          <p className="section-head__lead" data-reveal>
            {lead}
          </p>
        )}
      </div>
    </header>
  );
}
