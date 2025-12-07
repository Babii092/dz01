import TeamHeader from "./TeamHeader";
import TeamList from "./TeamList";
import TeamFooter from "./TeamFooter";

export default function TeamPage() {
  return (
    <div className="page team-page">
      <TeamHeader />
      <TeamList />
      <TeamFooter />
    </div>
  );
}
