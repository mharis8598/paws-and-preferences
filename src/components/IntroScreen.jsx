/**
 * Intro / splash screen shown before the user begins swiping.
 *
 * Props:
 *  - onStart  {Function}  Called when "Meet the Cats" is clicked
 */
export default function IntroScreen({ onStart }) {
  return (
    <div className="intro">
      <div className="intro-paw">🐾</div>

      <h2>
        Paws &amp; <span>Preferences</span>
      </h2>

      <p>
        Discover your purr-fect match! Swipe through adorable cats and find
        the ones that steal your heart.
      </p>

      <div className="hint">
        <div className="hint-item">
          <div className="hint-icon nope-hint">👈</div>
          Nope
        </div>
        <div className="hint-item">
          <div className="hint-icon like-hint">👉</div>
          Love
        </div>
      </div>

      <button className="start-btn" onClick={onStart}>
        Meet the Cats
      </button>
    </div>
  );
}
