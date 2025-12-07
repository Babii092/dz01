import { features } from "../../data-arrays";
import Feature from "./Feature";

export default function Features() {
  return (
    <section className="features-section">
      <h2>Можливості</h2>
      <div className="features-grid">
        {features.map((f) => (
          <Feature key={f.id} title={f.title} description={f.description} />
        ))}
      </div>
    </section>
  );
}
