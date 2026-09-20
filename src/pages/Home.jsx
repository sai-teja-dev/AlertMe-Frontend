import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FeatureBalls from "../components/FeatureBalls";
import HowItWorks from "../components/HowItWorks";
import { ArrowIcon, BellIcon, CalendarIcon, CheckIcon } from "../components/Icons";

export default function Home() {
  return (
    <div className="container">
      <motion.section
        className="hero"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="eyebrow-pulse" /> Smart task reminders</div>
          <h1>Stay ahead of every <span>important moment.</span></h1>
          <p>Plan your work, get thoughtful email reminders, and turn overdue anxiety into calm progress.</p>
          <div className="hero-actions">
            <Link to="/add" className="btn btn-primary"><CalendarIcon width={17} height={17} /> Create a task</Link>
            <Link to="/tasks" className="btn btn-secondary">See my tasks <ArrowIcon width={16} height={16} /></Link>
          </div>
          <div className="hero-trust"><CheckIcon width={16} height={16} /> Your schedule, always in reach</div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.15, duration: 0.55, type: "spring" }}>
          <div className="hero-orb hero-orb--one" />
          <div className="hero-orb hero-orb--two" />
          <div className="reminder-card reminder-card--main">
            <div className="reminder-card__top"><span className="reminder-icon"><BellIcon /></span><span className="reminder-dot" /></div>
            <p>Next reminder</p><h3>Project presentation</h3>
            <div className="reminder-time"><CalendarIcon width={15} height={15} /> Today, 4:30 PM</div>
          </div>
          <div className="reminder-card reminder-card--small"><CheckIcon width={18} height={18} /> <span>Task completed</span></div>
        </motion.div>
      </motion.section>

      <div className="feature-section">
        <h2 className="section-heading">What it does</h2>
        <FeatureBalls />
      </div>

      <HowItWorks />
    </div>
  );
}
