// Firebase web ayarı (yemek listesiyle aynı proje, 2026-12-14). Gizli değil: erişimi Firestore kuralları korur.
// Uygulama adı "irsaliye": aynı adresteki yemek listesinin girişiyle karışmasın (giriş kaydı ayrı tutulur).
export const FB_AYAR = {
  apiKey: "AIzaSyDTCxh_lTWHRSpYZAhe26vSDnGCepz2c44",
  authDomain: "yemek-listesi-a7633.firebaseapp.com",
  projectId: "yemek-listesi-a7633",
  storageBucket: "yemek-listesi-a7633.firebasestorage.app",
  messagingSenderId: "80853285244",
  appId: "1:80853285244:web:9a8455716794c5f7f24cf9"
};
export const ANIL_UID = "BVCRZj33rvhl4PYgUbgjhYnw8bE2";
const V = "10.12.2", U = m => `https://www.gstatic.com/firebasejs/${V}/firebase-${m}.js`;

export async function fbAc() {
  const [a, fs, au] = await Promise.all([import(U("app")), import(U("firestore")), import(U("auth"))]);
  const app = a.initializeApp(FB_AYAR, "irsaliye");
  return { fs, au, db: fs.getFirestore(app), auth: au.getAuth(app) };
}
