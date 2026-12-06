/** Black display word(s) + warm italic gradient serif — the brand lockup pattern. */
export default function Lockup({ bold, italic, as: Tag = "h2", id, className = "h2", grad = false }) {
  return (
    <Tag id={id} className={className}>
      {bold}{" "}
      <em className={`it${grad ? " grad-text" : ""}`}>{italic}</em>
    </Tag>
  );
}

export function SectionHead({ eyebrow, icon, bold, italic, intro, id, Icon }) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow">{Icon && <Icon name={icon} />}{eyebrow}</span>
      <Lockup bold={bold} italic={italic} id={id} />
      {intro && <p className="lead">{intro}</p>}
    </div>
  );
}
