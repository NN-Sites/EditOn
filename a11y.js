// Accessibility menu. Loaded in the head so that saved choices apply before the page is drawn.
(() => {
  const KEY = "editon.a11y", KINDS = ["hc", "still", "rd", "lnk"], root = document.documentElement;
  let A = { size: 100, on: [] };
  try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); A = { size: Math.min(150, Math.max(90, +s.size || 100)), on: KINDS.filter(k => (s.on || []).includes(k)) }; } catch (e) {}
  const look = () => { root.style.fontSize = A.size === 100 ? "" : A.size + "%"; for (const k of KINDS) root.classList.toggle(k, A.on.includes(k)); };
  look();
  addEventListener("DOMContentLoaded", () => {
    const $ = s => document.querySelector(s), opts = [...document.querySelectorAll("#am .o")], st = $("#st"), menu = $("#am"), open = $(".ab"); let back = null;
    const show = () => { look(); $("#szl b").textContent = A.size + "%"; for (const b of opts) b.setAttribute("aria-pressed", A.on.includes(b.dataset.c)); };
    const set = n => { A = { ...A, ...n }; show(); try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) {} };
    show();
    for (const b of opts) b.onclick = () => { const c = b.dataset.c; set({ on: A.on.includes(c) ? A.on.filter(x => x !== c) : [...A.on, c] }); };
    $("#sp").onclick = () => set({ size: Math.min(150, A.size + 10) });
    $("#sm").onclick = () => set({ size: Math.max(90, A.size - 10) });
    $("#ar").onclick = () => set({ size: 100, on: [] });
    menu.addEventListener("toggle", e => open.setAttribute("aria-expanded", e.newState === "open"));
    for (const b of document.querySelectorAll("[data-st]")) b.onclick = () => { back = menu.contains(b) ? open : b; try { menu.hidePopover(); } catch (e) {} st.showModal(); };
    st.addEventListener("close", () => back && back.focus());
    $("#stx").onclick = () => st.close();
    st.addEventListener("click", e => { if (e.target === st) st.close(); });
  });
})();
