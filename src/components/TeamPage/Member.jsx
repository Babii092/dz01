export default function Member({ name, role, avatar, skills }) {
  return (
    <div className="member-card">
      <div className="avatar">{avatar}</div>
      <div className="member-info">
        <h4 className="member-name">{name}</h4>
        <p className="member-role">{role}</p>
        <p className="member-skills">
          <strong>Skills:</strong> {skills.join(", ")}
        </p>
      </div>
    </div>
  );
}
