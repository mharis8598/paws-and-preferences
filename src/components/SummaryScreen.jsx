/**
 * Summary screen displayed after all cats have been swiped.
 * Shows stats (liked / passed) and a grid of liked cat images.
 *
 * Props:
 *  - liked     {Array}     Cats the user liked
 *  - disliked  {Array}     Cats the user passed on
 *  - total     {number}    Total number of cats
 *  - onRestart {Function}  Called when "Try Again" is clicked
 */
export default function SummaryScreen({ liked, disliked, total, onRestart }) {
  const hasLikes = liked.length > 0;

  return (
    <div className="summary">
      {/* Header */}
      <div className="summary-header">
        <span className="summary-emoji">{hasLikes ? '😻' : '😿'}</span>
        <h2>{hasLikes ? 'Great Taste!' : 'Tough Crowd!'}</h2>
        <p>
          {hasLikes
            ? `You fell in love with ${liked.length} out of ${total} cats`
            : `You didn't like any of the ${total} cats... picky!`}
        </p>
      </div>

      {/* Stats badges */}
      <div className="summary-stats">
        <div className="stat-badge liked">
          <div className="stat-num">{liked.length}</div>
          <div className="stat-label">Liked</div>
        </div>
        <div className="stat-badge passed">
          <div className="stat-num">{disliked.length}</div>
          <div className="stat-label">Passed</div>
        </div>
      </div>

      {/* Liked cats grid */}
      {hasLikes ? (
        <div className="liked-grid">
          {liked.map((cat, i) => (
            <div
              key={cat.id}
              className="liked-card"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <img src={cat.url} alt={cat.name} />
              <div className="liked-heart">
                <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-likes-msg">
          <span>🐱</span>
          Maybe next time you'll find your match!
        </div>
      )}

      <button className="restart-btn" onClick={onRestart}>
        Try Again
      </button>
    </div>
  );
}
