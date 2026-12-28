(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const fmtDate = (iso, opts) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", opts || { day: "numeric", month: "short", year: "numeric" });

  /* ---------- Navigation ---------- */
  function initNav() {
    const header = $(".site-header");
    const toggle = $(".nav-toggle");
    const links = $("#nav-links");

    const setOpen = (open) => {
      links.dataset.open = String(open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    };
    toggle.addEventListener("click", () => setOpen(links.dataset.open !== "true"));
    links.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && links.dataset.open === "true") { setOpen(false); toggle.focus(); } });

    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!("IntersectionObserver" in window)) return;
    const navMap = new Map($$("a", links).map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navMap.forEach((a) => a.classList.remove("active"));
        const a = navMap.get(entry.target.id);
        if (a) a.classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- TryHackMe components ---------- */
  function StatCard({ k, v, n, tone }) {
    const card = el("div", "stat" + (tone ? " " + tone : ""));
    card.append(el("span", "k", k), el("span", "v", v), el("span", "n", n));
    return card;
  }

  function initTryHackMe() {
    const t = window.THM;
    const stats = $("#thm-stats");
    if (!t || !stats) return;

    stats.replaceChildren(
      StatCard({ k: "Global rank", v: "#" + t.rank.toLocaleString("en-US"), n: "Top " + t.topPercent + "% on the profile", tone: "hl" }),
      StatCard({ k: "Rooms completed", v: String(t.roomsCompleted), n: t.badgesCount + " badges earned" }),
      StatCard({ k: "League", v: t.league, n: "Level " + t.level + " · " + t.points.toLocaleString("en-US") + " points", tone: "gold" })
    );
    $("#thm-rooms").replaceChildren(...t.appsecRooms.map((x) => el("li", "tag", x)));
    $("#thm-snapshot").textContent = fmtDate(t.snapshotDate);
  }

  /* ---------- Copy buttons ---------- */
  function initCopy() {
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.dataset.copy;
        const done = (ok) => {
          btn.textContent = ok ? "Copied" : "Select";
          setTimeout(() => { btn.textContent = "Copy"; }, 1600);
        };
        const fallback = () => {
          const target = btn.parentElement.querySelector(".v");
          const range = document.createRange();
          range.selectNodeContents(target);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          done(false);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(() => done(true), fallback);
        } else {
          fallback();
        }
      });
    });
  }

  /* ---------- Contact form ---------- */
  function initForm() {
    const form = $("#contact-form");
    if (!form) return;
    const status = $("#form-status");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const rules = {
      name: (v) => v.length >= 2 || "Enter your name.",
      email: (v) => emailRe.test(v) || "Enter a valid email address, like name@company.com.",
      subject: (v) => v.length >= 3 || "Add a short subject.",
      message: (v) => v.length >= 10 || "Write a message of at least 10 characters."
    };

    const validate = () => {
      let firstBad = null;
      Object.entries(rules).forEach(([name, rule]) => {
        const input = form.elements[name];
        const result = rule(input.value.trim());
        const err = $("#cf-" + name + "-err");
        if (result === true) {
          input.removeAttribute("aria-invalid");
          input.removeAttribute("aria-describedby");
          err.textContent = "";
        } else {
          input.setAttribute("aria-invalid", "true");
          input.setAttribute("aria-describedby", err.id);
          err.textContent = result;
          firstBad = firstBad || input;
        }
      });
      return firstBad;
    };

    const setStatus = (msg, kind) => {
      status.textContent = msg;
      status.className = "form-status" + (kind ? " " + kind : "");
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.elements._gotcha.value) return; // bot trap
      const bad = validate();
      if (bad) { bad.focus(); setStatus("Fix the highlighted fields and try again.", "bad"); return; }

      const data = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        subject: form.elements.subject.value.trim(),
        message: form.elements.message.value.trim()
      };
      const endpoint = form.dataset.endpoint;
      const submit = form.querySelector("[type=submit]");

      if (endpoint) {
        submit.disabled = true;
        setStatus("Sending…");
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data)
          });
          if (!res.ok) throw new Error(String(res.status));
          form.reset();
          setStatus("Message sent. Thanks, I'll reply by email.", "ok");
        } catch (err) {
          setStatus("The message didn't send. Email neelchauhan09@gmail.com directly instead.", "bad");
        } finally {
          submit.disabled = false;
        }
        return;
      }

      // No form service configured: hand off to the visitor's email app with everything pre-filled.
      const body = data.message + "\n\n" + data.name + "\n" + data.email;
      const href = "mailto:" + form.dataset.to + "?subject=" + encodeURIComponent(data.subject) + "&body=" + encodeURIComponent(body);
      window.location.href = href;
      setStatus("Your email app should open with this message ready to send. If it doesn't, write to neelchauhan09@gmail.com.", "ok");
    });

    form.addEventListener("input", (e) => {
      if (e.target.getAttribute("aria-invalid") === "true") validate();
    });
  }

  /* ---------- Portrait: show the photo once it loads, keep the monogram otherwise ---------- */
  function initPortrait() {
    const img = $("#portrait-img");
    if (!img) return;
    const show = () => { if (img.naturalWidth) img.classList.add("loaded"); };
    if (img.complete) show(); else img.addEventListener("load", show);
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initPortrait();
    initNav();
    initTryHackMe();
    initCopy();
    initForm();
    const y = $("#year");
    if (y) y.textContent = String(new Date().getFullYear());
  });
})();
