import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Marks a subscriber-only post on the blog list. `unlocked` is for readers
// whose browser says they're already subscribed.
const LockBadge = ({ unlocked = false, className = "" }) => (
  <span
    className={`LockBadge ${unlocked ? "LockBadge--unlocked" : ""} ${className}`}
  >
    <FontAwesomeIcon icon={unlocked ? "lock-open" : "lock"} />
    <span className="LockBadge__label">For prayer partners</span>
  </span>
);

export default LockBadge;
