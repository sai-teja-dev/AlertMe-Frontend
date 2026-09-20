import { BellIcon, CalendarIcon, ChartIcon, CheckIcon, ListIcon, MailIcon } from "./Icons";

const features = [
  {
    icon: CalendarIcon,
    title: "Task creation",
    desc: "Add a task with a title, description and due date.",
  },
  {
    icon: MailIcon,
    title: "Email reminders",
    desc: "Schedule a reminder email ahead of the due date.",
  },
  {
    icon: CheckIcon,
    title: "Status tracking",
    desc: "Mark tasks complete and see what's still pending.",
  },
  {
    icon: ListIcon,
    title: "CSV export",
    desc: "Download your task list as a CSV file.",
  },
  {
    icon: ChartIcon,
    title: "Dashboard view",
    desc: "See totals, completed and pending tasks at a glance.",
  },
  {
    icon: BellIcon,
    title: "Reminder status",
    desc: "Check whether a reminder has been scheduled or sent.",
  },
];

export default function FeatureBalls() {
  return (
    <div className="feature-grid">
      {features.map((f, index) => {
        const Icon = f.icon;
        return (
        <div className="feature-item" key={f.title}>
          <div className={`feature-icon feature-icon--${index + 1}`}><Icon /></div>
          <h4>{f.title}</h4>
          <p>{f.desc}</p>
        </div>
        );
      })}
    </div>
  );
}
