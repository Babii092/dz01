export default function Feature({ title, description }) {
  return (
    <div className="card feature-card">
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
    </div>
  );
}
