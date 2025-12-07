export default function Team({ name, description, color, children }) {
  return (
    <section className={`team-card team-${color}`}>
      <div className="team-header-row">
        <h3 className="team-name">{name}</h3>
        <p className="team-desc">{description}</p>
      </div>
      <div className="team-members">{children}</div>
    </section>
  );
}
