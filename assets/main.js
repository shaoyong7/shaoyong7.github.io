(function () {
  "use strict";
  var D = window.SITE;
  var page = document.body.getAttribute("data-page");

  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var ICONS = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3,7 12,13 21,7"/>',
    scholar: '<polygon points="22,10 12,5 2,10 12,15"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    github:
      '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin:
      '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  };
  function icon(n) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + "</svg>";
  }

  /* ---------- theme ---------- */
  function currentTheme() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  /* ---------- sidebar ---------- */
  var NAV = [["home", "index.html", "Home"], ["research", "research.html", "Research"], ["cv", "cv.html", "CV"], ["about", "about.html", "About"]];

  function buildSidebar() {
    var nav = NAV.map(function (n) {
      var cur = n[0] === page;
      return '<a href="' + n[1] + '"' + (cur ? ' aria-current="page"' : "") + ">" + n[2] + "</a>";
    }).join("");

    var social = [
      ["mail", "Email", "#"],
      ["scholar", "Google Scholar", D.links.scholar],
      ["github", "GitHub", D.links.github],
      ["linkedin", "LinkedIn", D.links.linkedin],
    ].map(function (s) {
      var ext = s[0] === "mail" ? ' id="mail-link"' : ' target="_blank" rel="noopener"';
      return '<a href="' + s[2] + '" data-label="' + s[1] + '" aria-label="' + s[1] + '"' + ext + ">" + icon(s[0]) + "</a>";
    }).join("");

    var home = page === "home";
    var html =
      '<img class="portrait" src="assets/profile.jpg" width="880" height="1100" alt="Photo of ' + esc(D.name) + '">' +
      '<div class="who"><h1>' + esc(D.name) + "</h1>" +
      '<p class="role">' + esc(D.role) + "<br>" + esc(D.affiliation) + "</p>" +
      '<span class="status">' + esc(D.location) + "</span></div>" +
      '<div class="social">' + social + "</div>" +
      '<nav class="nav" aria-label="Main">' + nav + "</nav>" +
      '<button class="theme-toggle" type="button" aria-label="Toggle dark mode"></button>';
    var side = document.getElementById("sidebar");
    side.innerHTML = html;

    var mail = document.getElementById("mail-link");
    mail.href = "mailto:" + D.email.user + "@" + D.email.domain;

    var btn = side.querySelector(".theme-toggle");
    function paint() {
      var dark = currentTheme() === "dark";
      btn.innerHTML = icon(dark ? "sun" : "moon") + "<span>" + (dark ? "Light" : "Dark") + "</span>";
    }
    paint();
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      paint();
    });
  }

  /* ---------- renderers ---------- */
  function authorsHtml(p) {
    function fmt(a) {
      return a.replace(/\*/g, "").trim() === D.me ? "<strong>" + esc(a) + "</strong>" : esc(a);
    }
    var full = p.authors.map(fmt).join(", ");
    if (!p.collapse) return '<div class="authors">' + full + "</div>";
    var a = p.authors, me = a.findIndex(function (x) { return x.replace(/\*/g, "").trim() === D.me; });
    var short = a.slice(0, 3).map(fmt).join(", ") + ", &hellip;, " + fmt(a[me]) + ", &hellip;, " + a.slice(-3).map(fmt).join(", ");
    return (
      '<div class="authors" data-full="' + esc(full) + '" data-short="' + esc(short) + '">' +
      '<span class="alist">' + short + '</span> <button type="button" aria-expanded="false">all ' + a.length + " authors</button></div>"
    );
  }

  function pubHtml(p) {
    var venues = p.venues.map(function (v) {
      var cls = "badge" + (v.strong ? " theme-" + p.theme : "");
      var t = v.title ? ' title="' + esc(v.title) + '"' : "";
      var h = '<span class="' + cls + '"' + t + ">" + esc(v.label) + "</span>";
      if (v.note) h += '<span class="badge oral">' + esc(v.note) + "</span>";
      return h;
    }).join("");
    var links = p.links.map(function (l) {
      return '<a href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
    }).join("");
    var main = p.links[0].url;
    return (
      '<article class="pub reveal" data-theme-id="' + p.theme + '">' +
      '<a class="thumb" href="' + main + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="' + p.figure + '" alt="' + esc(p.figureAlt) + '" loading="lazy"></a>' +
      "<div><div class=\"venues\">" + venues + "</div>" +
      '<h3><a href="' + main + '" target="_blank" rel="noopener">' + esc(p.title) + "</a></h3>" +
      authorsHtml(p) +
      '<p class="summary">' + esc(p.summary) + "</p>" +
      (p.note ? '<p class="note">' + esc(p.note) + "</p>" : "") +
      '<div class="linkrow">' + links + "</div></div></article>"
    );
  }

  function wireAuthors(root) {
    root.querySelectorAll(".authors[data-full]").forEach(function (box) {
      var btn = box.querySelector("button"), list = box.querySelector(".alist");
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        list.innerHTML = open ? box.dataset.short : box.dataset.full;
        btn.textContent = open ? btn.dataset.label : "show fewer";
        btn.setAttribute("aria-expanded", String(!open));
      });
      btn.dataset.label = btn.textContent;
    });
  }

  function fill(id, html) {
    var n = document.getElementById(id);
    if (n) n.innerHTML = html;
    return n;
  }

  function render() {
    // shared
    var bioEl = document.getElementById("bio");
    if (bioEl) {
      var n = parseInt(bioEl.getAttribute("data-count") || D.bio.length, 10);
      var paras = D.bio.slice(0, n).map(function (p) { return "<p>" + p + "</p>"; });
      bioEl.innerHTML = paras.join("");
    }
    fill("interest", "<p>" + esc(D.interest) + "</p>");
    fill("news-list", D.news.map(function (n) {
      return '<li class="reveal"><time>' + esc(n.date) + "</time><span>" + n.html + "</span></li>";
    }).join(""));
    fill("research-interest", esc(D.researchLine || D.interest));
    fill("facts-list", (D.facts || []).map(function (f) {
      var sub = f.sub ? "<ul>" + f.sub.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : "";
      return '<li class="reveal">' + f.html + sub + "</li>";
    }).join(""));
    fill("updated", "Last updated " + esc(D.updated) + ".");
    fill("beyond-text", esc(D.beyond));
    fill("education-list", (D.education || []).map(function (e) {
      return '<li class="reveal"><time>' + esc(e.date) + "</time><span><b>" + esc(e.what) + "</b><br>" + esc(e.where) +
        (e.note ? '<br><span class="sub">' + esc(e.note) + "</span>" : "") + "</span></li>";
    }).join(""));
    var addr = D.email.user + "@" + D.email.domain;
    fill("contact-list", [
      ["Email", '<a href="mailto:' + addr + '">' + addr + "</a>"],
      ["Google Scholar", '<a href="' + D.links.scholar + '" target="_blank" rel="noopener">Profile</a>'],
      ["GitHub", '<a href="' + D.links.github + '" target="_blank" rel="noopener">shaoyong7</a>'],
      ["LinkedIn", '<a href="' + D.links.linkedin + '" target="_blank" rel="noopener">Ong Shao Yong</a>'],
    ].map(function (c) { return '<li class="reveal"><span class="k">' + c[0] + "</span><span>" + c[1] + "</span></li>"; }).join(""));

    // home: selected pubs
    fill("selected-pubs", D.publications.filter(function (p) { return p.featured; }).map(function (p) {
      var v = p.venues[0];
      return '<li class="reveal"><span class="badge theme-' + p.theme + '">' + esc(v.label) + '</span>' +
        '<a href="' + p.links[0].url + '" target="_blank" rel="noopener">' + esc(p.title) + "</a></li>";
    }).join(""));

    // research page
    var all = document.getElementById("all-pubs");
    if (all) {
      var years = {};
      D.publications.forEach(function (p) { (years[p.year] = years[p.year] || []).push(p); });
      all.innerHTML = Object.keys(years).sort(function (a, b) { return b - a; }).map(function (y) {
        return '<div class="year-group"><div class="year-label">' + y + '</div><div class="pubs">' + years[y].map(pubHtml).join("") + "</div></div>";
      }).join("");
      wireAuthors(all);

    }
    fill("awards-list", D.awards.map(function (a) {
      return '<li class="reveal"><b>' + esc(a.what) + "</b><span>" + esc(a.where) + "</span></li>";
    }).join(""));
  }

  /* ---------- motion: reveal on scroll ---------- */
  function motion() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (i) { i.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { threshold: 0.08 });
      items.forEach(function (i) { io.observe(i); });
    }

  }

  buildSidebar();
  render();
  motion();
})();
