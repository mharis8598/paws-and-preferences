import { useState, useEffect, useRef } from 'react';
import { useSwipe } from '../hooks/useSwipe';

/**
 * A single draggable/swipeable card displaying a cat image.
 *
 * Props:
 *  - cat       {{ id, name, url }}
 *  - isTop     {boolean}   Whether this card is the active (top) card
 *  - position  {number}    Stack index: 0 = top, 1 = behind, 2 = far behind
 *  - onSwipe   {Function}  Callback receiving 'like' | 'dislike'
 */
export default function SwipeCard({ cat, isTop, position, onSwipe }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const cardRef = useRef(null);

  const {
    offset,
    isDragging,
    flyDir,
    rotation,
    likeOpacity,
    nopeOpacity,
    triggerSwipe,
    pointerHandlers,
  } = useSwipe({ enabled: isTop, onSwipe });

  // Expose triggerSwipe on the DOM node so ActionButtons can call it
  useEffect(() => {
    if (isTop && cardRef.current) {
      cardRef.current._triggerSwipe = triggerSwipe;
    }
  }, [isTop, triggerSwipe]);

  // ── CSS classes ──
  const stackClass = position === 1 ? 'behind' : position === 2 ? 'far-behind' : '';
  const flyClass = flyDir === 'left' ? 'fly-left' : flyDir === 'right' ? 'fly-right' : '';

  // ── Inline style for drag transform ──
  const cardStyle =
    !flyDir && isTop
      ? {
          transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg)`,
          transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
          zIndex: 10,
        }
      : { zIndex: 10 - position };

  return (
    <div
      ref={cardRef}
      className={`swipe-card ${stackClass} ${flyClass}`}
      style={cardStyle}
      {...pointerHandlers}
      data-cat-id={cat.id}
    >
      {/* Image */}
      <div className="card-image-container">
        {!imgLoaded && <div className="card-placeholder">🐱</div>}
        <img
          src={cat.url}
          alt={cat.name}
          onLoad={() => setImgLoaded(true)}
          style={{ display: imgLoaded ? 'block' : 'none' }}
          draggable="false"
        />
      </div>

      {/* LIKE / NOPE stamp overlays */}
      {isTop && (
        <>
          <div className="swipe-overlay like" style={{ opacity: likeOpacity }}>Love</div>
          <div className="swipe-overlay nope" style={{ opacity: nopeOpacity }}>Nope</div>
        </>
      )}

      {/* Bottom gradient + name */}
      <div className="card-bottom-fade" />
      <div className="card-cat-label">{cat.name}</div>
    </div>
  );
}
