/* OpenRoad AU v3 - road-trip planner with interactive SVG route maps, custom stops/picks, Family Vote Game & Google Form builder. Vanilla JS, no build step. */
(function () {
  "use strict";

  var DATA = window.TRIP_DATA;
  var AFF = window.AFFILIATE_CONFIG || {};
  var SLOTS = [
    { id: "morning", label: "Morning" },
    { id: "afternoon", label: "Afternoon" },
    { id: "food", label: "Food & Coffee" },
    { id: "stay", label: "Where to Stay" }
  ];
  var MIN_NIGHTS = 1, MAX_NIGHTS = 5;

  var state = null;
  var step = 1;
  var activeDay = 0;
  var mapSelectedStopId = null;
  var openCustomPickDayKey = null;
  var toastTimer = null;

  /* Family Vote Mode state */
  var voteMode = false;
  var voteActiveDay = 0;
  var votePicks = {};

  /* Tally modal state */
  var excludedVoters = {};
  var tieOverrides = {};

  /* Google Form modal state */
  var gformTab = "script";

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return "A$" + Math.round(n).toLocaleString("en-AU"); }
  function route() { return DATA.routes.filter(function (r) { return r.id === state.route; })[0] || DATA.routes[0]; }
  function vibeLabel(id) { var v = DATA.vibes.filter(function (x) { return x.id === id; })[0]; return v ? v.label : id; }
  function budgetObj() { return DATA.budgets.filter(function (b) { return b.id === state.budget; })[0] || DATA.budgets[1]; }
  function party() { return DATA.partySize[state.vibe] || 2; }
  function driveText(mins) {
    if (mins < 60) return mins + " min";
    var h = Math.floor(mins / 60), m = mins % 60;
    return h + " hr" + (h > 1 ? "s" : "") + (m ? " " + m + " min" : "");
  }
  function isPlaceholder(v) { return !v || /^YOUR_/.test(v); }
  function priceText(o) {
    return o.cost === 0 ? "Free" : "Est. " + money(o.cost) + (o.unit === "night" ? "/night" : " pp");
  }

  function b64Encode(obj) {
    var json = JSON.stringify(obj);
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function b64Decode(str) {
    try {
      var b = String(str).replace(/-/g, "+").replace(/_/g, "/");
      while (b.length % 4) b += "=";
      return JSON.parse(decodeURIComponent(escape(atob(b))));
    } catch (e) { return null; }
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone, function () { fallbackCopy(text); onDone(); });
    } else {
      fallbackCopy(text);
      onDone();
    }
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  function parseDriveNote(note) {
    var raw = String(note || "").trim();
    var mins = 0;
    var hrMatch = /(\d+(?:\.\d+)?)\s*(?:hrs?|hours?|h)\b/i.exec(raw);
    var minMatch = /(\d+)\s*(?:mins?|minutes?|m)\b/i.exec(raw);
    if (hrMatch) mins += Math.round(parseFloat(hrMatch[1]) * 60);
    if (minMatch) mins += parseInt(minMatch[1], 10);
    var kmMatch = /(\d+(?:\.\d+)?)\s*km\b/i.exec(raw);
    var km = kmMatch ? Math.round(parseFloat(kmMatch[1])) : (mins ? Math.round(mins * 1.15) : 75);
    if (!mins) mins = km ? Math.max(15, Math.round(km * 0.85)) : 60;
    return { mins: mins, km: km, driveNote: raw };
  }

  function defaultState(routeId) {
    var r = DATA.routes.filter(function (x) { return x.id === routeId; })[0] || DATA.routes[0];
    var stops = {};
    r.stops.forEach(function (s) { stops[s.id] = { on: true, nights: s.nights }; });
    return {
      route: r.id,
      stops: stops,
      vibe: "family",
      budget: "mid",
      picks: {},
      customStops: [],
      customOptions: {}
    };
  }

  function customStopCoord(r, idx, placed) {
    var occupied = [r.map && r.map.startCoord ? r.map.startCoord : { x: 80, y: 120 }]
      .concat(r.stops.map(function (s) { return s.coord; }))
      .concat(placed || []);
    var anchor = (placed && placed.length) ? placed[placed.length - 1] : r.stops[r.stops.length - 1].coord;
    var best = null, bestScore = -Infinity;
    var radii = [78, 92, 66, 106, 120];
    for (var ri = 0; ri < radii.length; ri++) {
      var rad = radii[ri];
      for (var deg = 0; deg < 360; deg += 15) {
        var a = deg * Math.PI / 180;
        var x = Math.round(anchor.x + Math.cos(a) * rad);
        var y = Math.round(anchor.y + Math.sin(a) * rad);
        if (x < 44 || x > 596 || y < 36 || y > 224) continue;
        var minD = Infinity;
        occupied.forEach(function (o) {
          var dd = Math.sqrt(Math.pow(o.x - x, 2) + Math.pow(o.y - y, 2));
          if (dd < minD) minD = dd;
        });
        if (minD < 62) continue;
        var score = Math.min(minD, 150) - Math.abs(rad - 84) * 0.6 + (Math.abs(Math.cos(a)) * 14);
        if (score > bestScore) { bestScore = score; best = { x: x, y: y }; }
      }
      if (best && ri >= 1) break;
    }
    if (!best) {
      var fallbackBest = null, fallbackD = -1;
      for (var fx = 50; fx <= 590; fx += 12) {
        for (var fy = 40; fy <= 220; fy += 12) {
          var md = Infinity;
          occupied.forEach(function (o) {
            var dd = Math.sqrt(Math.pow(o.x - fx, 2) + Math.pow(o.y - fy, 2));
            if (dd < md) md = dd;
          });
          if (md > fallbackD) { fallbackD = md; fallbackBest = { x: fx, y: fy }; }
        }
      }
      best = fallbackBest;
    }
    return best;
  }

  function allStops() {
    var r = route();
    var list = r.stops.slice();
    var placedCustom = [];
    (state.customStops || []).forEach(function (cs, idx) {
      var ccoord = customStopCoord(r, idx, placedCustom);
      placedCustom.push(ccoord);
      list.push({
        id: cs.id,
        name: cs.name,
        nights: cs.nights,
        km: cs.km,
        mins: cs.mins,
        driveNote: cs.driveNote || "",
        custom: true,
        coord: ccoord,
        morning: [],
        afternoon: [],
        food: [],
        stay: []
      });
    });
    return list;
  }

  function findStopById(id) {
    return allStops().filter(function (s) { return s.id === id; })[0] || null;
  }

  function optionsFor(stop, slot) {
    var builtIn = stop[slot] || [];
    var customMap = state.customOptions && state.customOptions[stop.id];
    var customList = (customMap && customMap[slot]) ? customMap[slot] : [];
    return customList.concat(builtIn);
  }

  function buildDays() {
    var days = [], prevName = route().start, num = 0;
    allStops().forEach(function (s) {
      var cfg = state.stops[s.id];
      if (!cfg || !cfg.on) return;
      for (var n = 0; n < cfg.nights; n++) {
        num++;
        days.push({
          num: num, stop: s, nightAtStop: n + 1,
          arrive: n === 0, driveFrom: n === 0 ? prevName : null,
          km: n === 0 ? s.km : 0, mins: n === 0 ? s.mins : 0
        });
      }
      prevName = s.name;
    });
    return days;
  }

  function dayKey(d) { return d.stop.id + ":" + d.nightAtStop; }
  function picksFor(d) { return state.picks[dayKey(d)] || {}; }
  function votePicksFor(d) { return votePicks[dayKey(d)] || {}; }
  function findOption(stop, slot, id) {
    return optionsFor(stop, slot).filter(function (o) { return o.id === id; })[0] || null;
  }

  /* ---------- affiliate links ---------- */
  function bookingLink(query) {
    var url = "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent(query);
    if (AFF.useTravelpayouts && !isPlaceholder(AFF.travelpayoutsMarker)) {
      var target = url + "&selected_currency=AUD";
      return "https://tp.media/r?marker=" + encodeURIComponent(AFF.travelpayoutsMarker) +
        "&promo_id=" + encodeURIComponent(AFF.travelpayoutsPromoId || "") +
        "&source_type=link&campaign_id=" + encodeURIComponent(AFF.travelpayoutsCampaignId || "") +
        "&u=" + encodeURIComponent(target);
    }
    if (!isPlaceholder(AFF.bookingAid)) url += "&aid=" + encodeURIComponent(AFF.bookingAid);
    url += "&selected_currency=AUD";
    return url;
  }
  function viatorLink(query) {
    var url = "https://www.viator.com/searchResults/all?text=" + encodeURIComponent(query);
    if (!isPlaceholder(AFF.viatorPid)) {
      url += "&pid=" + encodeURIComponent(AFF.viatorPid) +
        "&mcid=" + encodeURIComponent(AFF.viatorMcid || "42383") + "&medium=link";
    }
    return url;
  }

  /* ---------- share & vote hashes ---------- */
  function encodeState(includePicks) {
    var r = route();
    var compact = {
      r: state.route,
      s: r.stops.map(function (s) { var c = state.stops[s.id]; return (c.on ? 1 : 0) * 10 + c.nights; }),
      v: state.vibe,
      b: state.budget
    };
    if (state.customStops && state.customStops.length) {
      compact.cs = state.customStops.map(function (cs) {
        var c = state.stops[cs.id] || { on: true, nights: cs.nights };
        return [cs.id, cs.name, c.on ? 1 : 0, c.nights, cs.km, cs.mins, cs.driveNote || ""];
      });
    }
    if (state.customOptions && Object.keys(state.customOptions).length) {
      var co = {};
      Object.keys(state.customOptions).forEach(function (stopId) {
        var bySlot = state.customOptions[stopId];
        var outSlot = {};
        SLOTS.forEach(function (sl) {
          var arr = bySlot && bySlot[sl.id];
          if (arr && arr.length) {
            outSlot[sl.id] = arr.map(function (o) {
              return [o.id, o.title, o.desc || "", o.cost || 0];
            });
          }
        });
        if (Object.keys(outSlot).length) co[stopId] = outSlot;
      });
      if (Object.keys(co).length) compact.co = co;
    }
    if (includePicks) {
      compact.p = {};
      Object.keys(state.picks).forEach(function (k) {
        var pk = state.picks[k], arr = SLOTS.map(function (sl) { return pk[sl.id] || 0; });
        if (arr.some(function (x) { return x; })) compact.p[k] = arr;
      });
    }
    return b64Encode(compact);
  }

  function decodeState(str) {
    var c = b64Decode(str);
    if (!c || !c.r) return null;
    var r = DATA.routes.filter(function (x) { return x.id === c.r; })[0];
    if (!r) return null;
    var st = defaultState(r.id);
    if (Array.isArray(c.s)) {
      r.stops.forEach(function (s, i) {
        var v = parseInt(c.s[i], 10);
        if (isNaN(v)) return;
        var nights = Math.min(MAX_NIGHTS, Math.max(MIN_NIGHTS, v % 10));
        st.stops[s.id] = { on: v >= 10, nights: nights };
      });
    }
    if (Array.isArray(c.cs)) {
      c.cs.forEach(function (row) {
        if (!Array.isArray(row) || row.length < 4) return;
        var id = String(row[0]).slice(0, 24);
        var name = String(row[1]).trim().slice(0, 44);
        if (!id || !name) return;
        var on = !!row[2];
        var nights = Math.min(MAX_NIGHTS, Math.max(MIN_NIGHTS, parseInt(row[3], 10) || 1));
        var km = Math.max(0, parseInt(row[4], 10) || 75);
        var mins = Math.max(5, parseInt(row[5], 10) || 60);
        var driveNote = row[6] ? String(row[6]).slice(0, 40) : "";
        st.customStops.push({ id: id, name: name, nights: nights, km: km, mins: mins, driveNote: driveNote });
        st.stops[id] = { on: on, nights: nights };
      });
    }
    if (c.co && typeof c.co === "object") {
      Object.keys(c.co).forEach(function (stopId) {
        var bySlot = c.co[stopId];
        if (!bySlot || typeof bySlot !== "object") return;
        st.customOptions[stopId] = {};
        SLOTS.forEach(function (sl) {
          var arr = bySlot[sl.id];
          if (!Array.isArray(arr)) return;
          st.customOptions[stopId][sl.id] = arr.filter(function (row) {
            return Array.isArray(row) && row[0] && row[1];
          }).map(function (row) {
            return {
              id: String(row[0]).slice(0, 24),
              title: String(row[1]).trim().slice(0, 70),
              desc: String(row[2] || "Custom pick added for this trip.").trim().slice(0, 140),
              cost: Math.max(0, Math.round(Number(row[3]) || 0)),
              unit: sl.id === "stay" ? "night" : "pp",
              time: "Flexible",
              vibes: ["family", "couples", "mates", "solo"],
              kids: true,
              custom: true
            };
          });
        });
      });
    }
    if (DATA.vibes.some(function (v) { return v.id === c.v; })) st.vibe = c.v;
    if (DATA.budgets.some(function (x) { return x.id === c.b; })) st.budget = c.b;
    if (c.p && typeof c.p === "object") {
      var stopsLookup = r.stops.concat(st.customStops.map(function (cs) {
        return { id: cs.id, morning: [], afternoon: [], food: [], stay: [] };
      }));
      Object.keys(c.p).forEach(function (k) {
        var parts = k.split(":");
        var stop = stopsLookup.filter(function (s) { return s.id === parts[0]; })[0];
        if (!stop || !Array.isArray(c.p[k])) return;
        var pk = {};
        SLOTS.forEach(function (sl, i) {
          var id = c.p[k][i];
          if (!id) return;
          var builtIn = stop[sl.id] || [];
          var customList = (st.customOptions[stop.id] && st.customOptions[stop.id][sl.id]) || [];
          var exists = customList.concat(builtIn).some(function (o) { return o.id === id; });
          if (exists) pk[sl.id] = id;
        });
        st.picks[k] = pk;
      });
    }
    return st;
  }

  function buildVoteUrl() {
    var base = window.location.href.split("#")[0];
    return base + "#vote=" + encodeState(false);
  }

  function syncHash() {
    if (voteMode) return;
    var h = "#trip=" + encodeState(true);
    if (window.location.hash !== h) {
      try { history.replaceState(null, "", h); } catch (e) { window.location.hash = h; }
    }
  }

  /* ---------- scoring for sorting and Surprise Me ---------- */
  function score(o, slot) {
    if (o.custom) return 100;
    var s = 0;
    if (o.vibes.indexOf(state.vibe) >= 0) s += 3;
    if (state.vibe === "family" && o.kids) s += 2;
    if (state.vibe === "family" && !o.kids && slot !== "stay") s -= 2;
    var b = budgetObj().party;
    var limit = o.unit === "night" ? b.stay : (slot === "food" ? b.food : b.act);
    if (state.budget === "splurge") {
      s += Math.min(o.cost / (o.unit === "night" ? 150 : 30), 3);
    } else if (o.cost <= limit) {
      s += 2;
    } else {
      s -= 3 + (o.cost - limit) / (o.unit === "night" ? 100 : 25);
    }
    if (state.budget === "budget" && o.cost === 0) s += 1;
    return s;
  }
  function sortedOptions(stop, slot) {
    return optionsFor(stop, slot).map(function (o, i) { return { o: o, i: i, s: score(o, slot) }; })
      .sort(function (a, b) { return b.s - a.s || a.i - b.i; })
      .map(function (x) { return x.o; });
  }
  function pickBest(stop, slot, avoid) {
    var all = sortedOptions(stop, slot);
    if (!all.length) return null;
    var list = all.filter(function (o) { return o.id !== avoid; });
    return (list[0] || all[0]).id;
  }
  function fillDay(d, prevPick) {
    var pk = {};
    SLOTS.forEach(function (sl) {
      var bestId = pickBest(d.stop, sl.id, prevPick ? prevPick[sl.id] : null);
      if (bestId) pk[sl.id] = bestId;
    });
    state.picks[dayKey(d)] = pk;
  }

  /* ---------- budget ---------- */
  function budgetTotals() {
    var days = buildDays(), p = party();
    var t = { stays: 0, activities: 0, food: 0, fuel: 0, km: 0, mins: 0 };
    var rooms = p >= 4 && state.vibe !== "mates" ? 2 : (state.vibe === "mates" ? 2 : 1);
    days.forEach(function (d) {
      t.km += d.km; t.mins += d.mins;
      var pk = picksFor(d);
      SLOTS.forEach(function (sl) {
        var o = pk[sl.id] && findOption(d.stop, sl.id, pk[sl.id]);
        if (!o) return;
        if (sl.id === "stay") t.stays += o.cost * rooms;
        else if (sl.id === "food") t.food += o.cost * p;
        else t.activities += o.cost * p;
      });
    });
    t.fuel = t.km * DATA.fuelPerKm;
    t.rooms = rooms;
    t.total = t.stays + t.activities + t.food + t.fuel;
    return t;
  }

  /* ---------- scenic inline SVG artwork for route cards & hero banner ---------- */
  function scenicSvg(theme) {
    if (theme === "rainforest") {
      return '<svg viewBox="0 0 260 90" preserveAspectRatio="none" aria-hidden="true">' +
        '<circle cx="212" cy="22" r="14" fill="rgba(254,187,2,0.45)"/>' +
        '<path d="M0,70 Q55,34 118,58 T260,44 L260,90 L0,90 Z" fill="rgba(4,47,36,0.38)"/>' +
        '<path d="M0,78 Q70,56 150,74 T260,64 L260,90 L0,90 Z" fill="rgba(255,255,255,0.16)"/>' +
        '<path d="M36,74 C38,52 44,40 52,32 M52,32 C42,30 34,34 28,40 M52,32 C60,28 68,32 72,38 M52,32 C48,22 54,16 62,15" stroke="rgba(255,255,255,0.45)" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (theme === "tasmania") {
      return '<svg viewBox="0 0 260 90" preserveAspectRatio="none" aria-hidden="true">' +
        '<circle cx="210" cy="24" r="13" fill="rgba(254,187,2,0.42)"/>' +
        '<path d="M0,68 L48,32 L86,58 L138,24 L188,62 L260,44 L260,90 L0,90 Z" fill="rgba(15,23,42,0.32)"/>' +
        '<path d="M0,76 Q65,64 130,76 T260,72 L260,90 L0,90 Z" fill="rgba(255,255,255,0.2)"/>' +
        '</svg>';
    }
    if (theme === "peninsula") {
      return '<svg viewBox="0 0 260 90" preserveAspectRatio="none" aria-hidden="true">' +
        '<circle cx="198" cy="24" r="13" fill="rgba(254,187,2,0.45)"/>' +
        '<path d="M0,66 Q62,48 128,62 Q190,74 260,52 L260,90 L0,90 Z" fill="rgba(0,34,79,0.34)"/>' +
        '<path d="M18,76 Q88,64 158,76 T260,74 L260,90 L0,90 Z" fill="rgba(255,255,255,0.18)"/>' +
        '<path d="M62,58 L70,38 L78,58 Z" fill="rgba(255,255,255,0.34)"/>' +
        '</svg>';
    }
    if (theme === "sunset") {
      return '<svg viewBox="0 0 260 90" preserveAspectRatio="none" aria-hidden="true">' +
        '<circle cx="188" cy="36" r="20" fill="rgba(254,187,2,0.52)"/>' +
        '<path d="M0,64 Q64,46 130,60 T260,56 L260,90 L0,90 Z" fill="rgba(67,20,7,0.35)"/>' +
        '<path d="M0,76 Q75,68 150,78 T260,72 L260,90 L0,90 Z" fill="rgba(255,255,255,0.18)"/>' +
        '</svg>';
    }
    if (theme === "sunshine") {
      return '<svg viewBox="0 0 260 90" preserveAspectRatio="none" aria-hidden="true">' +
        '<circle cx="216" cy="24" r="15" fill="rgba(254,187,2,0.55)"/>' +
        '<path d="M0,72 L38,44 L66,68 L108,30 L144,68 L184,48 L260,70 L260,90 L0,90 Z" fill="rgba(6,78,59,0.28)"/>' +
        '<path d="M0,78 Q65,68 130,78 T260,76 L260,90 L0,90 Z" fill="rgba(255,255,255,0.22)"/>' +
        '</svg>';
    }
    if (theme === "island") {
      return '<svg viewBox="0 0 260 90" preserveAspectRatio="none" aria-hidden="true">' +
        '<circle cx="206" cy="24" r="13" fill="rgba(254,187,2,0.44)"/>' +
        '<path d="M0,64 Q58,42 126,60 Q186,44 260,64 L260,90 L0,90 Z" fill="rgba(30,27,75,0.34)"/>' +
        '<path d="M0,78 Q80,68 160,78 T260,74 L260,90 L0,90 Z" fill="rgba(255,255,255,0.2)"/>' +
        '</svg>';
    }
    if (theme === "pacific") {
      return '<svg viewBox="0 0 260 90" preserveAspectRatio="none" aria-hidden="true">' +
        '<circle cx="204" cy="22" r="14" fill="rgba(254,187,2,0.48)"/>' +
        '<path d="M0,62 Q76,40 156,64 L260,54 L260,90 L0,90 Z" fill="rgba(0,34,79,0.3)"/>' +
        '<rect x="196" y="34" width="7" height="24" rx="2" fill="rgba(255,255,255,0.65)"/>' +
        '<path d="M0,76 Q65,64 130,76 T260,72 L260,90 L0,90 Z" fill="rgba(255,255,255,0.22)"/>' +
        '</svg>';
    }
    /* default: ocean (Great Ocean Road sea stacks) */
    return '<svg viewBox="0 0 260 90" preserveAspectRatio="none" aria-hidden="true">' +
      '<circle cx="212" cy="24" r="14" fill="rgba(254,187,2,0.48)"/>' +
      '<path d="M0,58 L78,52 L92,70 L260,70 L260,90 L0,90 Z" fill="rgba(0,34,79,0.32)"/>' +
      '<path d="M126,70 L132,38 L142,40 L146,70 Z M162,70 L166,46 L174,48 L178,70 Z" fill="rgba(255,255,255,0.38)"/>' +
      '<path d="M0,76 Q65,66 130,76 T260,74 L260,90 L0,90 Z" fill="rgba(255,255,255,0.22)"/>' +
      '</svg>';
  }

  /* ---------- interactive SVG route map ---------- */
  function renderRouteHero() {
    var r = route();
    var days = buildDays();
    var t = budgetTotals();
    var activeCount = allStops().filter(function (s) { return state.stops[s.id] && state.stops[s.id].on; }).length;
    var el = $("#route-hero-banner");
    if (!el) return;
    el.className = "route-hero-banner theme-" + (r.theme || "ocean");
    el.innerHTML =
      '<div class="route-hero-bg">' + scenicSvg(r.theme) + '</div>' +
      '<div class="route-hero-content">' +
      '<span class="route-hero-kicker">' + esc(r.region || "AU") + ' &middot; Starts in ' + esc(r.start) + '</span>' +
      '<h2>' + esc(r.name) + '</h2>' +
      '<p>' + esc(r.blurb) + '</p>' +
      '</div>' +
      '<div class="route-hero-stats">' +
      '<span class="hero-stat-pill">' + activeCount + ' stops</span>' +
      '<span class="hero-stat-pill">' + days.length + ' ' + (days.length === 1 ? "day" : "days") + '</span>' +
      '<span class="hero-stat-pill">' + t.km + ' km</span>' +
      '</div>';
  }

  function buildMapSvg(r, stops, highlightStopId, mode) {
    var m = r.map || {
      landPath: "M0,0 L640,0 L640,180 L0,180 Z",
      waterLabel: { text: "Ocean", x: 320, y: 230 },
      startCoord: { x: 80, y: 120 }
    };
    var activeStops = stops.filter(function (s) { return state.stops[s.id] && state.stops[s.id].on; });
    var pts = [m.startCoord].concat(activeStops.map(function (s) { return s.coord; }));
    var polyPoints = pts.map(function (p) { return p.x + "," + p.y; }).join(" ");

    function dist(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)); }
    function overlapArea(a, b, pad) {
      pad = pad || 0;
      var w = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1) + pad;
      var h = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1) + pad;
      return (w > 0 && h > 0) ? w * h : 0;
    }
    function segHitsBox(p, q, b) {
      var t0 = 0, t1 = 1, dx = q.x - p.x, dy = q.y - p.y;
      var pp = [-dx, dx, -dy, dy];
      var qq = [p.x - b.x1, b.x2 - p.x, p.y - b.y1, b.y2 - p.y];
      for (var i = 0; i < 4; i++) {
        if (pp[i] === 0) { if (qq[i] < 0) return false; }
        else {
          var t = qq[i] / pp[i];
          if (pp[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
          else { if (t < t0) return false; if (t < t1) t1 = t; }
        }
      }
      return true;
    }
    function textW(str, size) { return String(str).length * size * 0.6; }
    function labelBox(x, y, anchor, w, size) {
      var x1 = anchor === "middle" ? x - w / 2 : (anchor === "end" ? x - w : x);
      return { x1: x1, x2: x1 + w, y1: y - size * 0.82, y2: y + size * 0.24 };
    }
    function outOfBounds(b) { return b.x1 < 4 || b.x2 > 636 || b.y1 < 4 || b.y2 > 256; }

    var pinObs = stops.map(function (s) {
      var c = s.coord;
      return { x1: c.x - 15, x2: c.x + 15, y1: c.y - 15, y2: c.y + 15 };
    });
    var sc = m.startCoord;
    pinObs.push({ x1: sc.x - 9, x2: sc.x + 9, y1: sc.y - 9, y2: sc.y + 9 });
    pinObs.push({ x1: 14, x2: 46, y1: 12, y2: 44 });

    var segments = [];
    for (var si = 1; si < pts.length; si++) segments.push([pts[si - 1], pts[si]]);

    var placedLabels = [];
    function labelCost(b) {
      var cost = 0;
      if (outOfBounds(b)) cost += 5000;
      pinObs.forEach(function (o) { cost += overlapArea(b, o, 3) * 4; });
      placedLabels.forEach(function (o) { cost += overlapArea(b, o, 3) * 4; });
      segments.forEach(function (sg) {
        if (segHitsBox(sg[0], sg[1], { x1: b.x1 - 2, x2: b.x2 + 2, y1: b.y1 - 1, y2: b.y2 + 1 })) cost += 45;
      });
      return cost;
    }

    var startText = "Start: " + r.start;
    var startW = textW(startText, 10.5);
    var startCands = [
      { x: sc.x, y: sc.y - 13, a: "middle" },
      { x: sc.x, y: sc.y + 22, a: "middle" },
      { x: sc.x + 12, y: sc.y + 4, a: "start" },
      { x: sc.x - 12, y: sc.y + 4, a: "end" },
      { x: sc.x + 10, y: sc.y - 12, a: "start" },
      { x: sc.x - 10, y: sc.y - 12, a: "end" },
      { x: sc.x + 10, y: sc.y + 20, a: "start" },
      { x: sc.x - 10, y: sc.y + 20, a: "end" }
    ];
    var startBest = null;
    startCands.forEach(function (cd, ci) {
      var b = labelBox(cd.x, cd.y, cd.a, startW, 10.5);
      var cost = labelCost(b) + ci * 0.5;
      if (!startBest || cost < startBest.cost) startBest = { cd: cd, b: b, cost: cost };
    });
    placedLabels.push(startBest.b);

    var labelPlacements = stops.map(function (s) {
      var c = s.coord;
      var shortName = s.name.length > 21 ? s.name.slice(0, 20) + "..." : s.name;
      var w = textW(shortName, 11);
      var R = 17;
      var cands = [
        { x: c.x, y: c.y + R + 12, a: "middle" },
        { x: c.x, y: c.y - R - 5, a: "middle" },
        { x: c.x + R + 2, y: c.y + 4, a: "start" },
        { x: c.x - R - 2, y: c.y + 4, a: "end" },
        { x: c.x + R - 3, y: c.y + R + 9, a: "start" },
        { x: c.x - R + 3, y: c.y + R + 9, a: "end" },
        { x: c.x + R - 3, y: c.y - R - 2, a: "start" },
        { x: c.x - R + 3, y: c.y - R - 2, a: "end" }
      ];
      var best = null;
      cands.forEach(function (cd, ci) {
        var b = labelBox(cd.x, cd.y, cd.a, w, 11);
        var cost = labelCost(b) + ci * 0.5;
        if (!best || cost < best.cost) best = { cd: cd, b: b, cost: cost, name: shortName };
      });
      placedLabels.push(best.b);
      return best;
    });

    var pillBoxes = [];
    var legPills = activeStops.map(function (s, idx) {
      var from = idx === 0 ? m.startCoord : activeStops[idx - 1].coord;
      var to = s.coord;
      var L = dist(from, to);
      if (L < 90) return "";
      var lbl = driveText(s.mins);
      var pillW = Math.max(46, lbl.length * 6.2 + 12);
      var ux = (to.x - from.x) / L, uy = (to.y - from.y) / L;
      var nx = -uy, ny = ux;
      var mx = (from.x + to.x) / 2, my = (from.y + to.y) / 2;
      var best = null;
      [20, 27, 34].forEach(function (off) {
        [1, -1].forEach(function (side) {
          [0, 0.18, -0.18].forEach(function (along) {
            var cx = mx + nx * off * side + ux * L * along;
            var cy = my + ny * off * side + uy * L * along;
            var b = { x1: cx - pillW / 2, x2: cx + pillW / 2, y1: cy - 8.5, y2: cy + 8.5 };
            var cost = 0;
            if (outOfBounds(b)) cost += 5000;
            pinObs.forEach(function (o) { cost += overlapArea(b, o, 4) * 5; });
            placedLabels.forEach(function (o) { cost += overlapArea(b, o, 3) * 5; });
            pillBoxes.forEach(function (o) { cost += overlapArea(b, o, 3) * 5; });
            cost += off * 0.05 + (side < 0 ? 0.5 : 0) + Math.abs(along) * 3;
            if (!best || cost < best.cost) best = { cx: cx, cy: cy, b: b, cost: cost };
          });
        });
      });
      pillBoxes.push(best.b);
      return '<g class="map-leg-pill" pointer-events="none">' +
        '<rect x="' + (best.cx - pillW / 2).toFixed(1) + '" y="' + (best.cy - 8.5).toFixed(1) + '" width="' + pillW.toFixed(1) + '" height="17" rx="8.5" fill="#ffffff" fill-opacity="0.94" stroke="#9ec5f8" stroke-width="1"/>' +
        '<text x="' + best.cx.toFixed(1) + '" y="' + (best.cy + 3).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#003580">' + esc(lbl) + '</text>' +
        '</g>';
    }).join("");

    var startMarker = '<g pointer-events="none">' +
      '<rect x="' + (sc.x - 6) + '" y="' + (sc.y - 6) + '" width="12" height="12" rx="3" fill="#00224f" stroke="#ffffff" stroke-width="2"/>' +
      '</g>';

    var pinCircles = stops.map(function (s, idx) {
      var cfg = state.stops[s.id] || { on: true, nights: 1 };
      var isOn = !!cfg.on;
      var isHi = s.id === highlightStopId;
      var isCustom = !!s.custom;
      var c = s.coord;
      var fill = !isOn ? "#cbd5e1" : (isHi ? "#febb02" : (isCustom ? "#0d9488" : "#006ce4"));
      var stroke = !isOn ? "#64748b" : (isHi ? "#00224f" : "#ffffff");
      var textFill = !isOn ? "#475569" : (isHi ? "#00224f" : "#ffffff");
      return '<g class="map-pin-btn" role="button" tabindex="0" data-map-stop="' + esc(s.id) + '" data-map-mode="' + esc(mode) + '" aria-label="Stop ' + (idx + 1) + ': ' + esc(s.name) + '">' +
        '<title>' + esc(s.name) + (isOn ? " (" + cfg.nights + " night" + (cfg.nights > 1 ? "s" : "") + ")" : " (switched off)") + '</title>' +
        '<circle cx="' + c.x + '" cy="' + c.y + '" r="20" fill="#ffffff" fill-opacity="0" pointer-events="all"/>' +
        (isHi && isOn ? '<circle cx="' + c.x + '" cy="' + c.y + '" r="18" fill="#febb02" fill-opacity="0.32"/>' : '') +
        '<circle class="pin-circle" cx="' + c.x + '" cy="' + c.y + '" r="' + (isHi ? 13 : 11.5) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isHi ? 2.5 : 2) + '"' + (!isOn ? ' stroke-dasharray="3,2"' : '') + '/>' +
        '<text x="' + c.x + '" y="' + (c.y + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + textFill + '">' + (idx + 1) + '</text>' +
        '</g>';
    }).join("");

    var halo = ' paint-order="stroke" stroke="rgba(255,255,255,0.92)" stroke-width="4" stroke-linejoin="round"';
    var topLabels = '<g class="map-label-layer" pointer-events="none">' +
      '<text x="' + startBest.cd.x + '" y="' + startBest.cd.y + '" text-anchor="' + startBest.cd.a + '" font-size="10.5" font-weight="800" fill="#00224f"' + halo + '>' + esc(startText) + '</text>' +
      stops.map(function (s, idx) {
        var cfg = state.stops[s.id] || { on: true, nights: 1 };
        var isOn = !!cfg.on;
        var isHi = s.id === highlightStopId;
        var lp = labelPlacements[idx];
        return '<text class="map-stop-label" x="' + lp.cd.x + '" y="' + lp.cd.y + '" text-anchor="' + lp.cd.a + '" font-size="' + (isHi ? "11.5" : "10.5") + '" font-weight="' + (isHi ? "800" : "700") + '" fill="' + (isOn ? "#00224f" : "#64748b") + '"' + halo + '>' + esc(lp.name) + '</text>';
      }).join("") +
      '</g>';

    return '<svg class="route-map-svg" viewBox="0 0 640 260" role="img" aria-label="Interactive route map for ' + esc(r.name) + '">' +
      '<defs>' +
      '<linearGradient id="sea-' + esc(mode) + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#d8ecff"/><stop offset="100%" stop-color="#bde0fe"/>' +
      '</linearGradient>' +
      '<linearGradient id="land-' + esc(mode) + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#f3f6ec"/><stop offset="100%" stop-color="#e5eedb"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<rect width="640" height="260" fill="url(#sea-' + esc(mode) + ')"/>' +
      '<g stroke="#ffffff" stroke-opacity="0.35" stroke-width="1">' +
      '<line x1="0" y1="65" x2="640" y2="65"/><line x1="0" y1="130" x2="640" y2="130"/><line x1="0" y1="195" x2="640" y2="195"/>' +
      '<line x1="160" y1="0" x2="160" y2="260"/><line x1="320" y1="0" x2="320" y2="260"/><line x1="480" y1="0" x2="480" y2="260"/>' +
      '</g>' +
      '<path d="' + m.landPath + '" fill="url(#land-' + esc(mode) + ')" stroke="#9ab8a0" stroke-width="2" stroke-linejoin="round"/>' +
      (m.extraLandPath ? '<path d="' + m.extraLandPath + '" fill="url(#land-' + esc(mode) + ')" stroke="#9ab8a0" stroke-width="2" stroke-linejoin="round"/>' : '') +
      '<text x="' + m.waterLabel.x + '" y="' + m.waterLabel.y + '" text-anchor="middle" font-size="11.5" font-style="italic" font-weight="600" fill="#2b6cb0" fill-opacity="0.72" letter-spacing="1">' + esc(m.waterLabel.text) + '</text>' +
      '<g transform="translate(30, 28)" pointer-events="none">' +
      '<circle cx="0" cy="0" r="14" fill="#ffffff" fill-opacity="0.88" stroke="#b6d0f5" stroke-width="1"/>' +
      '<path d="M0,-8 L3.5,2 L0,0 L-3.5,2 Z" fill="#003580"/>' +
      '<text x="0" y="10" text-anchor="middle" font-size="7.5" font-weight="800" fill="#003580">N</text>' +
      '</g>' +
      (pts.length > 1
        ? '<polyline points="' + polyPoints + '" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.85"/>' +
          '<polyline points="' + polyPoints + '" fill="none" stroke="#006ce4" stroke-width="3" stroke-dasharray="7,5" stroke-linecap="round" stroke-linejoin="round"/>'
        : '') +
      startMarker +
      pinCircles +
      legPills +
      topLabels +
      '</svg>';
  }

  function renderMaps() {
    var r = route();
    var stops = allStops();
    var days = buildDays();
    var t = budgetTotals();
    var activeStopsCount = stops.filter(function (s) { return state.stops[s.id] && state.stops[s.id].on; }).length;
    var readout = "Total drive: " + driveText(t.mins) + " &middot; " + t.km + " km &middot; " + activeStopsCount + " active stop" + (activeStopsCount === 1 ? "" : "s");

    /* Step 1 Map */
    var step1El = $("#route-map-step1");
    if (step1El) {
      var hi1 = mapSelectedStopId;
      if (!hi1 || !stops.some(function (s) { return s.id === hi1; })) {
        var firstOn = stops.filter(function (s) { return state.stops[s.id] && state.stops[s.id].on; })[0];
        hi1 = firstOn ? firstOn.id : (stops[0] ? stops[0].id : null);
      }
      step1El.innerHTML =
        '<div class="route-map-head">' +
        '<p class="route-map-title">Interactive Route Map</p>' +
        '<span class="route-map-readout">' + readout + '</span>' +
        '</div>' +
        '<div class="route-map-canvas">' + buildMapSvg(r, stops, hi1, "step1") + '</div>' +
        '<div class="route-map-legend">' +
        '<div class="legend-items">' +
        '<span class="legend-item"><span class="legend-dot active"></span>Active stop</span>' +
        '<span class="legend-item"><span class="legend-dot current"></span>Selected stop</span>' +
        '<span class="legend-item"><span class="legend-dot custom"></span>Custom stop</span>' +
        '<span class="legend-item"><span class="legend-dot off"></span>Switched off</span>' +
        '</div>' +
        '<span>Tap any pin to highlight its stop below</span>' +
        '</div>';
    }

    /* Step 2 Map */
    var step2El = $("#route-map-step2");
    if (step2El) {
      var curDay = days[activeDay] || days[0];
      var hi2 = curDay ? curDay.stop.id : null;
      step2El.innerHTML =
        '<div class="route-map-head">' +
        '<p class="route-map-title">Route Map' + (curDay ? ' &middot; Highlighting Day ' + curDay.num + ': ' + esc(curDay.stop.name) : '') + '</p>' +
        '<span class="route-map-readout">' + readout + '</span>' +
        '</div>' +
        '<div class="route-map-canvas">' + buildMapSvg(r, stops, hi2, "step2") + '</div>' +
        '<div class="route-map-legend">' +
        '<div class="legend-items">' +
        '<span class="legend-item"><span class="legend-dot current"></span>Active day</span>' +
        '<span class="legend-item"><span class="legend-dot active"></span>Other active stops</span>' +
        '<span class="legend-item"><span class="legend-dot custom"></span>Custom stop</span>' +
        '</div>' +
        '<span>Tap any stop pin to jump straight to that day</span>' +
        '</div>';
    }
  }

  /* ---------- rendering: organiser ---------- */
  function renderRouteCards() {
    $("#route-cards").innerHTML = DATA.routes.map(function (r) {
      var on = r.id === state.route;
      return '<button type="button" class="route-card' + (on ? " selected" : "") + '" data-route="' + r.id + '" aria-pressed="' + on + '">' +
        '<span class="route-card-art theme-' + (r.theme || "ocean") + '">' +
        scenicSvg(r.theme) +
        '<span class="route-region-pill">' + esc(r.region || "AU") + '</span>' +
        (on ? '<span class="route-check">Selected</span>' : '') +
        '</span>' +
        '<span class="route-card-body">' +
        '<span class="route-name">' + esc(r.name) + '</span>' +
        '<span class="route-blurb">' + esc(r.blurb) + '</span>' +
        '<span class="route-meta">' + r.stops.length + ' stops &middot; from ' + esc(r.start) + '</span>' +
        '</span>' +
        '</button>';
    }).join("");
  }

  function renderStops() {
    $("#stop-list").innerHTML = allStops().map(function (s, i) {
      var c = state.stops[s.id] || { on: true, nights: s.nights };
      var driveLabel = s.custom && s.driveNote
        ? "Drive " + esc(s.driveNote)
        : "Drive " + driveText(s.mins) + " &middot; " + s.km + " km";
      return '<li class="stop-row' + (c.on ? "" : " off") + (mapSelectedStopId === s.id ? " map-flash" : "") + '" data-stop-row="' + esc(s.id) + '">' +
        '<label class="stop-toggle"><input type="checkbox" data-stop="' + esc(s.id) + '"' + (c.on ? " checked" : "") + '> ' +
        '<span class="stop-num">' + (i + 1) + '</span><span class="stop-name">' + esc(s.name) + '</span>' +
        (s.custom ? '<span class="badge custom">Custom</span>' : '') +
        '</label>' +
        '<span class="chip drive-chip">' + driveLabel + '</span>' +
        '<span class="nights-ctl"><button type="button" data-night="' + esc(s.id) + '" data-delta="-1" aria-label="Fewer nights in ' + esc(s.name) + '"' + (!c.on || c.nights <= MIN_NIGHTS ? " disabled" : "") + '>-</button>' +
        '<span class="nights-val" data-nights-for="' + esc(s.id) + '">' + c.nights + ' night' + (c.nights > 1 ? "s" : "") + '</span>' +
        '<button type="button" data-night="' + esc(s.id) + '" data-delta="1" aria-label="More nights in ' + esc(s.name) + '"' + (!c.on || c.nights >= MAX_NIGHTS ? " disabled" : "") + '>+</button>' +
        (s.custom ? '<button type="button" class="custom-stop-del" data-del-custom-stop="' + esc(s.id) + '" aria-label="Remove custom stop ' + esc(s.name) + '">Remove</button>' : '') +
        '</span>' +
        '</li>';
    }).join("");
  }

  function renderChoices() {
    $("#vibe-choices").innerHTML = DATA.vibes.map(function (v) {
      var on = v.id === state.vibe;
      return '<button type="button" class="pill-choice' + (on ? " selected" : "") + '" data-vibe="' + v.id + '" aria-pressed="' + on + '">' + esc(v.label) + '</button>';
    }).join("");
    $("#budget-choices").innerHTML = DATA.budgets.map(function (b) {
      var on = b.id === state.budget;
      return '<button type="button" class="pill-choice' + (on ? " selected" : "") + '" data-budget="' + b.id + '" aria-pressed="' + on + '">' + esc(b.label) + '</button>';
    }).join("");
  }

  function cardHtml(d, slot, o, best, isVote) {
    var pk = isVote ? votePicksFor(d) : picksFor(d);
    var added = pk[slot] === o.id;
    var price = '<span class="price-pill' + (o.cost === 0 ? " free" : "") + '">' + esc(priceText(o)) + '</span>';

    /* Clean, scannable cards: max 2 tags total (time + at most 1 highlight) */
    var highlight = "";
    if (o.custom) highlight = '<span class="badge custom">Custom</span>';
    else if (best) highlight = '<span class="badge top">Top pick</span>';
    else if (o.kids && state.vibe === "family") highlight = '<span class="badge kid">Kid-friendly</span>';

    var link = "";
    if (!isVote && !o.custom) {
      if (slot === "stay") {
        link = '<a class="out-link" href="' + esc(bookingLink(o.link || o.title)) + '" target="_blank" rel="noopener sponsored">See prices on Booking.com</a>';
      } else if (o.link && o.cost > 0) {
        link = '<a class="out-link" href="' + esc(viatorLink(o.link)) + '" target="_blank" rel="noopener sponsored">Find tours on Viator</a>';
      }
    }

    var btnAttr = isVote
      ? 'data-vote-opt="' + esc(o.id) + '" data-slot="' + slot + '" data-day="' + esc(dayKey(d)) + '"'
      : 'data-add="' + esc(o.id) + '" data-slot="' + slot + '" data-day="' + esc(dayKey(d)) + '"';
    var btnLabel = isVote
      ? (added ? "Voted &#10003;" : "Vote for this")
      : (added ? "Picked &#10003;" : "+ Pick for Day " + d.num);

    var delBtn = (!isVote && o.custom)
      ? '<button type="button" class="custom-opt-del" data-del-custom-opt="' + esc(o.id) + '" data-stop-id="' + esc(d.stop.id) + '" data-slot="' + slot + '">Remove</button>'
      : '';

    return '<article class="opt-card' + (added ? " added" : "") + '" data-opt="' + esc(o.id) + '">' +
      '<div class="opt-top"><h4>' + esc(o.title) + '</h4>' + price + '</div>' +
      '<p class="opt-desc">' + esc(o.desc) + '</p>' +
      '<div class="opt-tags"><span class="chip">' + esc(o.time) + '</span>' + highlight + '</div>' +
      '<div class="opt-actions">' +
      '<button type="button" class="btn add-btn' + (added ? " is-added" : "") + '" ' + btnAttr + '>' + btnLabel + '</button>' +
      link + delBtn + '</div></article>';
  }

  function customPickFormHtml(d) {
    var dk = dayKey(d);
    var isOpen = openCustomPickDayKey === dk;
    return '<div class="day-custom-bar">' +
      '<span>Have your own spot in mind for ' + esc(d.stop.name) + '?</span>' +
      '<button type="button" class="btn ghost small" data-toggle-custom-pick="' + esc(dk) + '">' + (isOpen ? "Close Custom Form" : "+ Add Custom Pick") + '</button>' +
      '</div>' +
      '<form class="inline-form custom-pick-form" data-custom-pick-form="' + esc(dk) + '" data-stop-id="' + esc(d.stop.id) + '"' + (isOpen ? '' : ' hidden') + '>' +
      '<div class="form-grid-pick">' +
      '<div class="form-field">' +
      '<label>Category</label>' +
      '<select name="slot">' +
      SLOTS.map(function (sl) { return '<option value="' + sl.id + '">' + esc(sl.label) + '</option>'; }).join("") +
      '</select>' +
      '</div>' +
      '<div class="form-field">' +
      '<label>Title</label>' +
      '<input name="title" type="text" maxlength="70" placeholder="e.g. Sunset lookout picnic" required>' +
      '</div>' +
      '<div class="form-field">' +
      '<label>Est. cost (A$)</label>' +
      '<input name="cost" type="number" min="0" max="9999" step="1" value="0">' +
      '</div>' +
      '<div class="form-field full">' +
      '<label>Short note (optional)</label>' +
      '<input name="desc" type="text" maxlength="140" placeholder="e.g. Grab snacks in town and watch the sunset from the headland">' +
      '</div>' +
      '</div>' +
      '<div class="form-actions">' +
      '<button type="submit" class="btn primary">Add &amp; Pick for Day ' + d.num + '</button>' +
      '<button type="button" class="btn ghost" data-toggle-custom-pick="' + esc(dk) + '">Cancel</button>' +
      '</div>' +
      '</form>';
  }

  function renderDays() {
    var days = buildDays();
    if (activeDay >= days.length) activeDay = Math.max(0, days.length - 1);
    var tabs = $("#day-tabs");
    if (!days.length) {
      tabs.innerHTML = "";
      $("#day-panels").innerHTML = '<p class="empty">No stops selected. Go back to Step 1 and switch on at least one stop.</p>';
      renderMaps();
      return;
    }
    tabs.innerHTML = days.map(function (d, i) {
      var pk = picksFor(d);
      var count = SLOTS.filter(function (sl) { return pk[sl.id]; }).length;
      return '<button type="button" class="day-tab' + (i === activeDay ? " active" : "") + '" data-daytab="' + i + '">Day ' + d.num +
        (count === 4 ? '<span class="tab-done">&#10003;</span>' : '') +
        '<small>' + esc(d.stop.name) + '</small></button>';
    }).join("");

    $("#day-panels").innerHTML = days.map(function (d, i) {
      var driveLine = d.stop.custom && d.stop.driveNote
        ? 'Drive from ' + esc(d.driveFrom) + ' <span class="chip drive-chip">' + esc(d.stop.driveNote) + '</span>'
        : 'Drive from ' + esc(d.driveFrom) + ' <span class="chip drive-chip">' + driveText(d.mins) + ' &middot; ' + d.km + ' km</span>';
      var head = '<div class="day-head"><div><h3>Day ' + d.num + ': ' + esc(d.stop.name) + '</h3>' +
        '<p class="day-sub">' + (d.arrive ? driveLine : 'Another day in ' + esc(d.stop.name)) + '</p></div>' +
        '<button type="button" class="btn ghost small" data-surprise="' + i + '">Surprise me for Day ' + d.num + '</button></div>';

      var customBar = customPickFormHtml(d);

      var groups = SLOTS.map(function (sl) {
        var opts = sortedOptions(d.stop, sl.id);
        var body = opts.length
          ? '<div class="opt-grid">' + opts.map(function (o, j) { return cardHtml(d, sl.id, o, j === 0 && !o.custom, false); }).join("") + '</div>'
          : '<div class="slot-empty-note">No ' + esc(sl.label.toLowerCase()) + ' cards for this custom stop yet. Tap <strong>+ Add Custom Pick</strong> above to add your own!</div>';
        return '<section class="slot-group"><h4 class="slot-title">' + sl.label + '</h4>' + body + '</section>';
      }).join("");
      return '<div class="day-panel' + (i === activeDay ? " active" : "") + '" data-daypanel="' + i + '">' + head + customBar + groups + '</div>';
    }).join("");

    renderMaps();
  }

  function renderItinerary() {
    var days = buildDays(), t = budgetTotals(), p = party();
    if (!days.length) { $("#itinerary").innerHTML = '<p class="empty">Switch on at least one stop in Step 1 to see your itinerary.</p>'; return; }
    var head = '<div class="itin-head"><div><h2>' + esc(route().name) + '</h2>' +
      '<p class="hint">' + days.length + ' ' + (days.length === 1 ? "day" : "days") + ' &middot; ' + esc(vibeLabel(state.vibe)) + ' (' + p + (p === 1 ? " person" : " people") + ') &middot; ' + esc(budgetObj().label) + '</p></div>' +
      '<span class="chip drive-chip">Total drive ' + driveText(t.mins) + ' &middot; ' + t.km + ' km</span></div>';

    var body = days.map(function (d, i) {
      var pk = picksFor(d);
      var rows = SLOTS.map(function (sl) {
        var o = pk[sl.id] && findOption(d.stop, sl.id, pk[sl.id]);
        if (!o) {
          return '<div class="itin-row empty-row"><span class="itin-slot">' + sl.label + '</span><span class="itin-title muted">Not picked yet</span>' +
            '<button type="button" class="link-btn edit-day" data-edit="' + i + '">Pick one</button></div>';
        }
        var out = "";
        if (!o.custom) {
          if (sl.id === "stay") out = '<a class="out-link" href="' + esc(bookingLink(o.link || o.title)) + '" target="_blank" rel="noopener sponsored">Booking.com</a>';
          else if (o.link && o.cost > 0) out = '<a class="out-link" href="' + esc(viatorLink(o.link)) + '" target="_blank" rel="noopener sponsored">Viator</a>';
        }
        var lineCost = sl.id === "stay" ? o.cost * t.rooms : o.cost * p;
        return '<div class="itin-row"><span class="itin-slot">' + sl.label + '</span>' +
          '<div class="itin-info"><strong>' + esc(o.title) + (o.custom ? ' <span class="badge custom">Custom</span>' : '') + '</strong><span>' + esc(o.desc) + '</span></div>' +
          '<span class="itin-cost">' + (lineCost === 0 ? "Free" : "Est. " + money(lineCost)) + '</span>' +
          '<div class="itin-links">' + out +
          '<button type="button" class="link-btn remove-btn" data-remove="' + esc(dayKey(d)) + '" data-slot="' + sl.id + '">Remove</button></div></div>';
      }).join("");
      var driveChip = d.stop.custom && d.stop.driveNote
        ? '<span class="chip drive-chip">From ' + esc(d.driveFrom) + ': ' + esc(d.stop.driveNote) + '</span>'
        : '<span class="chip drive-chip">From ' + esc(d.driveFrom) + ': ' + driveText(d.mins) + ' &middot; ' + d.km + ' km</span>';
      return '<section class="itin-day"><header class="itin-day-head"><h3>Day ' + d.num + ': ' + esc(d.stop.name) + '</h3>' +
        (d.arrive ? driveChip : '<span class="chip">Stay in ' + esc(d.stop.name) + '</span>') +
        '<button type="button" class="link-btn edit-day" data-edit="' + i + '">Edit day</button></header>' + rows + '</section>';
    }).join("");

    var budget = '<section class="budget-box"><h3>Rough Budget Estimate (AUD)</h3>' +
      '<p class="hint">Based on ' + p + (p === 1 ? " traveller" : " travellers") + ', ' + t.rooms + (t.rooms === 1 ? " room" : " rooms") + ' per night, and petrol at A$0.16/km.</p>' +
      '<dl class="budget-grid">' +
      '<div><dt>Stays</dt><dd>' + money(t.stays) + '</dd></div>' +
      '<div><dt>Activities</dt><dd>' + money(t.activities) + '</dd></div>' +
      '<div><dt>Food &amp; Coffee</dt><dd>' + money(t.food) + '</dd></div>' +
      '<div><dt>Est. Fuel (' + t.km + ' km)</dt><dd>' + money(t.fuel) + '</dd></div>' +
      '<div class="budget-total"><dt>Total Est. AUD</dt><dd>' + money(t.total) + '</dd></div>' +
      '</dl></section>';

    $("#itinerary").innerHTML = head + body + budget;
  }

  function renderSummary() {
    var days = buildDays(), t = budgetTotals(), slotsTotal = days.length * 4, picked = 0;
    days.forEach(function (d) {
      var pk = picksFor(d);
      SLOTS.forEach(function (sl) { if (pk[sl.id]) picked++; });
    });
    $("#summary").innerHTML =
      '<h3>Trip Summary</h3>' +
      '<p class="sum-route">' + esc(route().name) + '</p>' +
      '<ul class="sum-list">' +
      '<li><span>Days</span><strong>' + days.length + '</strong></li>' +
      '<li><span>Crew</span><strong>' + esc(vibeLabel(state.vibe)) + '</strong></li>' +
      '<li><span>Budget</span><strong>' + esc(budgetObj().label) + '</strong></li>' +
      '<li><span>Driving</span><strong>' + driveText(t.mins) + '</strong></li>' +
      '<li><span>Picks made</span><strong>' + picked + ' of ' + slotsTotal + '</strong></li>' +
      '</ul>' +
      '<div class="sum-total"><span>Total Est. AUD</span><strong id="sum-total">' + money(t.total) + '</strong></div>' +
      '<ol class="sum-days">' + days.map(function (d) {
        var pk = picksFor(d), n = SLOTS.filter(function (sl) { return pk[sl.id]; }).length;
        return '<li><span>Day ' + d.num + ' &middot; ' + esc(d.stop.name) + '</span><span class="dot' + (n === 4 ? " full" : "") + '">' + n + '/4</span></li>';
      }).join("") + '</ol>' +
      '<p class="small-note">Estimates only.</p>';
  }

  function renderSteps() {
    $all(".step-btn").forEach(function (b) {
      var n = +b.dataset.step;
      b.classList.toggle("active", n === step);
      b.setAttribute("aria-current", n === step ? "step" : "false");
    });
    $all(".step-panel").forEach(function (p) { p.classList.toggle("active", +p.dataset.panel === step); });
  }

  /* ---------- rendering: Family Vote Mode ---------- */
  function renderVoteMode() {
    var days = buildDays();
    if (voteActiveDay >= days.length) voteActiveDay = Math.max(0, days.length - 1);

    $("#vote-route-title").textContent = "Vote on our " + route().name + " trip";
    var totalSlots = days.length * SLOTS.length;
    var pickedCount = 0;
    days.forEach(function (d) {
      var pk = votePicksFor(d);
      SLOTS.forEach(function (sl) { if (pk[sl.id]) pickedCount++; });
    });

    $("#vote-day-counter").textContent = "Day " + (days.length ? voteActiveDay + 1 : 0) + " of " + days.length;
    $("#vote-picks-counter").textContent = pickedCount + " of " + totalSlots + " picks";
    var pct = totalSlots ? Math.round((pickedCount / totalSlots) * 100) : 0;
    $("#vote-progress-fill").style.width = pct + "%";

    $("#vote-day-tabs").innerHTML = days.map(function (d, i) {
      var pk = votePicksFor(d);
      var n = SLOTS.filter(function (sl) { return pk[sl.id]; }).length;
      return '<button type="button" class="day-tab' + (i === voteActiveDay ? " active" : "") + '" data-votedaytab="' + i + '">Day ' + d.num +
        (n === 4 ? '<span class="tab-done">&#10003;</span>' : '') +
        '<small>' + esc(d.stop.name) + ' (' + n + '/4)</small></button>';
    }).join("");

    $("#vote-day-panels").innerHTML = days.map(function (d, i) {
      var driveLine = d.stop.custom && d.stop.driveNote
        ? 'Drive from ' + esc(d.driveFrom) + ' <span class="chip drive-chip">' + esc(d.stop.driveNote) + '</span>'
        : 'Drive from ' + esc(d.driveFrom) + ' <span class="chip drive-chip">' + driveText(d.mins) + ' &middot; ' + d.km + ' km</span>';
      var head = '<div class="day-head"><div><h3>Day ' + d.num + ': ' + esc(d.stop.name) + '</h3>' +
        '<p class="day-sub">' + (d.arrive ? driveLine : 'Another day in ' + esc(d.stop.name)) + '</p></div></div>';
      var groups = SLOTS.map(function (sl) {
        var opts = sortedOptions(d.stop, sl.id);
        var body = opts.length
          ? '<div class="opt-grid">' + opts.map(function (o, j) { return cardHtml(d, sl.id, o, j === 0 && !o.custom, true); }).join("") + '</div>'
          : '<div class="slot-empty-note">No options listed for ' + esc(sl.label.toLowerCase()) + ' at this custom stop.</div>';
        return '<section class="slot-group"><h4 class="slot-title">' + sl.label + '</h4>' + body + '</section>';
      }).join("");
      return '<div class="day-panel' + (i === voteActiveDay ? " active" : "") + '" data-votedaypanel="' + i + '">' + head + groups + '</div>';
    }).join("");

    $("#vote-prev-day").disabled = voteActiveDay <= 0;
    $("#vote-next-day").disabled = voteActiveDay >= days.length - 1;
  }

  function buildVotePayload(voterName) {
    var days = buildDays();
    var compactPicks = {};
    var summaryLines = [voterName + "'s votes for " + route().name + ":"];
    days.forEach(function (d) {
      var dk = dayKey(d);
      var pk = votePicksFor(d);
      var arr = SLOTS.map(function (sl) { return pk[sl.id] || 0; });
      if (arr.some(function (x) { return x; })) compactPicks[dk] = arr;
      var dayParts = [];
      SLOTS.forEach(function (sl) {
        var o = pk[sl.id] && findOption(d.stop, sl.id, pk[sl.id]);
        if (o) dayParts.push(sl.label + ": " + o.title);
      });
      if (dayParts.length) summaryLines.push("Day " + d.num + " (" + d.stop.name + ") - " + dayParts.join(" | "));
    });
    var token = "OPENROAD-VOTE:" + b64Encode({ n: voterName, r: state.route, p: compactPicks });
    summaryLines.push(token);
    return { message: summaryLines.join("\n"), token: token };
  }

  /* ---------- Family Vote Tally ---------- */
  function parseVotesFromText(raw) {
    var re = /OPENROAD-VOTE:([A-Za-z0-9_-]+)/g;
    var match, byName = {}, order = [], wrongRoute = 0;
    while ((match = re.exec(raw)) !== null) {
      var obj = b64Decode(match[1]);
      if (!obj || !obj.n || !obj.p) continue;
      if (obj.r && obj.r !== state.route) { wrongRoute++; continue; }
      var name = String(obj.n).trim().slice(0, 32) || "Family member";
      var norm = name.toLowerCase();
      if (excludedVoters[norm]) continue;
      if (!byName[norm]) order.push(norm);
      byName[norm] = { name: name, norm: norm, picks: obj.p };
    }
    return {
      voters: order.map(function (k) { return byName[k]; }),
      wrongRoute: wrongRoute
    };
  }

  function computeTally(voters) {
    var days = buildDays();
    return days.map(function (d) {
      var dk = dayKey(d);
      var slotResults = SLOTS.map(function (sl, sIdx) {
        var counts = {};
        voters.forEach(function (v) {
          var arr = v.picks[dk];
          var optId = Array.isArray(arr) ? arr[sIdx] : null;
          if (!optId) return;
          var o = findOption(d.stop, sl.id, optId);
          if (!o) return;
          if (!counts[optId]) counts[optId] = { opt: o, voters: [] };
          counts[optId].voters.push(v.name);
        });
        var entries = Object.keys(counts).map(function (k) { return counts[k]; })
          .sort(function (a, b) { return b.voters.length - a.voters.length; });
        var maxVotes = entries.length ? entries[0].voters.length : 0;
        var tiedTop = entries.filter(function (e) { return e.voters.length === maxVotes && maxVotes > 0; });
        var isTie = tiedTop.length > 1;
        var overrideKey = dk + "|" + sl.id;
        var winnerId = null;
        if (tiedTop.length) {
          var ov = tieOverrides[overrideKey];
          if (ov && tiedTop.some(function (e) { return e.opt.id === ov; })) winnerId = ov;
          else winnerId = tiedTop[0].opt.id;
        }
        return { slot: sl, entries: entries, maxVotes: maxVotes, isTie: isTie, winnerId: winnerId, overrideKey: overrideKey };
      });
      return { day: d, slots: slotResults };
    });
  }

  function renderTally() {
    var raw = $("#tally-input").value || "";
    var parsed = parseVotesFromText(raw);
    var voters = parsed.voters;
    var bar = $("#tally-voters-bar");
    var res = $("#tally-results");
    var lockBtn = $("#lock-in-winners");

    if (!voters.length) {
      bar.innerHTML = parsed.wrongRoute
        ? '<div class="tally-warn">Found ' + parsed.wrongRoute + ' vote(s) for a different route. Switch to that route in Step 1 to tally them.</div>'
        : '<span class="small-note">No votes detected yet. Paste one or more OPENROAD-VOTE:... messages above.</span>';
      res.innerHTML = "";
      lockBtn.disabled = true;
      return;
    }

    var chipsHtml = '<strong>' + voters.length + ' vote' + (voters.length === 1 ? "" : "s") + ' tallied:</strong>' +
      voters.map(function (v) {
        return '<span class="voter-chip">' + esc(v.name) +
          '<button type="button" data-remove-voter="' + esc(v.norm) + '" aria-label="Remove ' + esc(v.name) + '">&times;</button></span>';
      }).join("");
    if (parsed.wrongRoute) {
      chipsHtml += '<div class="tally-warn">Ignored ' + parsed.wrongRoute + ' vote(s) from a different route.</div>';
    }
    bar.innerHTML = chipsHtml;

    var tally = computeTally(voters);
    var html = tally.map(function (dayRes) {
      var d = dayRes.day;
      var slotsHtml = dayRes.slots.map(function (sr) {
        if (!sr.entries.length) {
          return '<div class="tally-slot"><div class="tally-slot-head"><span class="tally-slot-name">' + sr.slot.label + '</span><span class="small-note">No votes</span></div></div>';
        }
        var optsHtml = sr.entries.map(function (e) {
          var isWin = e.opt.id === sr.winnerId;
          var isTiedCandidate = sr.isTie && e.voters.length === sr.maxVotes;
          var tag = isTiedCandidate ? "button" : "div";
          var attrs = isTiedCandidate
            ? ' type="button" class="tally-opt tie-pickable' + (isWin ? " winner" : "") + '" data-tie-key="' + esc(sr.overrideKey) + '" data-tie-opt="' + esc(e.opt.id) + '"'
            : ' class="tally-opt' + (isWin ? " winner" : "") + '"';
          return '<' + tag + attrs + '>' +
            '<span class="tally-opt-left"><span class="tally-opt-title">' + esc(e.opt.title) + '</span>' +
            '<span class="tally-opt-voters">Voted by: ' + esc(e.voters.join(", ")) + '</span></span>' +
            '<span class="tally-opt-right"><span class="vote-count-pill">' + e.voters.length + ' vote' + (e.voters.length === 1 ? "" : "s") + '</span>' +
            (isWin ? '<span class="winner-badge">&#127942; Winner</span>' : '') + '</span>' +
            '</' + tag + '>';
        }).join("");
        return '<div class="tally-slot"><div class="tally-slot-head"><span class="tally-slot-name">' + sr.slot.label + '</span>' +
          (sr.isTie ? '<span class="tie-pill">Tie - tap your pick</span>' : '') + '</div>' +
          '<div class="tally-opt-list">' + optsHtml + '</div></div>';
      }).join("");
      return '<section class="tally-day"><h4>Day ' + d.num + ': ' + esc(d.stop.name) + '</h4>' + slotsHtml + '</section>';
    }).join("");

    res.innerHTML = html;
    lockBtn.disabled = false;
  }

  /* ---------- Google Form Script & Plain Questions ---------- */
  function generateGoogleFormScript() {
    var r = route();
    var days = buildDays();
    var title = "OpenRoad AU Family Vote: " + r.name + " (" + days.length + " Days)";
    var intro = "Vote for your favourite activities, food stops and places to stay on our " + r.name +
      " road trip (" + vibeLabel(state.vibe) + ", " + budgetObj().label + "). Prices are rough estimates in AUD.";

    var lines = [
      "function createRoadTripPoll() {",
      "  var form = FormApp.create(" + JSON.stringify(title) + ");",
      "  form.setDescription(" + JSON.stringify(intro) + ");",
      "  form.addTextItem().setTitle(" + JSON.stringify("Your name") + ").setRequired(true);",
      ""
    ];

    days.forEach(function (d) {
      var headerTitle = "Day " + d.num + ": " + d.stop.name;
      var headerHelp = d.arrive
        ? "Drive from " + d.driveFrom + " (" + (d.stop.custom && d.stop.driveNote ? d.stop.driveNote : driveText(d.mins) + ", " + d.km + " km") + ")"
        : "Night " + d.nightAtStop + " in " + d.stop.name;
      lines.push("  form.addSectionHeaderItem().setTitle(" + JSON.stringify(headerTitle) + ").setHelpText(" + JSON.stringify(headerHelp) + ");");

      SLOTS.forEach(function (sl) {
        var opts = sortedOptions(d.stop, sl.id);
        var qTitle = "Day " + d.num + " (" + d.stop.name + ") - " + sl.label;
        if (opts.length) {
          var choices = opts.map(function (o) {
            return o.title + " (" + priceText(o) + ")";
          });
          lines.push("  form.addMultipleChoiceItem()");
          lines.push("    .setTitle(" + JSON.stringify(qTitle) + ")");
          lines.push("    .setChoiceValues(" + JSON.stringify(choices) + ")");
          lines.push("    .setRequired(true);");
        } else {
          lines.push("  form.addTextItem()");
          lines.push("    .setTitle(" + JSON.stringify(qTitle + " (suggest an idea)") + ")");
          lines.push("    .setRequired(false);");
        }
      });
      lines.push("");
    });

    lines.push("  Logger.log('Shareable Form URL: ' + form.getPublishedUrl());");
    lines.push("  Logger.log('Edit Form URL: ' + form.getEditUrl());");
    lines.push("}");
    return lines.join("\n");
  }

  function generateQuestionsList() {
    var r = route();
    var days = buildDays();
    var lines = [
      "OpenRoad AU Family Vote: " + r.name + " (" + days.length + " Days)",
      "Crew: " + vibeLabel(state.vibe) + " | Budget: " + budgetObj().label,
      "",
      "Q1. Your name (short answer)",
      ""
    ];
    var qNum = 1;
    days.forEach(function (d) {
      lines.push("=== Day " + d.num + ": " + d.stop.name + " ===");
      SLOTS.forEach(function (sl) {
        qNum++;
        var opts = sortedOptions(d.stop, sl.id);
        lines.push("Q" + qNum + ". Day " + d.num + " (" + d.stop.name + ") - " + sl.label);
        if (opts.length) {
          opts.forEach(function (o) {
            lines.push("  - " + o.title + " (" + priceText(o) + ")");
          });
        } else {
          lines.push("  - (Open suggestion)");
        }
      });
      lines.push("");
    });
    return lines.join("\n");
  }

  function renderGformModal() {
    var days = buildDays();
    var totalQuestions = 1 + days.length * SLOTS.length;
    $("#gform-summary").textContent = route().name + ": " + days.length + " day" + (days.length === 1 ? "" : "s") +
      ", " + totalQuestions + " questions ready to build.";
    $all(".preview-tab").forEach(function (b) {
      var on = b.dataset.gformTab === gformTab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    $("#gform-preview").textContent = gformTab === "script" ? generateGoogleFormScript() : generateQuestionsList();
  }

  /* ---------- modals & mode switching ---------- */
  function openModal(id) {
    var m = $("#" + id);
    if (!m) return;
    m.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal(id) {
    var m = $("#" + id);
    if (!m) return;
    m.hidden = true;
    if ($all(".modal-backdrop:not([hidden])").length === 0) {
      document.body.style.overflow = "";
    }
  }
  function closeAllModals() {
    $all(".modal-backdrop").forEach(function (m) { m.hidden = true; });
    document.body.style.overflow = "";
  }

  function openShareVoteModal() {
    var url = buildVoteUrl();
    var days = buildDays();
    var msg = "Hey everyone! Vote on our " + route().name + " road trip (" + days.length + " days). Tap the link, pick your favourites for each day, then paste your vote back here:\n" + url;
    $("#share-vote-url").value = url;
    $("#share-vote-msg").value = msg;
    openModal("share-vote-modal");
    copyText(url, function () {
      $("#share-vote-status").textContent = "Vote link copied! Paste it straight into WhatsApp or iMessage.";
      toast("Family vote link copied");
    });
  }

  function enterVoteMode(newState) {
    if (newState) state = newState;
    voteMode = true;
    voteActiveDay = 0;
    votePicks = {};
    closeAllModals();
    $("#planner-shell").hidden = true;
    $("#vote-shell").hidden = false;
    $("#vote-copied-box").hidden = true;
    renderVoteMode();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function exitVoteMode() {
    voteMode = false;
    $("#vote-shell").hidden = true;
    $("#planner-shell").hidden = false;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderAll() {
    if (voteMode) { renderVoteMode(); return; }
    renderRouteCards();
    renderRouteHero();
    renderStops();
    renderChoices();
    renderDays();
    renderItinerary();
    renderSummary();
    renderSteps();
    syncHash();
  }

  function goStep(n) {
    step = n;
    renderSteps();
    if (n === 2) renderMaps();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  function handleMapPinActivate(stopId, mode) {
    var s = findStopById(stopId);
    if (!s) return;
    if (mode === "step2") {
      var days = buildDays();
      var idx = -1;
      for (var i = 0; i < days.length; i++) {
        if (days[i].stop.id === stopId) { idx = i; break; }
      }
      if (idx >= 0) {
        activeDay = idx;
        renderDays();
        var pnl = $(".day-panel.active");
        if (pnl) pnl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        toast("Switch on " + s.name + " in Step 1 to plan days there");
      }
      return;
    }
    mapSelectedStopId = stopId;
    renderStops();
    renderMaps();
    var row = document.querySelector('[data-stop-row="' + stopId + '"]');
    if (row) row.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ---------- events ---------- */
  function bind() {
    document.addEventListener("click", function (e) {
      if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
        closeModal(e.target.id);
        return;
      }

      /* Interactive SVG map pin click */
      var pin = e.target.closest && e.target.closest(".map-pin-btn");
      if (pin && pin.dataset.mapStop) {
        handleMapPinActivate(pin.dataset.mapStop, pin.dataset.mapMode || "step1");
        return;
      }

      var t = e.target.closest("button, a");
      if (!t) return;

      if (t.dataset.closeModal) { closeModal(t.dataset.closeModal); return; }

      /* Custom stop form toggle & remove */
      if (t.id === "toggle-custom-stop-btn") {
        var form = $("#custom-stop-form");
        form.hidden = !form.hidden;
        if (!form.hidden) { $("#cs-name").focus(); }
        return;
      }
      if (t.id === "cancel-custom-stop-btn") {
        $("#custom-stop-form").hidden = true;
        return;
      }
      if (t.dataset.delCustomStop) {
        var delId = t.dataset.delCustomStop;
        var anyOtherOn = allStops().some(function (s) { return s.id !== delId && state.stops[s.id] && state.stops[s.id].on; });
        if (!anyOtherOn) {
          toast("Keep at least one active stop on the route");
          return;
        }
        state.customStops = (state.customStops || []).filter(function (cs) { return cs.id !== delId; });
        delete state.stops[delId];
        if (state.customOptions) delete state.customOptions[delId];
        Object.keys(state.picks).forEach(function (k) {
          if (k.indexOf(delId + ":") === 0) delete state.picks[k];
        });
        if (mapSelectedStopId === delId) mapSelectedStopId = null;
        renderAll();
        toast("Custom stop removed");
        return;
      }

      /* Custom pick form toggle & remove */
      if (t.dataset.toggleCustomPick) {
        var dk = t.dataset.toggleCustomPick;
        openCustomPickDayKey = openCustomPickDayKey === dk ? null : dk;
        renderDays();
        if (openCustomPickDayKey) {
          var inp = document.querySelector('[data-custom-pick-form="' + dk + '"] input[name="title"]');
          if (inp) inp.focus();
        }
        return;
      }
      if (t.dataset.delCustomOpt) {
        var optId = t.dataset.delCustomOpt;
        var stId = t.dataset.stopId;
        var slotId = t.dataset.slot;
        if (state.customOptions && state.customOptions[stId] && state.customOptions[stId][slotId]) {
          state.customOptions[stId][slotId] = state.customOptions[stId][slotId].filter(function (o) { return o.id !== optId; });
        }
        Object.keys(state.picks).forEach(function (k) {
          if (state.picks[k] && state.picks[k][slotId] === optId) delete state.picks[k][slotId];
        });
        renderDays(); renderItinerary(); renderSummary(); syncHash();
        toast("Custom pick removed");
        return;
      }

      /* Family Vote actions */
      if (t.dataset.action === "send-vote") { openShareVoteModal(); return; }
      if (t.dataset.action === "open-tally") {
        excludedVoters = {};
        tieOverrides = {};
        openModal("tally-modal");
        renderTally();
        setTimeout(function () { $("#tally-input").focus(); }, 50);
        return;
      }
      if (t.dataset.action === "open-gform") {
        gformTab = "script";
        renderGformModal();
        openModal("gform-modal");
        return;
      }

      if (t.id === "copy-vote-url-btn") {
        copyText($("#share-vote-url").value, function () { toast("Vote link copied"); });
        return;
      }
      if (t.id === "copy-vote-msg-btn") {
        copyText($("#share-vote-msg").value, function () { toast("Invite message and link copied"); });
        return;
      }
      if (t.id === "preview-vote-mode-btn") {
        var url = buildVoteUrl();
        try { history.replaceState(null, "", url); } catch (err) {}
        enterVoteMode();
        return;
      }
      if (t.id === "exit-vote-mode") { exitVoteMode(); return; }

      /* Vote mode controls */
      if (t.dataset.votedaytab !== undefined) {
        voteActiveDay = +t.dataset.votedaytab;
        renderVoteMode();
        return;
      }
      if (t.id === "vote-prev-day") {
        if (voteActiveDay > 0) { voteActiveDay--; renderVoteMode(); window.scrollTo({ top: 0, behavior: "smooth" }); }
        return;
      }
      if (t.id === "vote-next-day") {
        var ds = buildDays();
        if (voteActiveDay < ds.length - 1) { voteActiveDay++; renderVoteMode(); window.scrollTo({ top: 0, behavior: "smooth" }); }
        return;
      }
      if (t.dataset.voteOpt) {
        var vk = t.dataset.day, vsl = t.dataset.slot;
        votePicks[vk] = votePicks[vk] || {};
        if (votePicks[vk][vsl] === t.dataset.voteOpt) delete votePicks[vk][vsl];
        else votePicks[vk][vsl] = t.dataset.voteOpt;
        renderVoteMode();
        return;
      }
      if (t.id === "copy-my-vote" || t.id === "copy-my-vote-again") {
        var nameInput = $("#voter-name");
        var vName = (nameInput.value || "").trim();
        if (!vName) {
          toast("Pop your name in first so everyone knows who voted!");
          nameInput.focus();
          return;
        }
        var payload = buildVotePayload(vName);
        $("#vote-copied-text").value = payload.message;
        $("#vote-copied-box").hidden = false;
        copyText(payload.message, function () {
          toast("Vote copied! Paste it in the family chat");
        });
        $("#vote-copied-box").scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      /* Tally modal controls */
      if (t.dataset.removeVoter) {
        excludedVoters[t.dataset.removeVoter] = true;
        renderTally();
        return;
      }
      if (t.dataset.tieKey) {
        tieOverrides[t.dataset.tieKey] = t.dataset.tieOpt;
        renderTally();
        return;
      }
      if (t.id === "lock-in-winners") {
        var parsed = parseVotesFromText($("#tally-input").value || "");
        if (!parsed.voters.length) return;
        var tally = computeTally(parsed.voters);
        tally.forEach(function (dayRes) {
          var dk = dayKey(dayRes.day);
          state.picks[dk] = state.picks[dk] || {};
          dayRes.slots.forEach(function (sr) {
            if (sr.winnerId) state.picks[dk][sr.slot.id] = sr.winnerId;
          });
        });
        closeModal("tally-modal");
        step = 3;
        renderAll();
        toast("Family vote winners locked in!");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      /* Google Form modal controls */
      if (t.dataset.gformTab) {
        gformTab = t.dataset.gformTab;
        renderGformModal();
        return;
      }
      if (t.id === "copy-gform-script") {
        copyText(generateGoogleFormScript(), function () {
          toast("Google Form script copied! Paste it into script.new");
        });
        return;
      }
      if (t.id === "copy-gform-questions") {
        copyText(generateQuestionsList(), function () {
          toast("Questions list copied!");
        });
        return;
      }

      /* Organiser planner controls */
      if (t.dataset.step) { goStep(+t.dataset.step); return; }
      if (t.dataset.route) {
        if (t.dataset.route !== state.route) {
          var keep = { vibe: state.vibe, budget: state.budget };
          state = defaultState(t.dataset.route);
          state.vibe = keep.vibe; state.budget = keep.budget;
          activeDay = 0;
          mapSelectedStopId = null;
          openCustomPickDayKey = null;
          renderAll();
        }
        return;
      }
      if (t.dataset.night) {
        var c = state.stops[t.dataset.night];
        if (!c) return;
        c.nights = Math.min(MAX_NIGHTS, Math.max(MIN_NIGHTS, c.nights + (+t.dataset.delta)));
        renderAll(); return;
      }
      if (t.dataset.vibe) { state.vibe = t.dataset.vibe; renderAll(); return; }
      if (t.dataset.budget) { state.budget = t.dataset.budget; renderAll(); return; }
      if (t.dataset.daytab !== undefined) { activeDay = +t.dataset.daytab; renderDays(); return; }
      if (t.dataset.add) {
        var k = t.dataset.day, sl = t.dataset.slot;
        state.picks[k] = state.picks[k] || {};
        if (state.picks[k][sl] === t.dataset.add) delete state.picks[k][sl];
        else state.picks[k][sl] = t.dataset.add;
        renderDays(); renderItinerary(); renderSummary(); syncHash();
        return;
      }
      if (t.dataset.surprise !== undefined) {
        var days = buildDays(), i = +t.dataset.surprise, d = days[i];
        var prev = null;
        if (d.nightAtStop > 1) prev = state.picks[d.stop.id + ":" + (d.nightAtStop - 1)];
        fillDay(d, prev);
        renderDays(); renderItinerary(); renderSummary(); syncHash();
        toast("Day " + d.num + " filled with picks for " + vibeLabel(state.vibe));
        return;
      }
      if (t.id === "fill-trip") {
        var allDays = buildDays(), prevByStop = {};
        allDays.forEach(function (dd) {
          fillDay(dd, prevByStop[dd.stop.id] || null);
          prevByStop[dd.stop.id] = state.picks[dayKey(dd)];
        });
        renderAll();
        toast("Whole trip filled");
        return;
      }
      if (t.id === "clear-trip") {
        state.picks = {}; renderAll(); toast("All picks cleared"); return;
      }
      if (t.dataset.remove) {
        var pp = state.picks[t.dataset.remove];
        if (pp) delete pp[t.dataset.slot];
        renderDays(); renderItinerary(); renderSummary(); syncHash(); return;
      }
      if (t.dataset.edit !== undefined) {
        activeDay = +t.dataset.edit; renderDays(); goStep(2);
        var pnl = $(".day-panel.active");
        if (pnl) pnl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (t.id === "copy-link") {
        syncHash();
        var shareUrl = window.location.href;
        copyText(shareUrl, function () {
          toast("Share link copied");
          t.textContent = "Link copied!";
          setTimeout(function () { t.textContent = "Copy Share Link"; }, 2000);
        });
        return;
      }
      if (t.id === "print-trip") { window.print(); return; }
    });

    /* Form submissions: custom stop & custom pick */
    document.addEventListener("submit", function (e) {
      var form = e.target;
      if (form.id === "custom-stop-form") {
        e.preventDefault();
        var name = ($("#cs-name").value || "").trim().slice(0, 44);
        if (!name) { $("#cs-name").focus(); return; }
        var nights = Math.min(MAX_NIGHTS, Math.max(MIN_NIGHTS, parseInt($("#cs-nights").value, 10) || 1));
        var drive = parseDriveNote($("#cs-drive").value);
        var id = "cs-" + (Date.now().toString(36).slice(-5));
        state.customStops = state.customStops || [];
        state.customStops.push({
          id: id,
          name: name,
          nights: nights,
          km: drive.km,
          mins: drive.mins,
          driveNote: drive.driveNote
        });
        state.stops[id] = { on: true, nights: nights };
        mapSelectedStopId = id;
        $("#cs-name").value = "";
        $("#cs-drive").value = "";
        $("#cs-nights").value = "1";
        form.hidden = true;
        renderAll();
        toast("Added custom stop: " + name);
        return;
      }

      if (form.dataset && form.dataset.customPickForm) {
        e.preventDefault();
        var dk = form.dataset.customPickForm;
        var stopId = form.dataset.stopId;
        var slot = form.querySelector('select[name="slot"]').value;
        var title = (form.querySelector('input[name="title"]').value || "").trim().slice(0, 70);
        if (!title) return;
        var desc = (form.querySelector('input[name="desc"]').value || "").trim().slice(0, 140) || "Custom pick added for this trip.";
        var cost = Math.max(0, Math.round(Number(form.querySelector('input[name="cost"]').value) || 0));
        var optId = "co-" + (Date.now().toString(36).slice(-5));

        state.customOptions = state.customOptions || {};
        state.customOptions[stopId] = state.customOptions[stopId] || {};
        state.customOptions[stopId][slot] = state.customOptions[stopId][slot] || [];
        state.customOptions[stopId][slot].unshift({
          id: optId,
          title: title,
          desc: desc,
          cost: cost,
          unit: slot === "stay" ? "night" : "pp",
          time: "Flexible",
          vibes: ["family", "couples", "mates", "solo"],
          kids: true,
          custom: true
        });

        state.picks[dk] = state.picks[dk] || {};
        state.picks[dk][slot] = optId;
        openCustomPickDayKey = null;
        renderDays(); renderItinerary(); renderSummary(); syncHash();
        toast("Added and picked: " + title);
        return;
      }
    });

    document.addEventListener("change", function (e) {
      var inp = e.target;
      if (inp.dataset && inp.dataset.stop) {
        var on = inp.checked;
        var anyOther = allStops().some(function (s) { return s.id !== inp.dataset.stop && state.stops[s.id] && state.stops[s.id].on; });
        if (!on && !anyOther) { toast("Keep at least one stop switched on"); }
        state.stops[inp.dataset.stop].on = !on && !anyOther ? true : on;
        renderAll();
      }
    });

    $("#tally-input").addEventListener("input", function () {
      excludedVoters = {};
      renderTally();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllModals();
      if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("map-pin-btn")) {
        e.preventDefault();
        handleMapPinActivate(e.target.dataset.mapStop, e.target.dataset.mapMode || "step1");
      }
    });

    window.addEventListener("hashchange", function () {
      var vm = /vote=([^&]+)/.exec(window.location.hash);
      if (vm) {
        var vst = decodeState(vm[1]);
        if (vst) { enterVoteMode(vst); return; }
      }
      var m = /trip=([^&]+)/.exec(window.location.hash);
      if (!m) return;
      if (voteMode) {
        voteMode = false;
        $("#vote-shell").hidden = true;
        $("#planner-shell").hidden = false;
      }
      if (m[1] === encodeState(true)) return;
      var st = decodeState(m[1]);
      if (st) { state = st; renderAll(); }
    });
  }

  function init() {
    var vm = /vote=([^&]+)/.exec(window.location.hash);
    if (vm) {
      var vst = decodeState(vm[1]);
      if (vst) {
        state = vst;
        bind();
        enterVoteMode(vst);
        return;
      }
    }
    var m = /trip=([^&]+)/.exec(window.location.hash);
    var decoded = m && decodeState(m[1]);
    state = decoded || defaultState(DATA.routes[0].id);
    if (decoded && buildDays().length) step = 3;
    bind();
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
