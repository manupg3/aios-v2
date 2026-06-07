import s from '../portal-hub.module.css';
import { STATUS_LABEL } from '../../admin-hub/_lib/format';

type Tone = 'green' | 'amber' | 'red' | 'blue' | 'purple' | 'gray';

const TONE_BY_KEY: Record<string, Tone> = {
  active: 'green', paid: 'green', shipped: 'green', on_track: 'green',
  won: 'green',
  in_progress: 'blue', review: 'blue', sent: 'blue', contacted: 'blue',
  discovery: 'purple', scheduled: 'purple', new: 'purple',
  paused: 'amber', on_hold: 'amber', at_risk: 'amber',
  draft: 'gray', lead: 'gray', void: 'gray',
  churned: 'red', off_track: 'red', overdue: 'red', failed: 'red', lost: 'red',
};

const TONE_CLASS: Record<Tone, string> = {
  green: s.pillGreen, amber: s.pillAmber, red: s.pillRed,
  blue: s.pillBlue, purple: s.pillPurple, gray: s.pillGray,
};

export function StatusPill({ status, label }: { status: string; label?: string }) {
  const tone = TONE_BY_KEY[status] ?? 'gray';
  return (
    <span className={`${s.pill} ${TONE_CLASS[tone]}`}>
      <span className={s.pillDot} />
      {label ?? STATUS_LABEL[status] ?? status}
    </span>
  );
}
