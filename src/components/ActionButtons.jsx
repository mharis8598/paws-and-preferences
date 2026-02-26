/**
 * Like / Nope action buttons displayed below the card stack.
 *
 * These trigger a swipe programmatically by reaching into the top
 * card's exposed `_triggerSwipe` method on the DOM node.
 */
export default function ActionButtons() {
  const handleButtonSwipe = (direction) => {
    const cards = document.querySelectorAll('.swipe-card');
    for (const card of cards) {
      if (card._triggerSwipe) {
        card._triggerSwipe(direction);
        return;
      }
    }
  };

  return (
    <div className="actions">
      <button
        className="action-btn nope-btn"
        onClick={() => handleButtonSwipe('left')}
        aria-label="Dislike"
      >
        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <button
        className="action-btn like-btn"
        onClick={() => handleButtonSwipe('right')}
        aria-label="Like"
      >
        <svg width={28} height={28} viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
    </div>
  );
}
