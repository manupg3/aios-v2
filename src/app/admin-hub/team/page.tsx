import s from '../admin-hub.module.css';
import { listAllTeamMembers } from '@/lib/db/bookings';
import { TeamManager } from './TeamManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Aios · Admin · Equipo' };

export default async function AdminTeamPage() {
  const members = await listAllTeamMembers();

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Equipo y disponibilidad</h1>
          <p className={s.pageSub}>
            Quiénes atienden las consultorías gratuitas y en qué franjas horarias. Los slots
            del booking público se calculan a partir de esto.
          </p>
        </div>
      </header>

      <TeamManager members={members} />
    </>
  );
}
