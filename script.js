/* ============================================================
   Abdul Rahmaan Fawzer — portfolio

   No framework and no build step, on purpose: this drops into
   Cloudflare the same way Carrel does, and it will still open in
   five years without reinstalling anything.

   TO ADD A PROJECT: copy one block in PROJECTS below and fill it
   in. Nothing else needs touching — the cards render from this
   array. Newest first.
   ============================================================ */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     THE PROJECTS
     ---------------------------------------------------------
       name    title shown on the card
       role    your part in it, in two or three words
       status  "live" | "archive" | "" (nothing)
       year    shown under the title
       blurb   one or two sentences — what it is and who for
       points  the interesting bits. Lead each with <strong>…</strong>
               and keep it to the engineering, not the adjectives.
       tags    technologies, shortest useful names
       links   { label, href, kind } — kind "live" gets the arrow
     --------------------------------------------------------- */

  var PROJECTS = [
    {
      name: "Carrel",
      role: "Design, front end, backend, infrastructure",
      status: "live",
      year: "2026",
      blurb: "A study-with-me platform built around the thing YouTube " +
             "can't give you: an environment with nothing in it trying " +
             "to win your attention. No feed, no comments, no autoplay, " +
             "no recommended rail.",
      points: [
        "<strong>Row-level security as the whole security model.</strong> Every table is gated on <code>auth.uid() = user_id</code> in Postgres, so isolation is enforced by the database rather than by remembering to filter a query.",
        "<strong>Passwordless auth</strong> — magic links and Google OAuth through Supabase. No password to leak, reset or store.",
        "<strong>Audio synthesised in the browser.</strong> The lofi and the session bell are generated with the Web Audio API against the audio clock, not <code>setTimeout</code> — so the timing holds under load and in a throttled background tab.",
        "<strong>Found and fixed a cross-account data leak</strong> by querying production and spotting a one-second write burst, then rewrote the local-storage ownership check that caused it.",
        "<strong>Offline-tolerant sync.</strong> Writes queue and retry; merges are a union, never a replace, so no device can silently delete what another one added.",
        "<strong>Migrated the live site</strong> from shared hosting to Cloudflare after a two-week outage — DNS, certificates and deployment, with no user action required."
      ],
      tags: ["Vanilla JS", "Supabase", "PostgreSQL", "RLS", "Web Audio API",
             "YouTube IFrame API", "Cloudflare Workers", "WebRTC"],
      links: [
        { label: "Visit mycarrel.org", href: "https://mycarrel.org", kind: "live" },
        { label: "Source", href: "https://github.com/abdulrahmaanfawzer-cmd/Carrel" }
      ]
    }

    /* ---- copy from here for your next project ----

    ,{
      name: "Project name",
      role: "Your part in it",
      status: "live",
      year: "2026",
      blurb: "One or two sentences. What it is, who it's for.",
      points: [
        "<strong>The hard part.</strong> What made it hard and what you did.",
        "<strong>Another one.</strong> Prefer specifics over adjectives."
      ],
      tags: ["Tech", "Tech", "Tech"],
      links: [
        { label: "Live", href: "https://example.com", kind: "live" },
        { label: "Source", href: "https://github.com/you/repo" }
      ]
    }

    ---- to here ---- */
  ];

  var STACK = [
    { title: "Languages",   items: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"] },
    { title: "Backend & data", items: ["Supabase", "PostgreSQL", "Row-level security", "Edge Functions", "REST"] },
    { title: "Platform",    items: ["Cloudflare", "Workers", "DNS & TLS", "Git", "Linux", "ffmpeg"] }
  ];

  /* ---------------------------------------------------------
     Rendering
     --------------------------------------------------------- */

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
              '<path d="M5 12h13M12 5l7 7-7 7"/></svg>';
  var CODE  = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
              '<path d="M9 18l-6-6 6-6M15 6l6 6-6 6"/></svg>';

  function badgeFor(status) {
    if (status === "live")    return '<span class="badge">Live</span>';
    if (status === "archive") return '<span class="badge archive">Archived</span>';
    return "";
  }

  function card(p) {
    var art = el("article", "project reveal");

    var left = el("div", "project-left");
    var top = el("div", "project-top",
      "<h3>" + p.name + "</h3>" +
      (p.year ? '<span class="project-role">' + p.year + "</span>" : "") +
      badgeFor(p.status));
    left.appendChild(top);
    if (p.role)  left.appendChild(el("div", "project-role", p.role));
    if (p.blurb) left.appendChild(el("p", "project-blurb", p.blurb));

    if (p.tags && p.tags.length) {
      left.appendChild(el("div", "tags",
        p.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("")));
    }

    if (p.links && p.links.length) {
      left.appendChild(el("div", "project-links",
        p.links.map(function (l) {
          return '<a class="plink" href="' + l.href + '" target="_blank" rel="noopener noreferrer">' +
                 l.label + (l.kind === "live" ? ARROW : CODE) + "</a>";
        }).join("")));
    }

    var right = el("div", "project-right");
    if (p.points && p.points.length) {
      /* The <span> matters. The <li> is a flex row so the bullet can
         sit beside the text — without a single wrapper, every text
         node and every <strong> becomes its own flex item and the
         sentence lays out in columns. */
      right.appendChild(el("ul", "project-points",
        p.points.map(function (x) { return "<li><span>" + x + "</span></li>"; }).join("")));
    }

    art.appendChild(left);
    art.appendChild(right);

    /* The light that follows the cursor across the card. Written as
       CSS custom properties so the gradient itself lives in the
       stylesheet rather than being rebuilt in JS every frame. */
    art.addEventListener("pointermove", function (e) {
      var r = art.getBoundingClientRect();
      art.style.setProperty("--mx", (e.clientX - r.left) + "px");
      art.style.setProperty("--my", (e.clientY - r.top) + "px");
    });

    return art;
  }

  var host = document.getElementById("projects");
  if (host) PROJECTS.forEach(function (p) { host.appendChild(card(p)); });

  var sg = document.getElementById("stack-grid");
  if (sg) {
    STACK.forEach(function (g) {
      var box = el("div", "stack-group reveal",
        "<h3>" + g.title + "</h3>" +
        '<div class="tags">' +
        g.items.map(function (i) { return '<span class="tag">' + i + "</span>"; }).join("") +
        "</div>");
      sg.appendChild(box);
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     Reveal on scroll

     IntersectionObserver rather than a scroll handler, so the
     browser decides when to do the work. Elements are unobserved
     once shown — a reveal that re-fires on the way back up reads
     as a bug, not an effect.
     --------------------------------------------------------- */

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    document.querySelectorAll(".reveal").forEach(function (n, i) {
      // A small stagger so a row of cards arrives in sequence
      // rather than all at once.
      n.style.transitionDelay = Math.min(i * 55, 280) + "ms";
      io.observe(n);
    });
  } else {
    // No observer, or motion turned down: show everything at once.
    document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
  }

  /* ---------------------------------------------------------
     Nav background once you've scrolled off the hero
     --------------------------------------------------------- */

  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("stuck", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     Pointer light

     Only for devices with a real pointer — on a phone there is no
     cursor to follow, and the element would just sit in a corner
     costing paint. rAF-throttled so a fast mouse can't queue up
     more style writes than the screen can show.
     --------------------------------------------------------- */

  var fine = window.matchMedia("(pointer: fine)").matches;
  var spot = document.getElementById("spot");

  if (fine && spot && !reduced) {
    var px = 0, py = 0, queued = false;

    window.addEventListener("pointermove", function (e) {
      px = e.clientX; py = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        spot.style.transform = "translate3d(" + px + "px," + py + "px,0) translate(-50%,-50%)";
        spot.classList.add("on");
        queued = false;
      });
    }, { passive: true });

    document.addEventListener("pointerleave", function () { spot.classList.remove("on"); });
  }

})();
