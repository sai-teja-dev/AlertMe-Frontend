const baseProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function PlusIcon(props) {
  return <svg {...baseProps} {...props}><path d="M12 5v14M5 12h14" /></svg>;
}

export function ArrowIcon(props) {
  return <svg {...baseProps} {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

export function BellIcon(props) {
  return <svg {...baseProps} {...props}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>;
}

export function CheckIcon(props) {
  return <svg {...baseProps} {...props}><path d="m5 12 4 4L19 6" /></svg>;
}

export function CalendarIcon(props) {
  return <svg {...baseProps} {...props}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></svg>;
}

export function MailIcon(props) {
  return <svg {...baseProps} {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
}

export function LockIcon(props) {
  return <svg {...baseProps} {...props}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>;
}

export function ChartIcon(props) {
  return <svg {...baseProps} {...props}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>;
}

export function ListIcon(props) {
  return <svg {...baseProps} {...props}><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>;
}
