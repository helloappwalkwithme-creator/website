/* Choice is stored in localStorage under "smh_consent" (version, timestamp, categories). */
(function () {
  var STORAGE_KEY = "smh_consent";
  var VERSION = 1;
  var scriptEl = document.currentScript;
  var cfg = {
    prompt: !!(scriptEl && scriptEl.getAttribute("data-prompt") === "1"),
    gtm: (scriptEl && scriptEl.getAttribute("data-gtm")) || "",
    ads: (scriptEl && scriptEl.getAttribute("data-ads")) || ""
  };

  var gtmLoaded = false;
  var adsLoaded = false;
  var marketingAllowed = false;
  var lastOpener = null;
  var prevOverflow = "";
  var ui = null;

  function isMarketingUrl(value) {
    try {
      var host = new URL(String(value), window.location.href).hostname;
      return /(^|\.)((facebook|fbcdn)\.net|facebook\.com|googlesyndication\.com|googleadservices\.com|doubleclick\.net)$/i.test(host);
    } catch (err) {
      return false;
    }
  }

  function installGuard() {
    if (window.__smhGuard) return;
    window.__smhGuard = true;

    function blockNode(node) {
      if (marketingAllowed || !node || node.nodeType !== 1) return node;
      var src = node.getAttribute && node.getAttribute("src");
      if (src && isMarketingUrl(src)) {
        node.removeAttribute("src");
        if (node.tagName === "SCRIPT") node.type = "text/plain";
      }
      return node;
    }

    var append = Node.prototype.appendChild;
    var insert = Node.prototype.insertBefore;
    Node.prototype.appendChild = function (node) {
      return append.call(this, blockNode(node));
    };
    Node.prototype.insertBefore = function (node, ref) {
      return insert.call(this, blockNode(node), ref);
    };

    function guardSrc(proto) {
      var desc = Object.getOwnPropertyDescriptor(proto, "src");
      if (!desc || !desc.set || !desc.get) return;
      Object.defineProperty(proto, "src", {
        configurable: true,
        enumerable: desc.enumerable,
        get: function () { return desc.get.call(this); },
        set: function (value) {
          if (!marketingAllowed && isMarketingUrl(value)) return;
          desc.set.call(this, value);
        }
      });
    }
    guardSrc(HTMLScriptElement.prototype);
    guardSrc(HTMLImageElement.prototype);
    guardSrc(HTMLIFrameElement.prototype);

    var setAttribute = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function (name, value) {
      if (!marketingAllowed && String(name).toLowerCase() === "src" && isMarketingUrl(value)) return;
      return setAttribute.call(this, name, value);
    };

    if (navigator.sendBeacon) {
      var beacon = navigator.sendBeacon.bind(navigator);
      navigator.sendBeacon = function (url, data) {
        if (!marketingAllowed && isMarketingUrl(url)) return false;
        return beacon(url, data);
      };
    }
  }

  function ensureGtag() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
  }

  function readConsent() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!data || data.version !== VERSION) return null;
      if (typeof data.timestamp !== "string" || !data.timestamp) return null;
      if (typeof data.statistics !== "boolean" || typeof data.marketing !== "boolean") return null;
      return data;
    } catch (err) {
      return null;
    }
  }

  function writeConsent(statistics, marketing) {
    var data = {
      version: VERSION,
      timestamp: new Date().toISOString(),
      necessary: true,
      statistics: !!statistics,
      marketing: !!marketing
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  }

  function loadGtm(id) {
    if (gtmLoaded || !/^GTM-[A-Z0-9]+$/.test(id)) return;
    gtmLoaded = true;
    (function (w, d, s, l, i) {
      w[l] = w[l] || [];
      w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      var f = d.getElementsByTagName(s)[0];
      var j = d.createElement(s);
      var dl = l !== "dataLayer" ? "&l=" + l : "";
      j.async = true;
      j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
      if (f && f.parentNode) f.parentNode.insertBefore(j, f);
      else (d.head || d.documentElement).appendChild(j);
    })(window, document, "script", "dataLayer", id);
  }

  function loadAds(client) {
    if (adsLoaded || !/^ca-pub-\d+$/.test(client)) return;
    adsLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + client;
    s.crossOrigin = "anonymous";
    (document.head || document.documentElement).appendChild(s);
  }

  function applyConsent(choice) {
    marketingAllowed = !!choice.marketing;
    installGuard();
    ensureGtag();
    var ads = choice.marketing ? "granted" : "denied";
    window.gtag("consent", "update", {
      analytics_storage: choice.statistics ? "granted" : "denied",
      ad_storage: ads,
      ad_user_data: ads,
      ad_personalization: ads
    });
    if ((choice.statistics || choice.marketing) && cfg.gtm) loadGtm(cfg.gtm);
    if (choice.marketing && cfg.ads) loadAds(cfg.ads);
  }

  function closest(el, sel) {
    while (el && el.nodeType === 1) {
      if (el.matches && el.matches(sel)) return el;
      el = el.parentElement;
    }
    return null;
  }

  function focusable(root) {
    var sel = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])";
    return Array.prototype.filter.call(root.querySelectorAll(sel), function (el) {
      return !closest(el, "[hidden]");
    });
  }

  function lockScroll() {
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }

  function unlockScroll() {
    document.body.style.overflow = prevOverflow;
  }

  function buildUi() {
    var root = document.createElement("div");
    root.className = "smh-consent-root";
    root.hidden = true;

    var backdrop = document.createElement("div");
    backdrop.className = "smh-consent-backdrop";
    backdrop.setAttribute("aria-hidden", "true");

    var dialog = document.createElement("div");
    dialog.className = "smh-consent";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "smh-consent-title");
    dialog.setAttribute("aria-describedby", "smh-consent-desc");
    dialog.tabIndex = -1;
    dialog.lang = "de";

    dialog.innerHTML =
      '<h2 id="smh-consent-title">Cookies und Einwilligung</h2>' +
      '<p id="smh-consent-desc">Notwendige Funktionen sind immer aktiv. Statistik (Google Analytics 4 über den Google Tag Manager) und Marketing (Google Ads und das Meta-Pixel über den Google Tag Manager) werden erst geladen, wenn du zustimmst. <a href="/cookie">Cookie-Richtlinie</a></p>' +
      '<div class="smh-consent__actions">' +
        '<button type="button" class="smh-consent__btn" data-choice="all">Alle akzeptieren</button>' +
        '<button type="button" class="smh-consent__btn" data-choice="none">Alle ablehnen</button>' +
        '<button type="button" class="smh-consent__btn" data-choice="settings" aria-expanded="false" aria-controls="smh-consent-settings">Einstellungen</button>' +
      '</div>' +
      '<div id="smh-consent-settings" hidden>' +
        '<fieldset>' +
          '<legend>Kategorien</legend>' +
          '<label class="smh-consent__row">' +
            '<input type="checkbox" checked disabled>' +
            '<span><strong>Notwendig</strong> <span class="smh-consent__always">immer aktiv</span>' +
            '<span class="smh-consent__hint">Speichert diese Entscheidung lokal im Browser, damit du nicht bei jedem Besuch erneut gefragt wirst.</span></span>' +
          '</label>' +
          '<label class="smh-consent__row">' +
            '<input type="checkbox" id="smh-consent-statistics">' +
            '<span><strong>Statistik</strong>' +
            '<span class="smh-consent__hint">Google Analytics 4 über den Google Tag Manager. Misst, wie die Website genutzt wird.</span></span>' +
          '</label>' +
          '<label class="smh-consent__row">' +
            '<input type="checkbox" id="smh-consent-marketing">' +
            '<span><strong>Marketing</strong>' +
            '<span class="smh-consent__hint">Google Ads und das Meta-Pixel über den Google Tag Manager. Misst Anzeigen und kann passende Werbung anzeigen.</span></span>' +
          '</label>' +
        '</fieldset>' +
        '<div class="smh-consent__actions">' +
          '<button type="button" class="smh-consent__btn" data-choice="save">Auswahl speichern</button>' +
        '</div>' +
      '</div>';

    root.appendChild(backdrop);
    root.appendChild(dialog);
    document.body.appendChild(root);

    var settingsBtn = dialog.querySelector('[data-choice="settings"]');
    var panel = dialog.querySelector("#smh-consent-settings");
    var stat = dialog.querySelector("#smh-consent-statistics");
    var mkt = dialog.querySelector("#smh-consent-marketing");

    function open(choice) {
      stat.checked = !!(choice && choice.statistics);
      mkt.checked = !!(choice && choice.marketing);
      panel.hidden = true;
      settingsBtn.setAttribute("aria-expanded", "false");
      root.hidden = false;
      root.setAttribute("data-dismissible", choice ? "1" : "0");
      lockScroll();
      dialog.focus();
    }

    function close() {
      if (root.hidden) return;
      root.hidden = true;
      unlockScroll();
      if (lastOpener && typeof lastOpener.focus === "function") lastOpener.focus();
    }

    function choose(statistics, marketing) {
      var data = writeConsent(statistics, marketing);
      applyConsent(data);
      close();
    }

    dialog.addEventListener("click", function (event) {
      var btn = closest(event.target, "[data-choice]");
      if (!btn || !dialog.contains(btn)) return;
      var kind = btn.getAttribute("data-choice");
      if (kind === "all") choose(true, true);
      else if (kind === "none") choose(false, false);
      else if (kind === "save") choose(stat.checked, mkt.checked);
      else if (kind === "settings") {
        var willOpen = panel.hidden;
        panel.hidden = !willOpen;
        settingsBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        if (willOpen) stat.focus();
      }
    });

    root.addEventListener("click", function (event) {
      if (event.target === dialog || dialog.contains(event.target)) return;
      if (root.getAttribute("data-dismissible") === "1") close();
    });

    document.addEventListener("keydown", function (event) {
      if (root.hidden) return;
      if (event.key === "Escape") {
        if (root.getAttribute("data-dismissible") === "1") {
          event.preventDefault();
          close();
        }
        return;
      }
      if (event.key !== "Tab") return;
      var items = focusable(dialog);
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      var active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || active === dialog || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("click", function (event) {
      var opener = closest(event.target, ".smh-consent-open");
      if (!opener) return;
      event.preventDefault();
      lastOpener = opener;
      open(readConsent());
    });

    ui = { open: open };
  }

  installGuard();
  var stored = readConsent();
  if (stored) applyConsent(stored);

  function widerrufVisible() {
    var links = document.querySelectorAll("a.smh-widerruf");
    for (var i = 0; i < links.length; i++) {
      var el = links[i];
      if (el.classList.contains("smh-widerruf-float")) continue;
      var style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") continue;
      if (el.getClientRects().length) return true;
    }
    return false;
  }

  function syncWiderrufLink() {
    var existing = document.querySelector(".smh-widerruf-float");
    if (widerrufVisible()) {
      if (existing) existing.remove();
      return;
    }
    if (existing || !document.body) return;
    var link = document.createElement("a");
    link.className = "smh-widerruf smh-widerruf-float";
    link.href = "/widerruf";
    link.textContent = "Vertrag widerrufen";
    document.body.appendChild(link);
  }

  function watchWiderrufLink() {
    syncWiderrufLink();
    window.addEventListener("resize", syncWiderrufLink);
    if (window.MutationObserver && document.body) {
      var observer = new MutationObserver(syncWiderrufLink);
      observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
    setTimeout(syncWiderrufLink, 300);
    setTimeout(syncWiderrufLink, 1200);
  }

  function start() {
    buildUi();
    if (!stored && cfg.prompt && ui) ui.open(null);
    watchWiderrufLink();
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
