/* Brio Fitness Unisex: site behaviour. Settings live in js/config.js */
(function () {
  "use strict";

  // Opening hours (Asia/Kolkata). Sunday is closed.
  var OPEN_MIN = 5 * 60;          // 5:00 am
  var CLOSE_MIN = 22 * 60 + 30;   // 10:30 pm
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var ORDER = [1, 2, 3, 4, 5, 6, 0];

  function byId(id) { return document.getElementById(id); }

  function gymNow() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata", weekday: "long", hour: "numeric", minute: "numeric", hour12: false
    }).formatToParts(new Date());
    var get = function (t) { return parts.filter(function (p) { return p.type === t; })[0].value; };
    return {
      day: DAYS.indexOf(get("weekday")),
      minutes: (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10)
    };
  }

  function renderHours() {
    var today = gymNow().day;
    var body = byId("hours-body");
    body.innerHTML = "";
    ORDER.forEach(function (d) {
      var tr = document.createElement("tr");
      if (d === today) tr.className = "today";
      var th = document.createElement("th");
      th.scope = "row";
      th.textContent = DAYS[d];
      var td = document.createElement("td");
      td.textContent = d === 0 ? "Closed" : "5:00 am – 10:30 pm";
      tr.appendChild(th);
      tr.appendChild(td);
      body.appendChild(tr);
    });
  }

  function renderStatus() {
    var el = byId("open-status");
    var now = gymNow();
    var open = now.day !== 0 && now.minutes >= OPEN_MIN && now.minutes < CLOSE_MIN;
    var text;
    if (open) {
      text = "Open now until 10:30 pm";
    } else if (now.day === 0 || (now.day === 6 && now.minutes >= CLOSE_MIN)) {
      text = "Closed now, opens Monday at 5:00 am";
    } else {
      text = "Closed now, opens at 5:00 am";
    }
    el.className = "status " + (open ? "open" : "closed");
    el.textContent = text;
  }

  // Mobile menu
  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = byId("nav");
    function close() {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  // Highlight the menu link of the section in view
  function setupActiveLink() {
    if (!("IntersectionObserver" in window)) return;
    var links = document.querySelectorAll('.nav a[href^="#"]:not(.btn)');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id); });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    links.forEach(function (a) {
      var section = document.querySelector(a.getAttribute("href"));
      if (section) observer.observe(section);
    });
  }

  // Reveal a section and its menu link once it has real content
  function showSection(id) {
    byId(id).hidden = false;
    var link = document.querySelector('[data-for="' + id + '"]');
    if (link) link.hidden = false;
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  // Features, services, products, pricing, testimonials and FAQ come from config.js
  function renderOptionalSections(cfg) {
    function fill(id, items, build) {
      if (!items || !items.length) return;
      var host = byId(id === "faq" ? "faq-list" : id + "-grid");
      items.forEach(function (item) { host.appendChild(build(item)); });
      showSection(id);
    }
    function simpleCard(s) {
      var c = el("article", "card");
      c.appendChild(el("h3", "", s.title));
      c.appendChild(el("p", "", s.text || ""));
      return c;
    }
    fill("features", cfg.features, simpleCard);
    fill("services", cfg.services, simpleCard);
    fill("products", cfg.products, function (p) {
      var c = el("article", "card");
      c.appendChild(el("h3", "", p.name));
      if (p.text) c.appendChild(el("p", "", p.text));
      if (p.price) c.appendChild(el("p", "price", p.price));
      return c;
    });
    fill("pricing", cfg.pricing, function (p) {
      var c = el("article", "card plan");
      c.appendChild(el("h3", "", p.plan));
      c.appendChild(el("p", "price", p.price));
      var ul = el("ul");
      (p.details || []).forEach(function (d) { ul.appendChild(el("li", "", d)); });
      c.appendChild(ul);
      return c;
    });
    if (cfg.pricing && cfg.pricing.length && cfg.pricingNote) {
      byId("pricing-note").textContent = cfg.pricingNote;
    }
    fill("testimonials", cfg.testimonials, function (t) {
      var c = el("blockquote", "card quote");
      c.appendChild(el("p", "", t.text));
      c.appendChild(el("footer", "", t.name));
      return c;
    });
    fill("faq", cfg.faq, function (f) {
      var d = el("details", "faq-item");
      d.appendChild(el("summary", "", f.q));
      d.appendChild(el("p", "", f.a));
      return d;
    });
  }

  // Map, directions, WhatsApp links and optional content driven by config.js
  function setupConfigContent() {
    var cfg = window.SITE_CONFIG || (typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {});
    var q = encodeURIComponent(cfg.mapQuery || "Brio Fitness Unisex, Jalandhar");
    byId("map-frame").src = "https://www.google.com/maps?q=" + q + "&output=embed";
    byId("directions").href = "https://www.google.com/maps/search/?api=1&query=" + q;

    if (cfg.instagramUrl) {
      var ig = byId("insta-link");
      ig.href = cfg.instagramUrl;
      ig.hidden = false;
    }

    renderOptionalSections(cfg);

    if (cfg.gallery && cfg.gallery.length) {
      var grid = byId("gallery-grid");
      cfg.gallery.forEach(function (item) {
        var img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt || "Brio Fitness Unisex gym";
        img.loading = "lazy";
        img.addEventListener("error", function () { img.remove(); });
        grid.appendChild(img);
      });
      showSection("gallery");
    }

    if (cfg.whatsappNumber && /^\d{10,15}$/.test(cfg.whatsappNumber)) {
      var wa = "https://wa.me/" + cfg.whatsappNumber;
      ["hero-wa", "cta-wa", "float-wa"].forEach(function (id) {
        var a = byId(id);
        a.href = wa;
        a.target = "_blank";
        a.rel = "noopener";
      });
      byId("float-wa").hidden = false;
      byId("contact-form").hidden = false;
      setupForm(cfg.whatsappNumber);
    }
  }

  // Contact form: validate, then open WhatsApp with the message filled in
  function setupForm(waNumber) {
    var form = byId("contact-form");
    var fields = {
      name: {
        el: byId("f-name"), err: byId("e-name"),
        check: function (v) { return v.trim().length >= 2 ? "" : "Enter your name (at least 2 letters)."; }
      },
      phone: {
        el: byId("f-phone"), err: byId("e-phone"),
        check: function (v) {
          return /^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Enter a valid 10-digit Indian mobile number.";
        }
      },
      msg: {
        el: byId("f-msg"), err: byId("e-msg"),
        check: function (v) { return v.trim().length >= 5 ? "" : "Write a short message (at least 5 characters)."; }
      }
    };

    function validate(f) {
      var msg = f.check(f.el.value);
      f.err.textContent = msg;
      f.el.classList.toggle("invalid", !!msg);
      f.el.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    }
    Object.keys(fields).forEach(function (k) {
      fields[k].el.addEventListener("blur", function () { validate(fields[k]); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(fields).forEach(function (k) {
        if (!validate(fields[k]) && !firstBad) firstBad = fields[k].el;
      });
      if (firstBad) { firstBad.focus(); return; }
      var text = "Hello Brio Fitness,\nName: " + fields.name.el.value.trim() +
        "\nPhone: " + fields.phone.el.value.trim() +
        "\nAsking about: " + byId("f-topic").value +
        "\nMessage: " + fields.msg.el.value.trim();
      window.open("https://wa.me/" + waNumber + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      form.reset();
    });
  }

  byId("year").textContent = new Date().getFullYear();
  renderHours();
  renderStatus();
  setInterval(function () { renderStatus(); renderHours(); }, 60000);
  setupNav();
  setupConfigContent();
  setupActiveLink();
})();
