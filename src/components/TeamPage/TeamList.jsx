import { teams } from "../../data-arrays";
import Team from "./Team";
import Member from "./Member";

export default function TeamList() {
  return (
    <div className="teams-list">
      {teams.map((team) => (
        <Team
          key={team.id}
          name={team.name}
          description={team.description}
          color={team.color}
        >
          {team.members.map((m) => (
            <Member
              key={m.id}
              name={m.name}
              role={m.role}
              avatar={m.avatar}
              skills={m.skills}
            />
          ))}
        </Team>
      ))}
    </div>
  );
}
