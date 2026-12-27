"use strict";

(() => {
  const cfg = window.INVITE_CONFIG;
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const ICONS = {
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
    cal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M8 3.5v3M16 3.5v3M3.5 9.5h17"/></svg>`,
    musicOn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
    musicOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/></svg>`,
    ics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
    google: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 4v5h-5"/></svg>`,
    outlook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`
  };

  const heading = (eyebrow, title) => `
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h2 class="h2">${esc(title)}</h2>
    <div class="orn" aria-hidden="true"><i></i></div>
  `;

  // Update metadata and lock scroll until cover opens
  document.title = cfg.meta.title;
  document.documentElement.classList.add("locked");

  // Render hero text
  const h = cfg.hero;
  $("#heroText").innerHTML = `
    <p class="eyebrow">${esc(h.eyebrow)}</p>
    <p class="lead">${esc(h.lead)}</p>
    <h1 class="names">
      <span>${esc(h.names[0])}</span>
      <span class="amp">&amp;</span>
      <span>${esc(h.names[1])}</span>
    </h1>
    <div class="rule" aria-hidden="true"><i></i></div>
    <p class="hero-date">${esc(h.date)}</p>
    <p class="hero-place">${esc(h.place)}</p>
  `;

  // Render sections
  const renderInvitation = () => `
    <section class="sec inv" id="invitation">
      <span class="sec-art" aria-hidden="true"></span>
      <div class="inv-in">
        <img class="divider" src="assets/images/divider-v2.webp" alt="" aria-hidden="true" />
        <blockquote class="quote-card">
          <p class="quote-text">“${esc(cfg.quote.text)}”</p>
          <footer class="quote-sign">
            ${esc(cfg.quote.signoff)}
            <strong>${esc(cfg.quote.names)}</strong>
          </footer>
        </blockquote>
        ${cfg.invitation.lines
          .map((line) => {
            if (line.kind === "label") return `<p class="label">${esc(line.text)}</p>`;
            if (line.kind === "names") return `<p class="nm">${esc(line.text)}</p>`;
            return `<p class="body">${esc(line.text)}</p>`;
          })
          .join("")}
        <img class="divider" src="assets/images/divider-v2.webp" alt="" aria-hidden="true" />
      </div>
    </section>
  `;

  const renderScratch = () => {
    const s = cfg.scratch;
    return `
      <section class="sec alt" id="save-the-date">
        <span class="sec-art" aria-hidden="true"></span>
        ${heading(s.eyebrow, s.heading)}
        <p class="p" style="margin-bottom:1.25rem">${esc(s.note)}</p>
        <div class="scratch" id="scratchCard" aria-label="Scratch to reveal the house warming date">
          <span class="k">${esc(s.kicker)}</span>
          <span class="d">${esc(s.date)}</span>
          <span class="dd">${esc(s.day)}</span>
          <span class="t">${esc(s.time)}</span>
        </div>
        <div class="btns">
          <button type="button" class="btn solid" id="saveCalBtn">${ICONS.cal}${esc(s.calendar)}</button>
        </div>
      </section>
    `;
  };

  const renderCountdown = () => {
    const c = cfg.countdown;
    const units = ["days", "hours", "minutes", "seconds"];
    return `
      <section class="sec" id="countdown">
        <span class="sec-art" aria-hidden="true"></span>
        <div class="frame">
          <img class="sprig tl" src="assets/images/sprig-v2.webp" alt="" aria-hidden="true" />
          ${heading(c.eyebrow, c.heading)}
          <div class="cd" id="cd">
            ${units.map((u) => `<div><b data-u="${u}">00</b><span>${esc(c[u])}</span></div>`).join("")}
          </div>
          <img class="sprig br" src="assets/images/sprig-v2.webp" alt="" aria-hidden="true" />
        </div>
      </section>
    `;
  };

  const renderEvents = () => {
    const ev = cfg.events;
    return `
      <section class="sec evsec" id="events">
        <span class="sec-art" aria-hidden="true"></span>
        <div class="arch-wrap">
          <div class="arch" id="eventsArch">
            ${heading(ev.eyebrow, ev.heading)}
            ${ev.items
              .map(
                (item, idx) => `
                  <article class="ev">
                    <p class="when">${esc(item.day)} · ${esc(item.date)}</p>
                    <h3>${esc(item.label)}</h3>
                    <p class="time">${esc(item.time)}</p>
                    <p class="venue">${esc(item.venue)}${item.address ? `, ${esc(item.address)}` : ""}</p>
                    ${item.note ? `<p class="note">${esc(item.note)}</p>` : ""}
                    <div class="btns">
                      ${
                        item.mapUrl
                          ? `<a class="btn light" href="${esc(item.mapUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.pin}${esc(ev.venueLabel)}</a>`
                          : ""
                      }
                      <button type="button" class="btn light" data-cal="${idx}">${ICONS.cal}${esc(ev.calendarLabel)}</button>
                    </div>
                  </article>
                `
              )
              .join("")}
            <div class="arch-end" aria-hidden="true"><i></i></div>
          </div>
          <img class="urn" src="assets/images/urn-v2.webp" alt="" aria-hidden="true" />
        </div>
      </section>
    `;
  };

  const renderClosing = () => {
    const cl = cfg.closing;
    return `
      <section class="sec closing" id="closing">
        <span class="sec-art" aria-hidden="true"></span>
        <img class="mini" src="assets/images/urn-v2.webp" alt="" aria-hidden="true" />
        <p class="dua">${esc(cl.quote)}</p>
        <p class="line">${esc(cl.line)}</p>
        <p class="cn">${esc(cl.names)}</p>
        <div class="orn" aria-hidden="true"><i></i></div>
      </section>
    `;
  };

  const renderDiya = () => {
    const d = cfg.diya;
    return `
      <section class="sec diya-sec" id="a-little-light">
        <span class="sec-art" aria-hidden="true"></span>
        <div class="light-chapter" id="lightChapter">
          <div class="light-wash" aria-hidden="true"></div>
          <div class="pencil-stars" aria-hidden="true">
            <svg viewBox="0 0 80 80"><path d="m40 2 5 28 28-12-22 22 26 12-29-2-8 28-5-28-28 12 22-22L3 28l29 2Z"/></svg>
            <svg viewBox="0 0 80 80"><path d="m40 2 5 28 28-12-22 22 26 12-29-2-8 28-5-28-28 12 22-22L3 28l29 2Z"/></svg>
          </div>
          <p class="eyebrow">${esc(d.eyebrow)}</p>
          <h2 class="light-heading">${esc(d.headingLead)}<br><em>${esc(d.headingEm)}</em></h2>
          <p class="light-copy">${esc(d.copy)}</p>
          <div class="diya-stage" id="diyaStage">
            <div class="diya-halo" aria-hidden="true"></div>
            <canvas id="diya-canvas" width="720" height="480" aria-hidden="true"></canvas>
            <div class="diya-fallback" aria-hidden="true"><span></span></div>
            <div class="flame" aria-hidden="true"><i></i></div>
            <svg class="lamp-doodle" viewBox="0 0 500 120" aria-hidden="true"><path d="M40 55q-17-25-8-40m7 39-25-7m445 6q24-17 21-32m-20 34 28-1M143 97q110 24 210-1"/></svg>
          </div>
          <button type="button" class="light-button" id="light-diya" aria-pressed="false">
            <span>${esc(d.buttonLight)}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="7" r="3.4" fill="#c9bae6"/>
              <circle cx="16.8" cy="10.5" r="3.4" fill="#b4cbe9"/>
              <circle cx="14.9" cy="16.2" r="3.4" fill="#ebc1cf"/>
              <circle cx="9.1" cy="16.2" r="3.4" fill="#c9bae6"/>
              <circle cx="7.2" cy="10.5" r="3.4" fill="#b4cbe9"/>
              <circle cx="12" cy="12" r="2.6" fill="#d9a648"/>
            </svg>
          </button>
          <p id="light-status" class="light-status" role="status">${esc(d.statusIdle)}</p>
          <p class="material-note" id="diyaMaterialNote">${esc(d.materialNote)}</p>
        </div>
      </section>
    `;
  };

  $("#sections").innerHTML = [
    renderInvitation(),
    renderScratch(),
    renderDiya(),
    renderCountdown(),
    renderEvents(),
    renderClosing()
  ].join("");

  // Section reveal observer for medallion animation
  const secObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add("sec-entered");
        secObserver.unobserve(target);
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".sec").forEach((sec) => secObserver.observe(sec));

  // Countdown timer
  const cdEl = $("#cd");
  if (cdEl) {
    const targetMs = new Date(cfg.countdown.targetIso).getTime();
    const pad = (n) => String(n).padStart(2, "0");
    const updateCd = () => {
      const diffSec = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
      const vals = {
        days: Math.floor(diffSec / 86400),
        hours: Math.floor(diffSec / 3600) % 24,
        minutes: Math.floor(diffSec / 60) % 60,
        seconds: diffSec % 60
      };
      cdEl.querySelectorAll("[data-u]").forEach((el) => {
        el.textContent = pad(vals[el.dataset.u]);
      });
    };
    updateCd();
    setInterval(updateCd, 1000);
  }

  // Petal & olive leaf burst animation (purple, blue, pink + sage olive)
  function burstPetals(originEl, count = 48) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:160;";
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const colors = [
      "#8b9a72", // olive leaf
      "#a9b89c", // soft sage
      "#c9bae6", // lavender purple
      "#b4cbe9", // powder blue
      "#ebc1cf", // blush pink
      "#d6c4ee"  // soft lilac
    ];
    const rect = originEl?.getBoundingClientRect() || { left: w / 2, top: h / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rand = (min, max) => min + Math.random() * (max - min);

    const items = Array.from({ length: count }, (_, i) => {
      const fromCard = i < count * 0.45;
      const angle = rand(-Math.PI * 0.92, -Math.PI * 0.08);
      const speed = rand(150, 340);
      return {
        t: 0,
        delay: fromCard ? 0 : rand(0, 1.4),
        life: rand(3.6, 5.6),
        x: fromCard ? cx + rand(-rect.width / 2.2, rect.width / 2.2) : rand(0, w),
        y: fromCard ? cy + rand(-rect.height / 3, rect.height / 3) : rand(-h * 0.25, -16),
        vx: fromCard ? Math.cos(angle) * speed : rand(-18, 18),
        vy: fromCard ? Math.sin(angle) * speed : rand(30, 72),
        rot: rand(0, Math.PI * 2),
        spin: rand(-1.6, 1.6),
        flip: rand(1.4, 3.0),
        phase: rand(0, Math.PI * 2),
        size: rand(7, 11.5),
        round: Math.random() < 0.55,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    });

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      let alive = 0;

      for (const p of items) {
        if (p.delay > 0) {
          p.delay -= dt;
          alive++;
          continue;
        }
        p.t += dt;
        if (p.t > p.life) continue;
        alive++;
        p.vx += (-p.vx * 1.8 + Math.sin(p.t * 1.7 + p.phase) * 52) * dt;
        p.vy += (170 - p.vy * 2.35) * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.spin * dt;
        const alpha = Math.max(0, Math.min(1, p.t / 0.25, (p.life - p.t) / 0.9)) * 0.92;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.sin(p.t * p.flip + p.phase) * 0.55 + 0.55, 1);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        if (p.round) {
          ctx.ellipse(0, 0, p.size * 0.82, p.size * 0.62, 0, 0, Math.PI * 2);
        } else {
          ctx.moveTo(0, -p.size * 1.45);
          ctx.bezierCurveTo(p.size * 0.55, -p.size * 0.6, p.size * 0.45, p.size * 0.8, 0, p.size * 1.45);
          ctx.bezierCurveTo(-p.size * 0.45, p.size * 0.8, -p.size * 0.55, -p.size * 0.6, 0, -p.size * 1.45);
        }
        ctx.fill();
        ctx.restore();
      }

      if (alive > 0) requestAnimationFrame(tick);
      else canvas.remove();
    };
    requestAnimationFrame(tick);
  }

  // Interactive Scratch-to-Reveal Card
  const scratchEl = $("#scratchCard");
  if (scratchEl) {
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-label", "Scratch to reveal the house warming date");
    canvas.setAttribute("role", "button");
    canvas.tabIndex = 0;
    scratchEl.appendChild(canvas);

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let revealed = false;
    let drawing = false;
    let lastPt = null;
    let w = 0;
    let h = 0;

    const paintFoil = () => {
      if (revealed) return;
      const rect = scratchEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";

      // Soft botanical olive-champagne foil with subtle lilac/blue/blush sheen
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#cfd4c0");
      grad.addColorStop(0.35, "#e6e3ea");
      grad.addColorStop(0.68, "#dde6ec");
      grad.addColorStop(1, "#cbd1b9");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Soft highlight shimmer band
      const sheen = ctx.createLinearGradient(0, 0, w, 0);
      sheen.addColorStop(0, "rgba(255,255,255,0)");
      sheen.addColorStop(0.5, "rgba(255,255,255,0.4)");
      sheen.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, w, h);

      // Fine sparkle dust
      ctx.fillStyle = "rgba(255,255,255,0.82)";
      const dots = Math.round((w * h) / 900);
      for (let i = 0; i < dots; i++) {
        ctx.globalAlpha = Math.random() * 0.55;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.1 + 0.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(62, 70, 44, 0.88)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${Math.max(11, Math.min(14, w / 22))}px "Cinzel", Georgia, serif`;
      if ("letterSpacing" in ctx) ctx.letterSpacing = "2px";
      ctx.fillText("SCRATCH TO REVEAL", w / 2, h / 2);
    };

    const getPt = (e) => {
      const rect = canvas.getBoundingClientRect();
      const src = e.touches ? e.touches[0] : e;
      return { x: src.clientX - rect.left, y: src.clientY - rect.top };
    };

    const erase = (a, b) => {
      const radius = Math.max(26, Math.min(48, w / 8));
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = radius;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(b.x, b.y, radius / 2, 0, Math.PI * 2);
      ctx.fill();
    };

    const clearedRatio = () => {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let clear = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 64) {
        total++;
        if (data[i] < 40) clear++;
      }
      return total ? clear / total : 0;
    };

    const finishReveal = () => {
      if (revealed) return;
      revealed = true;
      canvas.style.opacity = "0";
      canvas.style.transform = "scale(1.04)";
      canvas.style.pointerEvents = "none";
      setTimeout(() => canvas.remove(), 850);
      burstPetals(scratchEl, 52);
    };

    const onStart = (e) => {
      e.preventDefault();
      drawing = true;
      lastPt = getPt(e);
      erase(lastPt, lastPt);
    };
    const onMove = (e) => {
      if (!drawing || revealed) return;
      e.preventDefault();
      const pt = getPt(e);
      erase(lastPt, pt);
      lastPt = pt;
    };
    const onEnd = () => {
      if (!drawing || revealed) return;
      drawing = false;
      if (clearedRatio() >= 0.45) finishReveal();
    };

    canvas.addEventListener("mousedown", onStart);
    canvas.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);
    canvas.addEventListener("touchstart", onStart, { passive: false });
    canvas.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd);
    canvas.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        finishReveal();
      }
    });

    if (typeof ResizeObserver === "function") {
      new ResizeObserver(paintFoil).observe(scratchEl);
    }
    paintFoil();
  }

  // Add to Calendar modal (.ics, Google Calendar, Outlook)
  const formatCalDate = (iso) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  const buildIcs = (items) => {
    const clean = (s) =>
      String(s || "")
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Aranya House Warming//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH"
    ];
    items.forEach((ev, idx) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${formatCalDate(ev.start)}-${idx}@aarathi-housewarming`,
        `DTSTAMP:${formatCalDate(new Date().toISOString())}`,
        `DTSTART:${formatCalDate(ev.start)}`,
        `DTEND:${formatCalDate(ev.end || ev.start)}`,
        `SUMMARY:${clean(ev.title)}`,
        `LOCATION:${clean(ev.location)}`,
        `DESCRIPTION:${clean(ev.details)}`,
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  };

  const downloadIcs = (items) => {
    const blob = new Blob([buildIcs(items)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aarathi-vivek-house-warming.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const googleUrl = (ev) =>
    "https://calendar.google.com/calendar/render?" +
    new URLSearchParams({
      action: "TEMPLATE",
      text: ev.title,
      dates: `${formatCalDate(ev.start)}/${formatCalDate(ev.end || ev.start)}`,
      details: ev.details || "",
      location: ev.location || ""
    }).toString();

  const outlookUrl = (ev) =>
    "https://outlook.live.com/calendar/0/deeplink/compose?" +
    new URLSearchParams({
      path: "/calendar/action/compose",
      rru: "addevent",
      subject: ev.title,
      startdt: new Date(ev.start).toISOString(),
      enddt: new Date(ev.end || ev.start).toISOString(),
      body: ev.details || "",
      location: ev.location || ""
    }).toString();

  function openCalendarModal(items, meta = {}) {
    if (!items.length) return;
    const primary = items[0];
    const backdrop = document.createElement("div");
    backdrop.className = "wc-back";
    backdrop.innerHTML = `
      <div class="wc-dialog" role="dialog" aria-modal="true" aria-label="Add to calendar">
        <button type="button" class="wc-close" aria-label="Close">&times;</button>
        <h3 class="wc-title">${esc(meta.heading || "Add to Calendar")}</h3>
        <p class="wc-note">${esc(meta.note || "Save this celebration to your calendar.")}</p>
        <div class="wc-opts">
          <button type="button" class="wc-opt" data-ics>${ICONS.ics}<span>Apple / Other Calendar<small>Download .ics file</small></span></button>
          <a class="wc-opt" target="_blank" rel="noopener noreferrer" href="${esc(googleUrl(primary))}">${ICONS.google}<span>Google Calendar</span></a>
          <a class="wc-opt" target="_blank" rel="noopener noreferrer" href="${esc(outlookUrl(primary))}">${ICONS.outlook}<span>Outlook Calendar</span></a>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const close = () => {
      backdrop.classList.remove("wc-on");
      document.removeEventListener("keydown", onKey);
      setTimeout(() => backdrop.remove(), 260);
    };
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.closest(".wc-close")) return close();
      if (e.target.closest("[data-ics]")) {
        downloadIcs(items);
        close();
      } else if (e.target.closest("a.wc-opt")) {
        setTimeout(close, 80);
      }
    });
    requestAnimationFrame(() => backdrop.classList.add("wc-on"));
  }

  $("#saveCalBtn")?.addEventListener("click", () => {
    const s = cfg.scratch;
    openCalendarModal(
      [{ title: s.kicker, start: s.start, end: s.end, location: s.location, details: cfg.quote.text }],
      { heading: s.heading, note: `${s.day}, ${s.date} · ${s.time}` }
    );
  });

  document.querySelectorAll("[data-cal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = cfg.events.items[Number(btn.dataset.cal)];
      if (!item) return;
      openCalendarModal(
        [
          {
            title: `${item.label} — ${cfg.closing.names}`,
            start: item.start,
            end: item.end,
            location: [item.venue, item.address].filter(Boolean).join(", "),
            details: item.note || cfg.quote.text
          }
        ],
        { heading: item.label, note: `${item.day}, ${item.date} · ${item.time}` }
      );
    });
  });

  // Interactive 3D Sculpted Clay Diya (Yaadein)
  (() => {
    const canvas = $("#diya-canvas");
    const stage = $("#diyaStage");
    const card = $("#lightChapter");
    const btn = $("#light-diya");
    const status = $("#light-status");
    const note = $("#diyaMaterialNote");
    if (!canvas || !stage || !card || !btn) return;

    const d = cfg.diya;
    const reducedMedia = matchMedia("(prefers-reduced-motion: reduce)");
    let diya = null;
    let lit = false;

    try {
      if (typeof window.initDiya === "function") {
        diya = window.initDiya(canvas, { isReduced: () => reducedMedia.matches });
      }
    } catch (_) {
      diya = null;
    }

    if (diya) {
      stage.classList.add("webgl-ready");
    } else {
      canvas.hidden = true;
      if (note) note.textContent = d.fallbackNote;
    }

    canvas.addEventListener("webglcontextlost", () => stage.classList.remove("webgl-ready"));
    canvas.addEventListener("webglcontextrestored", () => {
      if (diya) stage.classList.add("webgl-ready");
    });

    const toggleDiya = () => {
      lit = !lit;
      card.classList.toggle("is-lit", lit);
      btn.setAttribute("aria-pressed", String(lit));
      btn.querySelector("span").textContent = lit ? d.buttonPutOut : d.buttonLight;
      if (status) status.textContent = lit ? d.statusLit : d.statusIdle;
      diya?.setLit(lit);
      if (lit) burstPetals(stage, 28);
    };

    btn.addEventListener("click", toggleDiya);
    stage.addEventListener("click", toggleDiya);
    stage.style.cursor = "pointer";
  })();

  // Scroll-linked floral cursor inside the arched Events card
  (function initTimelineFloral() {
    const arch = $("#eventsArch");
    if (!arch) return;
    const events = arch.querySelectorAll(".ev");
    if (!events.length) return;

    const progressEl = document.createElement("div");
    progressEl.className = "timeline-floral-progress";
    progressEl.setAttribute("aria-hidden", "true");
    arch.prepend(progressEl);

    const cursorEl = document.createElement("div");
    cursorEl.className = "timeline-floral-cursor";
    cursorEl.setAttribute("aria-hidden", "true");
    cursorEl.innerHTML = `
      <div class="timeline-floral-aura"></div>
      <div class="timeline-floral-wrapper">
        <img src="assets/images/timeline-floral.svg" alt="" class="timeline-floral-img" />
      </div>
    `;
    arch.appendChild(cursorEl);
    const wrapperEl = cursorEl.querySelector(".timeline-floral-wrapper");

    let firstDotY = 80;
    let distance = 1;
    let inView = false;

    const measure = () => {
      const list = arch.querySelectorAll(".ev");
      if (!list.length) return;
      firstDotY = list[0].offsetTop + 20;
      const lastDotY = list[list.length - 1].offsetTop + list[list.length - 1].offsetHeight - 20;
      distance = Math.max(1, lastDotY - firstDotY);
    };
    measure();
    window.addEventListener("resize", measure, { passive: true });

    let currentY = firstDotY;
    let targetY = firstDotY;
    let currentScale = 0.82;
    let currentRot = 0;
    let lastScrollY = window.scrollY;
    let velocity = 0;
    let ticking = false;

    const updateFrame = () => {
      velocity *= 0.88;
      if (velocity < 0.01) velocity = 0;
      currentY += (targetY - currentY) * 0.12;

      progressEl.style.top = `${firstDotY}px`;
      progressEl.style.height = `${Math.max(0, currentY - firstDotY)}px`;

      let nearMilestone = false;
      arch.querySelectorAll(".ev").forEach((ev) => {
        const dotY = ev.offsetTop + ev.offsetHeight / 2;
        if (Math.abs(currentY - dotY) < ev.offsetHeight * 0.4) {
          nearMilestone = true;
          ev.classList.add("is-bloomed");
        } else {
          ev.classList.remove("is-bloomed");
        }
      });

      const targetScale = 0.8 + Math.min(0.4, velocity * 0.05) + (nearMilestone ? 0.3 : 0);
      currentScale += (targetScale - currentScale) * 0.1;
      const targetRot = (currentY - firstDotY) * 0.24 + velocity * 1.5;
      currentRot += (targetRot - currentRot) * 0.08;

      cursorEl.style.top = `${currentY}px`;
      wrapperEl.style.transform = `scale(${currentScale.toFixed(3)}) rotate(${currentRot.toFixed(2)}deg)`;

      if (inView && (Math.abs(targetY - currentY) > 0.1 || Math.abs(targetScale - currentScale) > 0.005 || velocity > 0.02)) {
        requestAnimationFrame(updateFrame);
      } else {
        ticking = false;
      }
    };

    const onScroll = () => {
      const sy = window.scrollY;
      velocity = Math.min(velocity + Math.abs(sy - lastScrollY) * 0.12, 10);
      lastScrollY = sy;

      const winH = window.innerHeight;
      const rect = arch.getBoundingClientRect();
      const startTrigger = winH * 0.65;
      const endTrigger = winH * 0.35;
      const p = Math.max(0, Math.min(1, (startTrigger - rect.top) / (rect.height + (startTrigger - endTrigger) * 0.4)));
      targetY = firstDotY + p * distance;

      if (!ticking && inView) {
        ticking = true;
        requestAnimationFrame(updateFrame);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
          cursorEl.classList.toggle("is-active", inView);
          progressEl.classList.toggle("is-active", inView);
          if (inView) onScroll();
        });
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    io.observe(arch.closest(".evsec") || arch);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  })();

  // Background Music Controller
  const audio = $("#music");
  const musicBtn = $("#musicBtn");
  audio.src = cfg.music.src;
  const syncMusicBtn = () => {
    musicBtn.innerHTML = audio.paused ? ICONS.musicOff : ICONS.musicOn;
    musicBtn.setAttribute("aria-label", audio.paused ? cfg.music.playAria : cfg.music.pauseAria);
  };
  audio.addEventListener("play", syncMusicBtn);
  audio.addEventListener("pause", syncMusicBtn);
  musicBtn.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });
  syncMusicBtn();

  // Opening Wax-Seal Envelope Cover
  const cover = $("#cover");
  const video = $("#envVideo");
  const skipBtn = $("#skip");
  $("#coverHint").innerHTML = `<span>${esc(cfg.cover.hint)}</span>`;
  skipBtn.textContent = `${cfg.cover.skip} ›`;

  let opened = false;
  let finished = false;

  const startMusic = () => {
    audio.volume = 0.55;
    audio.play().catch(() => {});
  };

  const revealPage = () => {
    if (finished) return;
    finished = true;
    document.documentElement.classList.remove("locked");
    window.scrollTo(0, 0);
    document.body.classList.add("go");
    musicBtn.hidden = false;
    cover.classList.add("gone");
    setTimeout(() => cover.remove(), 700);
  };

  const openEnvelope = () => {
    if (opened) return;
    opened = true;
    startMusic();
    cover.classList.add("opening");
    if (video.currentTime > 0.01) {
      try { video.currentTime = 0; } catch (_) {}
    }
    video.play().catch(revealPage);
    setTimeout(revealPage, 7000);
  };

  video.addEventListener("timeupdate", () => {
    if (opened && video.currentTime >= 5.1) revealPage();
  });
  video.addEventListener("ended", revealPage);
  cover.addEventListener("click", openEnvelope);
  cover.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });
  skipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    opened = true;
    startMusic();
    revealPage();
  });
})();
