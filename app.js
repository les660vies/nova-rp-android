import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const FOUNDER_UID = "4JbgwJcA8YV5wPJ52dJTEdX3oSm1";
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const $ = id => document.getElementById(id);
let isFounder = false;

document.querySelectorAll("[data-tab]").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", b === btn));
  document.querySelectorAll(".tab").forEach(s => s.classList.toggle("active", s.id === btn.dataset.tab));
}));

$("loginBtn").onclick = async () => {
  $("loginMessage").textContent = "Connexion…";
  try {
    await signInWithEmailAndPassword(auth, $("email").value.trim(), $("password").value);
    $("loginMessage").textContent = "Connexion réussie.";
  } catch (e) { $("loginMessage").textContent = "Connexion impossible : " + e.message; }
};
$("logoutBtn").onclick = () => signOut(auth);
onAuthStateChanged(auth, user => {
  isFounder = !!user && user.uid === FOUNDER_UID;
  $("authStatus").textContent = isFounder ? "Fondateur connecté" : user ? "Compte non administrateur" : "Non connecté";
  $("loginBox").classList.toggle("hidden", isFounder);
  $("adminBox").classList.toggle("hidden", !isFounder);
  $("adminMessage").textContent = isFounder ? "Connecté en tant que fondateur." : "";
});

$("publishNews").onclick = async () => {
  if (!isFounder) return;
  const title = $("newsTitle").value.trim(), body = $("newsBody").value.trim();
  if (!title || !body) return alert("Ajoute un titre et un contenu.");
  try {
    await addDoc(collection(db, "app_announcements"), {title, body, createdAt: serverTimestamp()});
    $("newsTitle").value = ""; $("newsBody").value = "";
    alert("Actualité publiée.");
  } catch(e) { alert("Erreur : " + e.message); }
};
$("publishSession").onclick = async () => {
  if (!isFounder) return;
  const title = $("sessionTitle").value.trim(), serverCode = $("serverCode").value.trim();
  if (!title || !serverCode) return alert("Le titre et le code serveur sont obligatoires.");
  try {
    await addDoc(collection(db, "app_sessions"), {
      title, serverCode, discordCode: $("discordCode").value.trim(),
      startTime: $("startTime").value.trim(), info: $("sessionInfo").value.trim(),
      createdAt: serverTimestamp(), active: true
    });
    ["sessionTitle","serverCode","discordCode","startTime","sessionInfo"].forEach(id => $(id).value = "");
    alert("Session publiée.");
  } catch(e) { alert("Erreur : " + e.message); }
};

function renderList(container, snapshot, type) {
  container.innerHTML = "";
  if (snapshot.empty) { container.innerHTML = '<p class="muted">Aucun contenu pour le moment.</p>'; return; }
  snapshot.forEach(item => {
    const d = item.data(), card = document.createElement("article");
    card.className = type === "session" ? "session" : "post";
    const title = document.createElement("h3"); title.textContent = d.title || "Sans titre"; card.append(title);
    const fields = type === "session"
      ? [["Code serveur", d.serverCode], ["Code / lien Discord", d.discordCode], ["Début", d.startTime], ["Infos", d.info]]
      : [["", d.body]];
    fields.forEach(([label, value]) => { if(value){const p=document.createElement("p");p.textContent=(label ? label+" : " : "")+value;card.append(p);} });
    const date = document.createElement("div"); date.className="meta"; date.textContent = d.createdAt?.toDate ? d.createdAt.toDate().toLocaleString("fr-FR") : ""; card.append(date);
    if(isFounder){const del=document.createElement("button");del.className="danger";del.textContent="Supprimer";del.onclick=async()=>{if(confirm("Supprimer cet élément ?")) await deleteDoc(doc(db,type==="session"?"app_sessions":"app_announcements",item.id));};card.append(del);}
    container.append(card);
  });
}
onSnapshot(query(collection(db,"app_announcements"),orderBy("createdAt","desc")), snap => renderList($("newsList"),snap,"news"), err => $("newsList").textContent="Erreur Firestore : "+err.message);
onSnapshot(query(collection(db,"app_sessions"),orderBy("createdAt","desc")), snap => renderList($("sessionList"),snap,"session"), err => $("sessionList").textContent="Erreur Firestore : "+err.message);
if ("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
