import GoalCard from '../GoalCard';

export default function GoalCardExample() {
  return (
    <div className="p-6 bg-background max-w-md">
      <GoalCard
        title="Master Executive Leadership"
        description="Develop strategic thinking, team management, and decision-making skills required for C-suite effectiveness"
        progress={65}
        deadline="Dec 31, 2024"
        milestones={8}
        completedMilestones={5}
        status="active"
      />
    </div>
  );
}
