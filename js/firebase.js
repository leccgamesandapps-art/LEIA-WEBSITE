/**
 * LEIA Firebase + Firestore Core
 * Official user data, credits, chat history
 */
const firebaseConfig = {
  apiKey: "AIzaSyDEBeZfXPhI13HZsYubLukQnFRZyjeeJFg",
  authDomain: "leia-ledevelopment.firebaseapp.com",
  projectId: "leia-ledevelopment",
  storageBucket: "leia-ledevelopment.firebasestorage.app",
  messagingSenderId: "1035176709026",
  appId: "1:1035176709026:web:ab086d6cb6d573e0a040fb",
  measurementId: "G-VN96T4GW9N"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

window.LEIA_FB = {
  auth,
  db,

  async ensureUserDoc(user, extra = {}) {
    const ref = db.collection("users").doc(user.uid);
    const snap = await ref.get();
    if (!snap.exists) {
      const data = {
        uid: user.uid,
        email: user.email || "",
        username: extra.username || user.displayName || (user.email ? user.email.split("@")[0] : "user"),
        photoURL: user.photoURL || null,
        plan: "free",
        credits: 50,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      await ref.set(data);
      return data;
    }
    return snap.data();
  },

  async getUser(uid) {
    const snap = await db.collection("users").doc(uid).get();
    return snap.exists ? snap.data() : null;
  },

  async updateCredits(uid, newCredits) {
    await db.collection("users").doc(uid).update({
      credits: newCredits,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  },

  async saveMessage(uid, chatId, role, text, aiName) {
    const ref = db.collection("users").doc(uid).collection("chats").doc(chatId).collection("messages");
    await ref.add({
      role,
      text,
      ai: aiName || null,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  },

  async loadMessages(uid, chatId, limit = 50) {
    const snap = await db.collection("users").doc(uid)
      .collection("chats").doc(chatId)
      .collection("messages")
      .orderBy("createdAt", "asc")
      .limit(limit)
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }
};
