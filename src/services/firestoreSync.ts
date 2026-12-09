import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db, ensureDemoUser } from './firebase';
import type { AppState } from '../App';

const seed: AppState = { appointments: [], requests: [], tasks: [], verification: 'Pending review' };

export async function listenDemoSession(
  onData: (uid: string, state: AppState | null) => void,
  onError: (error: Error) => void,
) {
  if (!db || !auth) throw new Error('Firebase is not configured.');
  const user = await ensureDemoUser();
  return onSnapshot(doc(db, 'demoSessions', user.uid), (snapshot) => {
    if (!snapshot.exists()) { onData(user.uid, null); return; }
    const data = snapshot.data();
    onData(user.uid, {
      appointments: Array.isArray(data.appointments) ? data.appointments as AppState['appointments'] : seed.appointments,
      requests: Array.isArray(data.requests) ? data.requests as AppState['requests'] : seed.requests,
      tasks: Array.isArray(data.tasks) ? data.tasks as AppState['tasks'] : seed.tasks,
      verification: typeof data.verification === 'string' ? data.verification : seed.verification,
    });
  }, onError);
}

export async function saveDemoSession(uid: string, state: AppState) {
  if (!db) throw new Error('Firestore is not configured.');
  const clean = JSON.parse(JSON.stringify(state)) as AppState;
  await setDoc(doc(db, 'demoSessions', uid), clean, { merge: true });
}

