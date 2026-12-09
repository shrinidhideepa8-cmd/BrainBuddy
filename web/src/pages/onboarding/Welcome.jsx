import { Logo } from '../../components/ui.jsx';

export default function Welcome({ next }) {
  return (
    <main className="welcome" onClick={next}>
      <div className="welcome-logo">
        <Logo size={200} />
      </div>
      <h1 className="welcome-name">BrainBuddy</h1>
      <button className="btn btn-primary btn-xl welcome-go" onClick={next} aria-label="Start">
        Start <span aria-hidden="true">→</span>
      </button>
    </main>
  );
}
