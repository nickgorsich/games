// Shared Firebase auth + score tracking for Games Arcade
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signOut, onAuthStateChanged }
  from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, collection, getDocs, query, orderBy, limit, serverTimestamp, increment }
  from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyBgzcPt7bMi0EujHQ3-YOfAKM8_i-dMzCM",
  authDomain: "games-e0b2b.firebaseapp.com",
  projectId: "games-e0b2b",
  storageBucket: "games-e0b2b.firebasestorage.app",
  messagingSenderId: "759343360777",
  appId: "1:759343360777:web:d84a2641416de82882c1d8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let _user = null;
let _onAuth = null;

onAuthStateChanged(auth, user => {
  _user = user;
  if (_onAuth) _onAuth(user);
});
getRedirectResult(auth).catch(() => {});

function _dateStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}

const GS = {
  get user() { return _user; },

  onAuth(cb) { _onAuth = cb; if (_user) cb(_user); },

  async signIn() {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e) {
      if (e.code === 'auth/popup-blocked') await signInWithRedirect(auth, new GoogleAuthProvider());
    }
  },

  async signOutUser() { await signOut(auth); },

  // ── Per-user best scores ──────────────────────────────────────────
  async getScore(gameId) {
    if (!_user) return null;
    const snap = await getDoc(doc(db, 'users', _user.uid, 'scores', gameId));
    return snap.exists() ? snap.data() : null;
  },

  async getAllScores() {
    if (!_user) return {};
    const snap = await getDocs(collection(db, 'users', _user.uid, 'scores'));
    const scores = {};
    snap.forEach(d => { scores[d.id] = d.data(); });
    return scores;
  },

  async saveScore(gameId, score, lowerIsBetter = false) {
    if (!_user) return;
    const existing = await this.getScore(gameId);
    const played = (existing?.timesPlayed || 0) + 1;
    if (!existing ||
        (!lowerIsBetter && score > existing.bestScore) ||
        (lowerIsBetter && score < existing.bestScore)) {
      await setDoc(doc(db, 'users', _user.uid, 'scores', gameId), { bestScore: score, bestDate: _dateStr(), timesPlayed: played });
      return true;
    } else {
      await setDoc(doc(db, 'users', _user.uid, 'scores', gameId), { ...existing, timesPlayed: played });
      return false;
    }
  },

  // ── Global leaderboard ───────────────────────────────────────────
  // One entry per user — uid is the document ID.
  // Scores are stored in a 'score' field regardless of game type.
  async upsertLeaderboard(gameId, score, lowerIsBetter = false) {
    if (!_user) return { ok: false, reason: 'not_signed_in' };
    const ref = doc(db, 'leaderboard', gameId, 'entries', _user.uid);
    const snap = await getDoc(ref);
    const isFirst = !snap.exists();
    if (!isFirst) {
      const cur = snap.data().score;
      const better = lowerIsBetter ? score < cur : score > cur;
      if (!better) return { ok: false, reason: 'not_improved', current: cur };
    }
    await setDoc(ref, {
      displayName: _user.displayName || _user.email || 'Anonymous',
      uid: _user.uid,
      score,
      date: _dateStr(),
      updatedAt: serverTimestamp(),
    });
    if (isFirst) {
      const metaRef = doc(db, 'leaderboard', gameId, 'meta', 'stats');
      await setDoc(metaRef, { totalEntries: increment(1) }, { merge: true });
    }
    return { ok: true };
  },

  async getLeaderboardMeta(gameId) {
    const snap = await getDoc(doc(db, 'leaderboard', gameId, 'meta', 'stats'));
    return snap.exists() ? snap.data() : { totalEntries: 0 };
  },

  async getLeaderboard(gameId, n = 10, lowerIsBetter = false) {
    const q = query(
      collection(db, 'leaderboard', gameId, 'entries'),
      orderBy('score', lowerIsBetter ? 'asc' : 'desc'),
      limit(n)
    );
    const snap = await getDocs(q);
    const entries = [];
    snap.forEach(d => entries.push({ ...d.data(), id: d.id }));
    return entries;
  },

  async getUserLeaderboardEntry(gameId) {
    if (!_user) return null;
    const snap = await getDoc(doc(db, 'leaderboard', gameId, 'entries', _user.uid));
    return snap.exists() ? { ...snap.data(), id: snap.id } : null;
  },

  // ── Catan game history ───────────────────────────────────────────
  async saveCatanGame(data) {
    if (!_user) return null;
    const { addDoc } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js');
    const ref = await addDoc(collection(db, 'users', _user.uid, 'catan-history'), {
      ...data, savedAt: serverTimestamp()
    });
    return ref.id;
  },

  async getCatanHistory(n = 20) {
    if (!_user) return [];
    const q = query(collection(db, 'users', _user.uid, 'catan-history'), orderBy('savedAt', 'desc'), limit(n));
    const snap = await getDocs(q);
    const games = [];
    snap.forEach(d => games.push({ id: d.id, ...d.data() }));
    return games;
  }
};

window.GS = GS;
export default GS;
