import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
  set,
  onValue,
  serverTimestamp,
  increment
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import { firebaseConfig, isFirebaseConfigured } from "./firebase-config.js";

if (!isFirebaseConfigured()) {
  console.warn("[Portfolio Backend] Add your real Firebase config inside firebase-config.js.");
} else {
  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);

  const statsRef = ref(db, "portfolio/stats");
  const visitsRef = ref(db, "portfolio/stats/visits");
  const bellRingsRef = ref(db, "portfolio/stats/bellRings");
  const inquiriesRef = ref(db, "portfolio/inquiries");

  /* ------------------------------------------------------------------------
     1. LIVE STATS SYNC (Visits, Order Bell Rings, Dynamic 450+ KOT Counter)
     ------------------------------------------------------------------------ */
  const formatCount = (n) => Number(n || 0).toLocaleString("en-IN");

  onValue(
    statsRef,
    (snapshot) => {
      const stats = snapshot.val() || {};

      const visitEl = document.getElementById("liveVisitCount");
      if (visitEl) visitEl.textContent = formatCount(stats.visits);

      const bellEl = document.getElementById("liveBellCount");
      if (bellEl) bellEl.textContent = formatCount(stats.bellRings);

      const kotsVal = Number(stats.kotsHandled);
      const kotsEl = document.querySelector(".metrics-row .metric-item:nth-child(2) .counter-value");
      if (kotsEl && Number.isFinite(kotsVal) && kotsVal > 0) {
        const cleanVal = Math.floor(kotsVal);
        kotsEl.dataset.target = String(cleanVal);
        const suffix = kotsEl.dataset.suffix || "+";
        if (kotsEl.closest(".reveal")?.classList.contains("active")) {
          kotsEl.textContent = `${cleanVal}${suffix}`;
        }
      }
    },
    (err) => {
      console.warn("[Portfolio Backend] Stats read skipped:", err.message);
    }
  );

  /* ------------------------------------------------------------------------
     2. UNIQUE SESSION VISIT COUNTER
     ------------------------------------------------------------------------ */
  try {
    const visitKey = "yp_portfolio_visit_v1";
    if (!sessionStorage.getItem(visitKey)) {
      sessionStorage.setItem(visitKey, "1");
      set(visitsRef, increment(1)).catch((err) => {
        console.warn("[Portfolio Backend] Visit increment failed:", err.message);
      });
    }
  } catch {
    // Ignore storage errors in restricted browsing modes
  }

  /* ------------------------------------------------------------------------
     3. DINEPLUS ORDER BELL COUNTER (600ms debounce prevents spam clicks)
     ------------------------------------------------------------------------ */
  const ringBellBtn = document.getElementById("ringBellBtn");
  let lastBellAt = 0;

  if (ringBellBtn) {
    ringBellBtn.addEventListener("click", () => {
      const now = Date.now();
      if (now - lastBellAt < 600) return;
      lastBellAt = now;

      set(bellRingsRef, increment(1)).catch((err) => {
        console.warn("[Portfolio Backend] Bell counter failed:", err.message);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. CONTACT FORM -> SAVE LEAD TO FIREBASE (Capture phase runs before reset)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  let lastSubmitAt = 0;

  if (contactForm) {
    contactForm.addEventListener(
      "submit",
      (e) => {
        const name = (document.getElementById("inqName")?.value || "").trim().slice(0, 120);
        const service = (document.getElementById("inqService")?.value || "General Inquiry")
          .trim()
          .slice(0, 100);
        const message = (document.getElementById("inqMsg")?.value || "").trim().slice(0, 2000);

        if (!name || !message) return;

        const now = Date.now();
        if (now - lastSubmitAt < 2500) return;
        lastSubmitAt = now;

        const payload = {
          name,
          service,
          message,
          status: "new",
          createdAt: serverTimestamp()
        };

        push(inquiriesRef, payload).catch((err) => {
          console.warn("[Portfolio Backend] Lead save failed:", err.message);
        });
      },
      { capture: true }
    );
  }
}