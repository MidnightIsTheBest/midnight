// Midnight: applies the saved theme and tab cloak on every page.
// Load it in <head>, after <title> and the favicon <link>, without async/defer,
// so the theme is set before the page is drawn.
(function () {
  var THEMES = {
    midnight: { name: "Midnight", colors: ["#46596b", "#1f3242", "#0a131b"] },
    ocean:    { name: "Ocean",    colors: ["#2b6a8f", "#123a58", "#04101c"] },
    aurora:   { name: "Aurora",   colors: ["#2f6b5e", "#1e3550", "#070d14"] },
    ember:    { name: "Ember",    colors: ["#a0583a", "#4a2228", "#140a08"] },
    amethyst: { name: "Amethyst", colors: ["#6a4c8f", "#352657", "#0e0816"] },
    graphite: { name: "Graphite", colors: ["#4a4d52", "#25272a", "#0b0b0c"] },
    code:     { name: "Code",     colors: ["#0f3321", "#06170e", "#020504"], ascii: true }
  };

  var CLOAKS = {
    none:            { name: "None",             title: null,         icon: null },
    wikipedia:       { name: "Wikipedia",        title: "Wikipedia",  icon: "/images/icons/wikipedia.ico" },
    google:          { name: "Google",           title: "Google",     icon: "/images/icons/google.ico" },
    safari:          { name: "Safari",           title: "Start Page", icon: "/images/icons/safari.svg" },
    googleclassroom: { name: "Google Classroom", title: "Home",       icon: "/images/icons/googleclassroom.ico" },
    custom:          { name: "Custom",           title: null,         icon: null }
  };

  // turns "docs.google.com/whatever" into { url, host, title, icon }
  function customFrom(url, title) {
    var u;
    try { u = new URL(/^[a-z]+:\/\//i.test(url) ? url : "https://" + url); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol) || !u.hostname || u.hostname.indexOf(".") < 0) return null;
    var host = u.hostname.replace(/^www\./, "");
    return {
      url: u.href,
      host: host,
      title: (title || "").trim() || host,
      icon: "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(u.hostname) + "&sz=64"
    };
  }

  function readCustom() {
    try { return JSON.parse(localStorage.getItem("midnight-cloak-custom")) || null; } catch (e) { return null; }
  }

  function read(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  // the page's own title + icon, to put back when the cloak is turned off
  var original = {
    title: document.title,
    icon: (document.querySelector("link[rel~='icon']") || {}).href || "/images/ico.ico"
  };

  function setFavicon(href) {
    var links = document.querySelectorAll("link[rel~='icon']");
    for (var i = 0; i < links.length; i++) links[i].parentNode.removeChild(links[i]);
    var link = document.createElement("link");
    link.rel = "icon";
    link.href = href;
    if (/\.svg$/.test(href)) link.type = "image/svg+xml";
    document.head.appendChild(link);
  }

  // the Code theme's ASCII background + click effect live in ascii.js,
  // which is only downloaded when that theme is on
  var asciiState = { loading: false, want: false };
  function toggleAscii(on) {
    asciiState.want = on;
    if (window.MidnightAscii) { on ? window.MidnightAscii.start() : window.MidnightAscii.stop(); return; }
    if (!on || asciiState.loading) return;
    asciiState.loading = true;
    var s = document.createElement("script");
    s.src = "/storage/js/ascii.js";
    s.onload = function () { if (asciiState.want && window.MidnightAscii) window.MidnightAscii.start(); };
    document.head.appendChild(s);
  }

  function applyTheme(key) {
    if (!THEMES[key]) key = "midnight";
    if (key === "midnight") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", key);
    toggleAscii(!!THEMES[key].ascii);
  }

  var titleWatcher = null;
  function applyCloak(key) {
    var c = CLOAKS[key] || CLOAKS.none;
    if (key === "custom") c = readCustom() || CLOAKS.none;
    if (titleWatcher) { titleWatcher.disconnect(); titleWatcher = null; }
    if (!c.title) {
      document.title = original.title;
      setFavicon(original.icon);
      return;
    }
    document.title = c.title;
    setFavicon(c.icon);
    // keep the cloak title even if the page tries to change it
    var t = document.querySelector("title");
    if (t && window.MutationObserver) {
      titleWatcher = new MutationObserver(function () {
        if (document.title !== c.title) document.title = c.title;
      });
      titleWatcher.observe(t, { childList: true, characterData: true, subtree: true });
    }
  }

  // the old Seraph pages read this cookie, so keep it in step where they know the cloak
  function syncOldCookie(key) {
    var known = { wikipedia: 1, google: 1, googleclassroom: 1 };
    document.cookie = known[key]
      ? "tabCloakPreset=" + key + "; path=/; max-age=31536000"
      : "tabCloakPreset=; path=/; max-age=0";
  }

  function crossfade() {
    var els = document.querySelectorAll(".sky, .land, .orb");
    for (var i = 0; i < els.length; i++) {
      if (els[i].animate) els[i].animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 700, easing: "ease" });
    }
  }

  window.Midnight = {
    THEMES: THEMES,
    CLOAKS: CLOAKS,
    getTheme: function () { return THEMES[read("midnight-theme")] ? read("midnight-theme") : "midnight"; },
    getCloak: function () {
      var k = read("midnight-cloak");
      if (k === "custom" && !readCustom()) return "none";
      return CLOAKS[k] ? k : "none";
    },
    setTheme: function (key) { write("midnight-theme", key); applyTheme(key); crossfade(); },
    setCloak: function (key) { write("midnight-cloak", key); applyCloak(key); syncOldCookie(key); },
    // custom cloak: any site's URL (+ optional title). Returns the saved cloak, or null if the URL is no good.
    customFrom: customFrom,
    getCustom: readCustom,
    setCustom: function (url, title) {
      var c = customFrom(url, title);
      if (!c) return null;
      write("midnight-cloak-custom", JSON.stringify(c));
      window.Midnight.setCloak("custom");
      return c;
    }
  };

  applyTheme(window.Midnight.getTheme());
  applyCloak(window.Midnight.getCloak());

  // change other open Midnight tabs too
  window.addEventListener("storage", function (e) {
    if (e.key === "midnight-theme") { applyTheme(window.Midnight.getTheme()); crossfade(); }
    if (e.key === "midnight-cloak" || e.key === "midnight-cloak-custom") applyCloak(window.Midnight.getCloak());
  });
})();
