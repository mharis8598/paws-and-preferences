/**
 * Animated progress bar showing how many cats have been reviewed.
 *
 * Props:
 *  - current  {number}  Index of the current card (0-based)
 *  - total    {number}  Total number of cats
 */
export default function ProgressBar({ current, total }) {
  const remaining = total - current;
  const percent = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <div className="progress-label">
        {remaining} cat{remaining !== 1 ? 's' : ''} remaining
      </div>
    </div>
  );
}
