import { useState, useRef, useCallback } from 'react';
import { SWIPE_THRESHOLD } from '../utils/catGenerator';

/**
 * Custom hook that manages swipe / drag state for a card.
 *
 * Returns current offset, drag status, fly direction, and pointer handlers.
 * Call `triggerSwipe(direction)` programmatically (e.g. from a button).
 *
 * @param {Object}   options
 * @param {boolean}  options.enabled   - Whether this card is interactive (top of stack)
 * @param {Function} options.onSwipe   - Callback receiving 'like' | 'dislike'
 */
export function useSwipe({ enabled, onSwipe }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [flyDir, setFlyDir] = useState(null);

  const drag = useRef({ active: false, startX: 0, startY: 0, currentX: 0 });

  // ── Trigger a programmatic swipe (from buttons) ──
  const triggerSwipe = useCallback(
    (direction) => {
      setFlyDir(direction);
      setTimeout(() => {
        onSwipe(direction === 'right' ? 'like' : 'dislike');
      }, 400);
    },
    [onSwipe]
  );

  // ── Pointer event handlers ──
  const handlePointerDown = useCallback(
    (e) => {
      if (!enabled || flyDir) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { active: true, startX: e.clientX, startY: e.clientY, currentX: 0 };
      setIsDragging(true);
    },
    [enabled, flyDir]
  );

  const handlePointerMove = useCallback(
    (e) => {
      if (!drag.current.active) return;
      const dx = e.clientX - drag.current.startX;
      const dy = (e.clientY - drag.current.startY) * 0.3;
      drag.current.currentX = dx;
      setOffset({ x: dx, y: dy });
    },
    []
  );

  const handlePointerUp = useCallback(() => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setIsDragging(false);

    const dx = drag.current.currentX;

    if (dx > SWIPE_THRESHOLD) {
      triggerSwipe('right');
    } else if (dx < -SWIPE_THRESHOLD) {
      triggerSwipe('left');
    } else {
      // Snap back
      setOffset({ x: 0, y: 0 });
    }
  }, [triggerSwipe]);

  // ── Derived values for the card ──
  const rotation = offset.x * 0.08;
  const likeOpacity = Math.min(Math.max(offset.x / SWIPE_THRESHOLD, 0), 1);
  const nopeOpacity = Math.min(Math.max(-offset.x / SWIPE_THRESHOLD, 0), 1);

  return {
    offset,
    isDragging,
    flyDir,
    rotation,
    likeOpacity,
    nopeOpacity,
    triggerSwipe,
    pointerHandlers: enabled && !flyDir
      ? {
          onPointerDown: handlePointerDown,
          onPointerMove: handlePointerMove,
          onPointerUp: handlePointerUp,
        }
      : {},
  };
}
