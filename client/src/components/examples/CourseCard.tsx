import CourseCard from '../CourseCard';

export default function CourseCardExample() {
  return (
    <div className="p-6 bg-background max-w-md">
      <CourseCard
        title="Strategic Leadership in Modern Organizations"
        provider="Harvard Business School"
        duration="6 weeks"
        level="Advanced"
        description="Learn to navigate complex organizational challenges and drive strategic change in dynamic business environments."
        enrolled={false}
      />
    </div>
  );
}
