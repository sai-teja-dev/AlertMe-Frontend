const workflow = [
  {
    step: "1",
    title: "Add a task",
    desc: "Set a title, description, due date and reminder email.",
  },
  {
    step: "2",
    title: "Schedule the reminder",
    desc: "Trigger a reminder email ahead of the due date.",
  },
  {
    step: "3",
    title: "Get notified",
    desc: "The reminder email lands in your inbox before it's due.",
  },
  {
    step: "4",
    title: "Track progress",
    desc: "Mark the task complete and follow totals on the dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <div className="how-it-works">
      <h2 className="section-heading">How it works</h2>

      <div className="workflow-grid">
        {workflow.map((item) => (
          <div className="workflow-card" key={item.step}>
            <span className="step">{item.step}</span>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
