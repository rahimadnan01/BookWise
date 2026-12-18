import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="page-wrap">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={15} aria-hidden="true" /> BOOKWISE SALON
          </div>
          <h1>
            Your salon visit,
            <br />
            <span>beautifully planned.</span>
          </h1>
          <p>
            Discover salon services and find a time that fits your day. Your
            next appointment starts here.
          </p>
          <Link className="button button-primary hero-button" href="/booking">
            Book now <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-center">
            <Sparkles size={75} strokeWidth={1.2} />
          </div>
          <div className="art-chip chip-calendar">
            <CalendarDays size={19} /> Appointment
          </div>
          <div className="art-chip chip-time">
            <Clock size={18} /> Your time
          </div>
        </div>
      </section>
      <section className="intro-section">
        <div>
          <div className="eyebrow">FOUNDATION PREVIEW</div>
          <h2>BookWise design system</h2>
          <p>Explore the reusable components and their accessible states.</p>
        </div>
        <Link className="button button-secondary" href="/components">
          View components <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
