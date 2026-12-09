import { useRef } from 'react';
import useInView from '../../hooks/useInView';

/** Progress-bar fill that animates to `value`% when scrolled into view. */
export default function SkillFill({ value }) {
  const ref = useRef(null);
  const seen = useInView(ref);
  return <span ref={ref} className="skill-fill" style={{ width: seen ? `${value}%` : undefined }}></span>;
}
