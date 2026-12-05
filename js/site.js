/*
  Cozy Noodles & Rice concept. Plain JavaScript, no framework, no build step.
  Hash routing (#/menu, #/order ...), menu rendering from js/data.js, an order tray,
  demo forms that save to localStorage, a demo staff inbox at #/admin, and the About panel.
*/
(function () {
  "use strict";

  var C = window.COZY || { menu: [], hours: { open: 660, close: 1245 }, links: {} };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var TRAY_KEY = "cozy-concept-tray";
  var INBOX_KEY = "cozy-concept-inbox";
  var ROUTES = ["home", "menu", "order", "groups", "story", "visit", "admin"];
  var TITLES = {
    home: "Cozy Noodles & Rice website concept",
    menu: "Menu | Cozy Noodles & Rice concept",
    order: "Your order | Cozy Noodles & Rice concept",
    groups: "Groups and catering | Cozy Noodles & Rice concept",
    story: "Story | Cozy Noodles & Rice concept",
    visit: "Visit | Cozy Noodles & Rice concept",
    admin: "Staff inbox (demo) | Cozy Noodles & Rice concept"
  };

  document.documentElement.classList.add("js");

  /* ---------- storage, always guarded ---------- */
  function load(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked: keep working in memory */ }
  }
  var tray = load(TRAY_KEY, []);
  var inbox = load(INBOX_KEY, []);
  if (!Array.isArray(tray)) tray = [];
  if (!Array.isArray(inbox)) inbox = [];

  /* ---------- helpers ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function money(n) { return "$" + Number(n).toFixed(2); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 2200);
  }

  /* ---------- flatten the menu ---------- */
  var ITEMS = {};
  C.menu.forEach(function (sec) {
    sec.items = sec.items.map(function (row) {
      var item = { id: sec.id + "--" + slug(row[0]), name: row[0], desc: row[1] || "", price: row[2], tags: (row[3] || "").split(" ").filter(Boolean), section: sec.id };
      ITEMS[item.id] = item;
      return item;
    });
  });

  /* ---------- tray ---------- */
  function trayQty(id) {
    for (var i = 0; i < tray.length; i++) if (tray[i].id === id) return tray[i].qty;
    return 0;
  }
  function trayCount() { return tray.reduce(function (n, r) { return n + r.qty; }, 0); }
  function traySum() { return tray.reduce(function (n, r) { return n + r.qty * r.price; }, 0); }
  function setQty(id, qty) {
    var found = false;
    tray = tray.filter(function (r) {
      if (r.id !== id) return true;
      found = true;
      r.qty = qty;
      return qty > 0;
    });
    if (!found && qty > 0 && ITEMS[id]) tray.push({ id: id, name: ITEMS[id].name, price: ITEMS[id].price, qty: qty });
    save(TRAY_KEY, tray);
    renderTray();
    syncAddButtons();
  }
  function addItem(id) {
    if (!ITEMS[id]) return;
    setQty(id, trayQty(id) + 1);
    toast(ITEMS[id].name + " added to your order");
  }

  function syncAddButtons() {
    $$("[data-add]").forEach(function (b) {
      var q = trayQty(b.getAttribute("data-add"));
      var name = ITEMS[b.getAttribute("data-add")] ? ITEMS[b.getAttribute("data-add")].name : "item";
      b.textContent = q ? "Add (" + q + ")" : "Add";
      b.classList.toggle("is-added", q > 0);
      b.setAttribute("aria-label", q ? "Add another " + name + ", " + q + " in your order" : "Add " + name + " to your order");
    });
    var n = trayCount();
    $$("[data-tray-count]").forEach(function (c) { c.textContent = n; c.hidden = n === 0; });
    $$("[data-tray-label]").forEach(function (c) { c.textContent = n ? n + (n === 1 ? " item, " : " items, ") + money(traySum()) : "Start a tray"; });
  }

  function methodValue() {
    var d = $("#order-method-delivery");
    return d && d.checked ? "Delivery" : "Pickup";
  }

  function renderTray() {
    var list = $("#tray-list");
    if (!list) return;
    list.textContent = "";
    tray.forEach(function (r) {
      var li = el("li");
      var left = el("div");
      left.appendChild(el("div", "tray__name", r.name));
      left.appendChild(el("div", "tray__each", money(r.price) + " each"));
      li.appendChild(left);
      li.appendChild(el("div", "tray__line", money(r.price * r.qty)));
      var st = el("div", "stepper");
      var minus = el("button", null, "-"); minus.type = "button"; minus.setAttribute("aria-label", "One fewer " + r.name);
      var out = el("output", null, String(r.qty)); out.setAttribute("aria-label", "Quantity");
      var plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", "One more " + r.name);
      var rem = el("button", "remove", "Remove"); rem.type = "button"; rem.setAttribute("aria-label", "Remove " + r.name);
      minus.addEventListener("click", function () { setQty(r.id, r.qty - 1); });
      plus.addEventListener("click", function () { setQty(r.id, r.qty + 1); });
      rem.addEventListener("click", function () { setQty(r.id, 0); });
      st.appendChild(minus); st.appendChild(out); st.appendChild(plus); st.appendChild(rem);
      li.appendChild(st);
      list.appendChild(li);
    });
    var has = tray.length > 0;
    $("#tray-empty").hidden = has;
    $("#tray-total").hidden = !has;
    $("#tray-sum").textContent = money(traySum());
    var deal = $("#tray-deal");
    var d = C.pickupDeal;
    if (deal && d && has && methodValue() === "Pickup") {
      var gap = d.threshold - traySum();
      deal.hidden = false;
      deal.textContent = gap > 0
        ? "Add " + money(gap) + " more for " + d.reward + " on pickup."
        : "This pickup order qualifies for " + d.reward + ".";
    } else if (deal) {
      deal.hidden = true;
    }
  }

  /* ---------- menu rendering ---------- */
  function itemRow(item) {
    var li = el("li", "item");
    li.setAttribute("data-search", (item.name + " " + item.desc).toLowerCase());
    var name = el("div", "item__name", item.name);
    item.tags.forEach(function (t) {
      var label = t === "loved" ? "Most loved" : t === "new" ? "New" : "Spicy";
      name.appendChild(el("span", "tag tag--" + t, label));
    });
    li.appendChild(name);
    var side = el("div", "item__side");
    side.appendChild(el("span", "item__price", money(item.price)));
    var b = el("button", "add", "Add"); b.type = "button"; b.setAttribute("data-add", item.id);
    side.appendChild(b);
    li.appendChild(side);
    if (item.desc) li.appendChild(el("p", "item__desc", item.desc));
    return li;
  }

  function renderMenu() {
    var body = $("#menu-body"), chips = $("#menu-chips");
    if (!body || !chips) return;
    C.menu.forEach(function (sec) {
      var chip = el("button", null, sec.title); chip.type = "button"; chip.setAttribute("data-chip", sec.id);
      chips.appendChild(chip);
      var s = el("section", "menu-sec" + (sec.id === "ballpark" ? " menu-sec--board" : ""));
      s.id = "menu-" + sec.id;
      s.setAttribute("aria-labelledby", "menu-h-" + sec.id);
      var head = el("div", "menu-sec__head");
      var h = el("h2", null, sec.title); h.id = "menu-h-" + sec.id; h.tabIndex = -1;
      head.appendChild(h);
      if (sec.blurb) head.appendChild(el("p", null, sec.blurb));
      s.appendChild(head);
      var ul = el("ul", "items");
      sec.items.forEach(function (it) { ul.appendChild(itemRow(it)); });
      s.appendChild(ul);
      body.appendChild(s);
    });
    chips.addEventListener("click", function (e) {
      var b = e.target.closest("[data-chip]");
      if (b) jumpToSection(b.getAttribute("data-chip"));
    });
    var search = $("#menu-search");
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var any = false;
      $$(".menu-sec", body).forEach(function (s) {
        var shown = 0;
        $$(".item", s).forEach(function (li) {
          var hit = !q || li.getAttribute("data-search").indexOf(q) !== -1;
          li.hidden = !hit;
          if (hit) shown++;
        });
        s.hidden = shown === 0;
        if (shown) any = true;
      });
      $("#menu-empty").hidden = any;
    });
  }

  function jumpToSection(id) {
    var h = $("#menu-h-" + id);
    if (!h) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    h.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    h.focus({ preventScroll: true });
  }

  function renderHomeLists() {
    var loved = $("[data-loved-list]");
    if (loved) {
      ["appetizers--crab-rangoon", "noodles--pad-thai", "noodles--pad-see-eiw", "noodles--pad-kee-mao-drunken-noodles", "entrees--cozy-orange-chicken", "drinks--thai-matcha-boba-milk-tea"]
        .forEach(function (id) { if (ITEMS[id]) loved.appendChild(itemRow(ITEMS[id])); });
    }
    var board = $("[data-board-teaser]");
    if (board) {
      ["ballpark--wrigley-forever", "ballpark--it-s-gonna-happen-again", "ballpark--addison-red-line", "ballpark--rookie-of-the-year", "ballpark--happy-bleachers"]
        .forEach(function (id) {
          var it = ITEMS[id];
          if (!it) return;
          var li = el("li");
          li.appendChild(el("span", "board__name", it.name));
          li.appendChild(el("span", "board__what", it.desc));
          var side = el("span", "board__side");
          side.appendChild(el("span", "board__price", money(it.price)));
          var b = el("button", "add", "Add"); b.type = "button"; b.setAttribute("data-add", it.id);
          side.appendChild(b);
          li.appendChild(side);
          board.appendChild(li);
        });
    }
  }

  /* ---------- open or closed, from posted hours, Chicago time ---------- */
  function openStatus() {
    var mins;
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
      var h = 0, m = 0;
      parts.forEach(function (p) { if (p.type === "hour") h = Number(p.value) % 24; if (p.type === "minute") m = Number(p.value); });
      mins = h * 60 + m;
    } catch (e) { return; }
    var H = C.hours, open = mins >= H.open && mins < H.close;
    var text = open ? "Open now until " + H.closeLabel
      : mins < H.open ? "Closed now. Opens today at " + H.openLabel + "."
      : "Closed now. Opens tomorrow at " + H.openLabel + ".";
    $$("[data-open-status]").forEach(function (n) {
      n.textContent = text;
      n.classList.toggle("is-open", open);
      n.classList.toggle("is-closed", !open);
    });
  }

  /* ---------- router ---------- */
  function parseRoute() {
    var h = (location.hash || "").replace(/^#\/?/, "").split(/[/?]/)[0].toLowerCase();
    if (!h) return "home";
    return ROUTES.indexOf(h) !== -1 ? h : null;
  }
  var current = null;
  function show(route, opts) {
    if (!route) return;
    var changed = route !== current;
    current = route;
    $$("[data-route]").forEach(function (s) { s.classList.toggle("is-active", s.getAttribute("data-route") === route); });
    $$("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === route) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = TITLES[route] || TITLES.home;
    closeNav();
    if (route === "admin") renderInbox();
    if (route === "order") renderTray();
    if (changed && !(opts && opts.initial)) {
      window.scrollTo(0, 0);
      var h1 = $('[data-route="' + route + '"] h1');
      if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
    }
  }
  window.addEventListener("hashchange", function () {
    var r = parseRoute();
    if (r) show(r);
  });

  /* ---------- nav toggle ---------- */
  var navBtn = $("#nav-toggle"), nav = $("#site-nav");
  function closeNav() {
    if (!navBtn || !nav) return;
    nav.classList.remove("is-open");
    navBtn.setAttribute("aria-expanded", "false");
  }
  if (navBtn && nav) {
    navBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- global clicks ---------- */
  document.addEventListener("click", function (e) {
    var add = e.target.closest("[data-add]");
    if (add) { addItem(add.getAttribute("data-add")); return; }
    var m = e.target.closest("[data-set-method]");
    if (m) {
      var radio = $("#order-method-" + m.getAttribute("data-set-method"));
      if (radio) { radio.checked = true; methodChanged(); }
    }
    var j = e.target.closest("[data-jump]");
    if (j) {
      var id = j.getAttribute("data-jump");
      setTimeout(function () { jumpToSection(id); }, 60);
    }
  });
  var skip = $("#skip-link");
  if (skip) skip.addEventListener("click", function (e) { e.preventDefault(); $("#main").focus(); });

  /* ---------- inbox ---------- */
  function pushInbox(entry) {
    entry.id = "r" + Date.now().toString(36) + Math.floor(Math.random() * 1000);
    entry.at = new Date().toISOString();
    entry.done = false;
    inbox.unshift(entry);
    save(INBOX_KEY, inbox);
  }
  function fmtWhen(iso) {
    try { return new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; }
  }
  function renderInbox() {
    var list = $("#admin-list");
    if (!list) return;
    list.textContent = "";
    $("#admin-empty").hidden = inbox.length > 0;
    inbox.forEach(function (r) {
      var li = el("li", r.done ? "is-done" : "");
      var top = el("div", "inbox__top");
      var left = el("span");
      left.appendChild(el("span", "inbox__type", r.type));
      if (r.sample) { left.appendChild(document.createTextNode(" ")); left.appendChild(el("span", "inbox__type inbox__type--sample", "Sample")); }
      top.appendChild(left);
      top.appendChild(el("span", "inbox__when", fmtWhen(r.at) + (r.done ? " · handled" : "")));
      li.appendChild(top);
      li.appendChild(el("div", "inbox__who", r.who));
      li.appendChild(el("div", "inbox__body", r.body));
      var row = el("div", "btnrow");
      var done = el("button", "btn", r.done ? "Mark as open" : "Mark as handled"); done.type = "button";
      done.addEventListener("click", function () { r.done = !r.done; save(INBOX_KEY, inbox); renderInbox(); });
      var del = el("button", "btn", "Delete"); del.type = "button";
      del.addEventListener("click", function () { inbox = inbox.filter(function (x) { return x.id !== r.id; }); save(INBOX_KEY, inbox); renderInbox(); });
      row.appendChild(done); row.appendChild(del);
      li.appendChild(row);
      list.appendChild(li);
    });
  }
  function wireAdmin() {
    var sample = $("#admin-sample"), clear = $("#admin-clear"), confirm = $("#admin-confirm");
    if (!sample) return;
    sample.addEventListener("click", function () {
      pushInbox({ type: "Note", who: "Sample guest, sample@example.com", body: "Do you have room for a stroller at the table?", sample: true });
      pushInbox({ type: "Group request", who: "Sample guest, 555-0100", body: "Saturday at 6:00 PM, 10 people\nBirthday dinner before the game.", sample: true });
      pushInbox({ type: "Order", who: "Sample guest, 555-0100", body: "Pickup, as soon as it is ready\n2 x Pad Thai\n1 x Crab Rangoon\n1 x Thai Iced Tea\nEstimated subtotal $41.60", sample: true });
      renderInbox();
      toast("Three sample entries added");
    });
    clear.addEventListener("click", function () { confirm.hidden = false; $("#admin-clear-yes").focus(); });
    $("#admin-clear-no").addEventListener("click", function () { confirm.hidden = true; clear.focus(); });
    $("#admin-clear-yes").addEventListener("click", function () {
      inbox = []; save(INBOX_KEY, inbox); confirm.hidden = true; renderInbox(); toast("Inbox cleared");
    });
  }

  /* ---------- forms (all demos) ---------- */
  function val(id) { var n = $("#" + id); return n ? n.value.trim() : ""; }
  function fail(errId, msg, focusId) {
    var e = $("#" + errId);
    e.textContent = msg; e.hidden = false;
    var f = $("#" + focusId); if (f) f.focus();
    return false;
  }
  function methodChanged() {
    var delivery = methodValue() === "Delivery";
    $("#order-address-field").hidden = !delivery;
    renderTray();
  }

  function wireForms() {
    var order = $("#order-form");
    if (order) {
      $$('input[name="method"]', order).forEach(function (r) { r.addEventListener("change", methodChanged); });
      order.addEventListener("submit", function (e) {
        e.preventDefault();
        $("#order-error").hidden = true;
        if (!tray.length) return fail("order-error", "Your tray is empty. Add a dish from the menu first.", "order-name");
        if (!val("order-name")) return fail("order-error", "Add a name for the order.", "order-name");
        if (val("order-phone").replace(/\D/g, "").length < 7) return fail("order-error", "Add a phone number so Cozy can reach you about the order.", "order-phone");
        var method = methodValue();
        if (method === "Delivery" && !val("order-address")) return fail("order-error", "Add a delivery address.", "order-address");
        var lines = [method + ", " + val("order-when")];
        if (method === "Delivery") lines.push("To: " + val("order-address"));
        tray.forEach(function (r) { lines.push(r.qty + " x " + r.name); });
        lines.push("Estimated subtotal " + money(traySum()));
        if (val("order-notes")) lines.push("Notes: " + val("order-notes"));
        pushInbox({ type: "Order", who: val("order-name") + ", " + val("order-phone"), body: lines.join("\n") });
        tray = []; save(TRAY_KEY, tray); renderTray(); syncAddButtons();
        order.reset(); methodChanged();
        order.hidden = true;
        var done = $("#order-done"); done.hidden = false; done.focus();
      });
    }
    var group = $("#group-form");
    if (group) {
      group.addEventListener("submit", function (e) {
        e.preventDefault();
        $("#group-error").hidden = true;
        if (!val("group-name")) return fail("group-error", "Add a name for the table.", "group-name");
        if (val("group-phone").replace(/\D/g, "").length < 7) return fail("group-error", "Add a phone number so Cozy can call you back.", "group-phone");
        if (!val("group-date")) return fail("group-error", "Pick a date.", "group-date");
        var size = Number(val("group-size"));
        if (!size || size < 1) return fail("group-error", "Tell Cozy how many people are coming.", "group-size");
        var body = val("group-date") + " at " + val("group-time") + ", " + size + " people";
        if (val("group-notes")) body += "\n" + val("group-notes");
        pushInbox({ type: "Group request", who: val("group-name") + ", " + val("group-phone"), body: body });
        group.reset();
        var done = $("#group-done"); done.hidden = false; done.focus();
      });
    }
    var contact = $("#contact-form");
    if (contact) {
      contact.addEventListener("submit", function (e) {
        e.preventDefault();
        $("#contact-error").hidden = true;
        if (!val("contact-name")) return fail("contact-error", "Add your name.", "contact-name");
        if (!val("contact-reach")) return fail("contact-error", "Add a phone number or email so Cozy can reply.", "contact-reach");
        if (!val("contact-message")) return fail("contact-error", "Write a short message.", "contact-message");
        pushInbox({ type: "Note", who: val("contact-name") + ", " + val("contact-reach"), body: val("contact-message") });
        contact.reset();
        var done = $("#contact-done"); done.hidden = false; done.focus();
      });
    }
  }
  /* Coming back to the order page after a send shows the form again. */
  window.addEventListener("hashchange", function () {
    var f = $("#order-form"), d = $("#order-done");
    if (f && d && parseRoute() !== "order") { f.hidden = false; d.hidden = true; }
  });

  /* ---------- About this concept ---------- */
  function wireAbout() {
    var dlg = $("#about"), open = $("#about-open");
    if (!dlg || !open) return;
    var tabs = $$('[role="tab"]', dlg);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        $("#" + t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); select(tabs[(i + 1) % tabs.length], true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); select(tabs[(i - 1 + tabs.length) % tabs.length], true); }
      });
    });
    function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); open.focus(); }
    open.addEventListener("click", function () {
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    });
    $("#about-close").addEventListener("click", close);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
    var adminLink = $("#about-admin");
    if (adminLink) adminLink.addEventListener("click", function () { if (dlg.close) dlg.close(); });
  }

  /* ---------- start ---------- */
  renderMenu();
  renderHomeLists();
  renderTray();
  syncAddButtons();
  wireForms();
  wireAdmin();
  wireAbout();
  openStatus();
  setInterval(openStatus, 60000);
  show(parseRoute() || "home", { initial: true });
})();
