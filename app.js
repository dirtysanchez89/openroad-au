/* OpenRoad AU v4.1 - Calm 5-step mobile-first road trip wizard with Build Your Own, Family Vote, Google Form & Kids' Itinerary (No $). Vanilla JS, no build step. */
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
  var STEP_LABELS = ["Start", "Route", "Stops", "Days", "Trip"];
  var ROUTE_STATES = {
    gor: "VIC",
    sydbyron: "NSW",
    brisnoosa: "QLD",
    adelki: "SA",
    perthmargs: "WA",
    daintree: "QLD",
    taseast: "TAS",
    phillip: "VIC"
  };
  var KIDS_BONUS_TASKS = [
    "Spot a kangaroo, wallaby or koala",
    "Find the best country bakery pie or sausage roll",
    "Take a funny crew photo at a scenic lookout",
    "Win a round of car I-Spy on the highway",
    "Collect a cool postcard, shell or fallen gum leaf",
    "Spot a classic Aussie Big Thing or roadhouse sign"
  ];
  var MIN_NIGHTS = 1;
  var MAX_NIGHTS = 5;

  var state = null;
  var step = 1;
  var maxStepReached = 1;
  var activeDay = 0;
  var s3MapExpanded = false;
  var s5MapExpanded = false;
  var mapSelectedStopId = null;
  var customPickOpen = false;
  var toastTimer = null;

  /* Kids' Itinerary state */
  var kidsViewActive = false;
  var kidsDirectMode = false;
  var kidsChecks = {};

  /* Family Vote Mode state */
  var voteMode = false;
  var voteActiveDay = 0;
  var votePicks = {};

  /* Family Hub Modal state */
  var hubTab = "send";
  var tallyRawText = "";
  var excludedVoters = {};
  var tieOverrides = {};
  var gformView = "script";

  /* ---------- Core Helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return "A$" + Math.round(n).toLocaleString("en-AU"); }
  function routeObj() {
    return DATA.routes.filter(function (r) { return r.id === state.route; })[0] || DATA.routes[0];
  }
  function vibeLabel(id) {
    var v = DATA.vibes.filter(function (x) { return x.id === id; })[0];
    return v ? v.label : id;
  }
  function budgetObj() {
    return DATA.budgets.filter(function (b) { return b.id === state.budget; })[0] || DATA.budgets[1];
  }
  function partySize() { return DATA.partySize[state.vibe] || 2; }
  function driveText(mins) {
    if (!mins || mins <= 0) return "Short hop";
    if (mins < 60) return mins + " min";
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    return h + " hr" + (h > 1 ? "s" : "") + (m ? " " + m + " min" : "");
  }
  function isPlaceholder(v) { return !v || /^YOUR_/.test(v); }
  function priceText(o) {
    return o.cost === 0 ? "Free" : "Est. " + money(o.cost) + (o.unit === "night" ? "/night" : " pp");
  }
  function tripTitle() {
    if (state.mode === "custom") {
      return (state.customTitle && state.customTitle.trim()) || "My Aussie Road Trip";
    }
    return routeObj().name;
  }
  function tripStartTown() {
    if (state.mode === "custom") {
      return (state.customStart && state.customStart.trim()) || "Start";
    }
    return routeObj().start;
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
    } catch (e) {
      return null;
    }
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

  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2800);
  }

  function parseDriveNote(note) {
    var raw = String(note || "").trim();
    var mins = 0;
    var hrMatch = /(\d+(?:\.\d+)?)\s*(?:hrs?|hours?|h)\b/i.exec(raw);
    var minMatch = /(\d+)\s*(?:mins?|minutes?|m)\b/i.exec(raw);
    if (hrMatch) mins += Math.round(parseFloat(hrMatch[1]) * 60);
    if (minMatch) mins += parseInt(minMatch[1], 10);
    var kmMatch = /(\d+(?:\.\d+)?)\s*km\b/i.exec(raw);
    var km = kmMatch ? Math.round(parseFloat(kmMatch[1])) : (mins ? Math.round(mins * 1.15) : 90);
    if (!mins) mins = km ? Math.max(15, Math.round(km * 0.85)) : 60;
    return { mins: mins, km: km, driveNote: raw };
  }

  /* ---------- Affiliate Link Builders ---------- */
  function bookingLink(query) {
    var q = String(query || "").trim() + " Australia";
    var base = "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent(q);
    if (AFF.useTravelpayouts && !isPlaceholder(AFF.travelpayoutsMarker)) {
      return "https://tp.media/r?marker=" + encodeURIComponent(AFF.travelpayoutsMarker) +
        "&p=" + encodeURIComponent(AFF.travelpayoutsPromoId || "") +
        "&u=" + encodeURIComponent(base);
    }
    if (!isPlaceholder(AFF.bookingAid)) {
      return base + "&aid=" + encodeURIComponent(AFF.bookingAid);
    }
    return base;
  }

  function viatorLink(query) {
    var q = String(query || "").trim() + " Australia";
    var base = "https://www.viator.com/searchResults/all?text=" + encodeURIComponent(q);
    if (!isPlaceholder(AFF.viatorPid)) {
      return base + "&pid=" + encodeURIComponent(AFF.viatorPid) + "&mcid=" + encodeURIComponent(AFF.viatorMcid || "42383");
    }
    return base;
  }

  /* ---------- State Creation & Stops ---------- */
  function defaultState(routeId, mode) {
    var r = DATA.routes.filter(function (x) { return x.id === routeId; })[0] || DATA.routes[0];
    var stops = {};
    r.stops.forEach(function (s) {
      stops[s.id] = { on: true, nights: s.nights };
    });
    return {
      mode: mode === "custom" ? "custom" : "preplanned",
      route: r.id,
      customTitle: "",
      customStart: "",
      customStartLat: null,
      customStartLon: null,
      vibe: "family",
      budget: "mid",
      stops: stops,
      customStops: [],
      customPicks: {},
      picks: {},
      startDate: nextSaturdayISO()
    };
  }

  function genericOptionsForCustomStop(stop, slot) {
    var town = stop.name;
    var sid = stop.id;
    if (slot === "morning") {
      return [
        { id: sid + "-gm1", title: town + " morning walk and lookout", desc: "Stretch the legs along the main foreshore, park trail or local lookout.", cost: 0, unit: "pp", time: "1.5 hrs", vibes: ["family", "couples", "mates", "solo"], kids: true },
        { id: sid + "-gm2", title: town + " local guided tour or activity", desc: "Try a local boat cruise, wildlife park, bike hire or heritage tour.", cost: 45, unit: "pp", time: "2 hrs", vibes: ["family", "couples", "mates", "solo"], kids: true, link: town + " tours" }
      ];
    }
    if (slot === "afternoon") {
      return [
        { id: sid + "-ga1", title: town + " beach, river or park arvo", desc: "Slow afternoon by the water, playground or picnic reserve.", cost: 0, unit: "pp", time: "2 hrs", vibes: ["family", "couples", "mates", "solo"], kids: true },
        { id: sid + "-ga2", title: town + " local museum, gallery or winery", desc: "Explore local stories, regional produce or a relaxed tasting.", cost: 25, unit: "pp", time: "1.5 hrs", vibes: ["couples", "mates", "solo", "family"], kids: false, link: town + " attractions" }
      ];
    }
    if (slot === "food") {
      return [
        { id: sid + "-gf1", title: town + " country bakery and coffee", desc: "Fresh pies, pastries and flat whites before hitting the road.", cost: 18, unit: "pp", time: "45 min", vibes: ["family", "couples", "mates", "solo"], kids: true },
        { id: sid + "-gf2", title: town + " pub bistro or fish and chips", desc: "Classic Aussie dinner spot with easy options for the whole crew.", cost: 34, unit: "pp", time: "1.5 hrs", vibes: ["family", "couples", "mates", "solo"], kids: true }
      ];
    }
    return [
      { id: sid + "-gs1", title: town + " holiday park cabin or motel", desc: "Comfy family-friendly base with easy parking right outside your door.", cost: 195, unit: "night", time: "Overnight", vibes: ["family", "mates", "solo", "couples"], kids: true, link: town },
      { id: sid + "-gs2", title: town + " boutique stay or coastal apartment", desc: "Extra space and a great location close to town and cafes.", cost: 310, unit: "night", time: "Overnight", vibes: ["couples", "family"], kids: true, link: town + " boutique hotel" }
    ];
  }

  function customStopCoord(r, idx, placed) {
    var base = r.stops || [];
    var last = base.length ? base[base.length - 1].coord : { x: 420, y: 130 };
    var candidates = [
      { x: Math.min(585, last.x + 62), y: Math.max(46, Math.min(214, last.y - 38)) },
      { x: Math.min(585, last.x + 68), y: Math.max(46, Math.min(214, last.y + 42)) },
      { x: Math.max(60, last.x - 64), y: Math.max(46, Math.min(214, last.y + 46)) },
      { x: Math.max(60, last.x - 64), y: Math.max(46, Math.min(214, last.y - 44)) },
      { x: Math.min(585, 110 + idx * 78), y: idx % 2 === 0 ? 78 : 182 }
    ];
    var best = candidates[0];
    var bestMinDist = -1;
    candidates.forEach(function (cd) {
      var minD = 9999;
      placed.forEach(function (p) {
        var d = Math.sqrt(Math.pow(cd.x - p.x, 2) + Math.pow(cd.y - p.y, 2));
        if (d < minD) minD = d;
      });
      if (minD > bestMinDist) {
        bestMinDist = minD;
        best = cd;
      }
    });
    return best;
  }

  function allStops() {
    if (state.mode === "custom") {
      return (state.customStops || []).map(function (cs, idx) {
        return {
          id: cs.id,
          name: cs.name,
          nights: cs.nights || 1,
          km: cs.km || 90,
          mins: cs.mins || 60,
          driveNote: cs.driveNote || "",
          custom: true,
          coord: { x: 140 + idx * 90, y: 130 }
        };
      });
    }
    var r = routeObj();
    var placed = [r.map ? r.map.startCoord : { x: 80, y: 120 }];
    var base = r.stops.map(function (s) {
      if (s.coord) placed.push(s.coord);
      return s;
    });
    var extras = (state.customStops || []).map(function (cs, idx) {
      var c = customStopCoord(r, idx, placed);
      placed.push(c);
      return {
        id: cs.id,
        name: cs.name,
        nights: cs.nights || 1,
        km: cs.km || 90,
        mins: cs.mins || 60,
        driveNote: cs.driveNote || "",
        custom: true,
        coord: c
      };
    });
    return base.concat(extras);
  }

  function optionsFor(stop, slot) {
    var base = stop.custom ? genericOptionsForCustomStop(stop, slot) : (stop[slot] || []);
    var customList = (state.customPicks && state.customPicks[stop.id] && state.customPicks[stop.id][slot]) || [];
    return customList.concat(base);
  }

  function buildDays() {
    var stops = allStops();
    var days = [];
    var dayNum = 1;
    var prevTown = tripStartTown();
    stops.forEach(function (s) {
      var cfg = state.stops[s.id];
      if (!cfg || !cfg.on) return;
      var n = Math.max(MIN_NIGHTS, Math.min(MAX_NIGHTS, cfg.nights || s.nights || 1));
      for (var i = 1; i <= n; i++) {
        days.push({
          dayNum: dayNum++,
          stop: s,
          nightAtStop: i,
          totalNightsAtStop: n,
          isArrival: i === 1,
          fromTown: prevTown
        });
      }
      prevTown = s.name;
    });
    return days;
  }

  function dayKey(d) { return d.stop.id + ":" + d.nightAtStop; }
  function picksFor(d) { return state.picks[dayKey(d)] || {}; }
  function votePicksFor(d) { return votePicks[dayKey(d)] || {}; }

  function findOption(stop, slot, id) {
    var list = optionsFor(stop, slot);
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function scoreOption(o, slot) {
    var s = 0;
    if (o.vibes && o.vibes.indexOf(state.vibe) !== -1) s += 4;
    if (state.vibe === "family" && o.kids) s += 2;
    var lim = budgetObj().party;
    var cap = slot === "stay" ? lim.stay : (slot === "food" ? lim.food : lim.act);
    if (o.cost <= cap) s += 3;
    else s -= 2;
    if (o.custom) s += 5;
    return s;
  }

  function sortedOptions(stop, slot) {
    return optionsFor(stop, slot).slice().sort(function (a, b) {
      return scoreOption(b, slot) - scoreOption(a, slot);
    });
  }

  function pickBest(stop, slot, avoidId) {
    var list = sortedOptions(stop, slot);
    if (!list.length) return null;
    if (avoidId && list.length > 1) {
      var alts = list.filter(function (x) { return x.id !== avoidId; });
      if (alts.length) return alts[0];
    }
    return list[0];
  }

  function fillDay(d, shuffle) {
    var key = dayKey(d);
    var cur = state.picks[key] || {};
    var next = {};
    SLOTS.forEach(function (sl) {
      var chosen = pickBest(d.stop, sl.id, shuffle ? cur[sl.id] : null);
      if (chosen) next[sl.id] = chosen.id;
    });
    state.picks[key] = next;
  }

  function budgetTotals() {
    var days = buildDays();
    var p = partySize();
    var stays = 0, acts = 0, food = 0, km = 0;
    var seenStops = {};
    days.forEach(function (d) {
      if (!seenStops[d.stop.id]) {
        seenStops[d.stop.id] = true;
        km += d.stop.km || 0;
      }
      var pk = picksFor(d);
      SLOTS.forEach(function (sl) {
        if (!pk[sl.id]) return;
        var opt = findOption(d.stop, sl.id, pk[sl.id]);
        if (!opt) return;
        var amt = opt.unit === "night" ? opt.cost : opt.cost * p;
        if (sl.id === "stay") stays += amt;
        else if (sl.id === "food") food += amt;
        else acts += amt;
      });
    });
    var fuel = Math.round(km * (DATA.fuelPerKm || 0.16));
    return {
      stays: stays,
      acts: acts,
      food: food,
      fuel: fuel,
      km: km,
      total: stays + acts + food + fuel
    };
  }

  /* ---------- URL Hash Encoding / Decoding ---------- */
  function encodeState(includePicks) {
    var payload = {
      v: 4,
      m: state.mode === "custom" ? "c" : "p",
      r: state.route,
      vb: state.vibe,
      bg: state.budget,
      s: state.stops
    };
    if (state.mode === "custom") {
      payload.ct = state.customTitle || "";
      payload.cs = state.customStart || "";
      if (isFiniteNum(state.customStartLat) && isFiniteNum(state.customStartLon)) {
        payload.csl = [state.customStartLat, state.customStartLon];
      }
    }
    if (state.customStops && state.customStops.length) payload.x = state.customStops;
    if (state.customPicks && Object.keys(state.customPicks).length) payload.cp = state.customPicks;
    if (includePicks) payload.p = state.picks;
    if (state.startDate && isValidISODate(state.startDate)) payload.sd = state.startDate;
    return b64Encode(payload);
  }

  function decodeState(str) {
    var d = b64Decode(str);
    if (!d || typeof d !== "object") return null;
    var mode = d.m === "c" ? "custom" : "preplanned";
    var st = defaultState(d.r || DATA.routes[0].id, mode);
    if (mode === "custom") {
      st.customTitle = String(d.ct || "").slice(0, 80);
      st.customStart = String(d.cs || "").slice(0, 60);
      if (Array.isArray(d.csl) && typeof d.csl[0] === "number" && typeof d.csl[1] === "number") {
        st.customStartLat = d.csl[0];
        st.customStartLon = d.csl[1];
      }
      st.stops = {};
    }
    if (d.vb) st.vibe = d.vb;
    if (d.bg) st.budget = d.bg;
    if (Array.isArray(d.x)) st.customStops = d.x;
    if (d.s && typeof d.s === "object") {
      Object.keys(d.s).forEach(function (k) {
        st.stops[k] = {
          on: !!d.s[k].on,
          nights: Math.max(MIN_NIGHTS, Math.min(MAX_NIGHTS, parseInt(d.s[k].nights, 10) || 1))
        };
      });
    }
    if (d.cp && typeof d.cp === "object") st.customPicks = d.cp;
    if (d.p && typeof d.p === "object") st.picks = d.p;
    if (d.sd && isValidISODate(d.sd)) st.startDate = d.sd;
    return st;
  }

  function buildUrlWithHash(prefix, includePicks) {
    var base = window.location.href.split("#")[0];
    return base + "#" + prefix + "=" + encodeState(includePicks);
  }

  function syncHash() {
    if (voteMode || kidsDirectMode) return;
    if (step === 5) {
      try { history.replaceState(null, "", (kidsViewActive ? "#kids=" : "#trip=") + encodeState(true)); } catch (e) {}
    }
  }

  /* ---------- Interactive SVG Route Maps (Collision-Free) ---------- */
  function buildCustomMapSvg(stops, highlightStopId, mode) {
    var activeStops = stops.filter(function (s) { return state.stops[s.id] && state.stops[s.id].on; });
    var count = activeStops.length;
    var startLabel = "Start: " + tripStartTown();
    var startX = 72;
    var endX = 568;
    var totalNodes = count + 1;
    var stepX = totalNodes > 1 ? (endX - startX) / (totalNodes - 1) : 0;

    var nodes = [{ x: startX, y: 130, isStart: true, name: startLabel }];
    activeStops.forEach(function (s, idx) {
      var x = Math.round(startX + (idx + 1) * stepX);
      var y = idx % 2 === 0 ? 105 : 158;
      nodes.push({ x: x, y: y, stop: s, idx: idx });
    });

    var polyPoints = nodes.map(function (n) { return n.x + "," + n.y; }).join(" ");
    var pills = "";
    for (var i = 1; i < nodes.length; i++) {
      var a = nodes[i - 1], b = nodes[i];
      var dist = Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));
      if (dist < 85) continue;
      var lbl = driveText(b.stop.mins);
      var pw = Math.max(46, lbl.length * 6.2 + 12);
      var mx = (a.x + b.x) / 2;
      var my = (a.y + b.y) / 2 + (i % 2 === 1 ? -24 : 24);
      pills += '<g pointer-events="none">' +
        '<rect x="' + (mx - pw / 2).toFixed(1) + '" y="' + (my - 8.5).toFixed(1) + '" width="' + pw.toFixed(1) + '" height="17" rx="8.5" fill="#ffffff" fill-opacity="0.95" stroke="#99e2d8" stroke-width="1"/>' +
        '<text x="' + mx.toFixed(1) + '" y="' + (my + 3).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f524c">' + esc(lbl) + '</text>' +
        '</g>';
    }

    var halo = ' paint-order="stroke" stroke="rgba(255,255,255,0.94)" stroke-width="4" stroke-linejoin="round"';
    var pins = '<g pointer-events="none">' +
      '<rect x="' + (startX - 6) + '" y="124" width="12" height="12" rx="3" fill="#0b2c59" stroke="#ffffff" stroke-width="2"/>' +
      '<text x="' + startX + '" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0b2c59"' + halo + '>' + esc(startLabel.slice(0, 22)) + '</text>' +
      '</g>';

    nodes.slice(1).forEach(function (n) {
      var s = n.stop;
      var isHi = s.id === highlightStopId;
      var shortName = s.name.length > 18 ? s.name.slice(0, 17) + "..." : s.name;
      var labelY = n.y < 130 ? n.y - 20 : n.y + 27;
      pins += '<g class="map-pin-btn" role="button" tabindex="0" data-map-stop="' + esc(s.id) + '" data-map-mode="' + esc(mode) + '" aria-label="Stop ' + (n.idx + 1) + ': ' + esc(s.name) + '">' +
        '<circle cx="' + n.x + '" cy="' + n.y + '" r="20" fill="#ffffff" fill-opacity="0"/>' +
        (isHi ? '<circle cx="' + n.x + '" cy="' + n.y + '" r="18" fill="#febb02" fill-opacity="0.35"/>' : '') +
        '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (isHi ? 13 : 11.5) + '" fill="' + (isHi ? "#febb02" : "#0d9488") + '" stroke="' + (isHi ? "#0b2c59" : "#ffffff") + '" stroke-width="2.2"/>' +
        '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + (isHi ? "#0b2c59" : "#ffffff") + '">' + (n.idx + 1) + '</text>' +
        '<text x="' + n.x + '" y="' + labelY + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0b2c59"' + halo + '>' + esc(shortName) + '</text>' +
        '</g>';
    });

    return '<svg class="route-map-svg" viewBox="0 0 640 240" role="img" aria-label="Custom road trip route map for ' + esc(tripTitle()) + '">' +
      '<defs><linearGradient id="byo-bg-' + esc(mode) + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#eaf6f5"/><stop offset="100%" stop-color="#dceefb"/>' +
      '</linearGradient></defs>' +
      '<rect width="640" height="240" fill="url(#byo-bg-' + esc(mode) + ')"/>' +
      '<g stroke="#ffffff" stroke-opacity="0.55" stroke-width="1">' +
      '<line x1="0" y1="60" x2="640" y2="60"/><line x1="0" y1="120" x2="640" y2="120"/><line x1="0" y1="180" x2="640" y2="180"/>' +
      '<line x1="160" y1="0" x2="160" y2="240"/><line x1="320" y1="0" x2="320" y2="240"/><line x1="480" y1="0" x2="480" y2="240"/>' +
      '</g>' +
      (nodes.length > 1
        ? '<polyline points="' + polyPoints + '" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.9"/>' +
          '<polyline points="' + polyPoints + '" fill="none" stroke="#0d9488" stroke-width="3.2" stroke-dasharray="7,5" stroke-linecap="round" stroke-linejoin="round"/>'
        : '') +
      pills +
      pins +
      '</svg>';
  }

  function buildMapSvg(r, stops, highlightStopId, mode) {
    if (state.mode === "custom") {
      return buildCustomMapSvg(stops, highlightStopId, mode);
    }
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

  /* ---------- Render Progress & Navigation ---------- */
  function renderHeader() {
    var pill = $("#header-step-pill");
    var progWrap = $("#progress-wrap");
    var fill = $("#progress-fill");
    var stepsEl = $("#progress-steps");

    if (voteMode) {
      pill.textContent = "Family Vote";
      progWrap.hidden = true;
      return;
    }
    if (kidsDirectMode) {
      pill.textContent = "Kids' Adventure";
      progWrap.hidden = true;
      return;
    }

    progWrap.hidden = false;
    pill.textContent = "Step " + step + " of 5";
    fill.style.width = (step * 20) + "%";

    stepsEl.innerHTML = STEP_LABELS.map(function (lbl, idx) {
      var n = idx + 1;
      var cls = n === step ? "active" : (n <= maxStepReached ? "done" : "");
      var disabled = n > maxStepReached && n !== step ? " disabled" : "";
      return '<li><button type="button" class="progress-step-btn ' + cls + '" data-jump-step="' + n + '"' + disabled + '>' +
        '<span class="progress-dot" aria-hidden="true"></span>' +
        '<span>' + esc(lbl) + '</span>' +
        '</button></li>';
    }).join("");
  }

  function updateBodyClasses() {
    document.body.classList.toggle("kids-mode", kidsViewActive || kidsDirectMode);
    document.body.classList.toggle("kids-direct", kidsDirectMode);
  }

  function goStep(n, instant) {
    if (n < 1) n = 1;
    if (n > 5) n = 5;
    if (n >= 3 && state.mode === "custom" && (!state.customStops || state.customStops.length === 0)) {
      toast("Add at least one stop before continuing.");
      return;
    }
    if (n >= 4 && buildDays().length === 0) {
      toast("Keep at least one stop switched on.");
      return;
    }
    step = n;
    if (n > maxStepReached) maxStepReached = n;
    if (n !== 5) {
      kidsViewActive = false;
      kidsDirectMode = false;
    }
    customPickOpen = false;
    renderAll();
    syncHash();
    try {
      window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  }

  /* ---------- Step 2 Renderers ---------- */
  function renderStep2() {
    var isCustom = state.mode === "custom";
    $("#s2-preplanned-panel").hidden = isCustom;
    $("#s2-custom-panel").hidden = !isCustom;

    if (!isCustom) {
      $("#s2-title").textContent = "Choose your route";
      $("#s2-sub").textContent = "Tap one of the 8 iconic Australian road trips, then continue to set your stops and crew.";
      $("#route-grid").innerHTML = DATA.routes.map(function (r) {
        var nights = r.stops.reduce(function (acc, st) { return acc + st.nights; }, 0);
        var stCode = ROUTE_STATES[r.id] || "AU";
        var sel = state.route === r.id;
        return '<button type="button" class="route-card' + (sel ? " selected" : "") + '" data-select-route="' + esc(r.id) + '">' +
          '<div class="route-strip route-strip-' + esc(r.theme || "ocean") + '">' +
          '<span>' + esc(stCode) + ' &bull; Starts ' + esc(r.start) + '</span>' +
          '<span>' + nights + ' nights</span>' +
          '</div>' +
          '<div class="route-card-body">' +
          '<span class="route-card-title">' + esc(r.name) + '</span>' +
          '<span class="route-card-blurb">' + esc(r.blurb) + '</span>' +
          '<span class="route-card-foot">' +
          '<span>' + r.stops.length + ' stops</span>' +
          '<span>' + (sel ? "Selected" : "Tap to pick") + '</span>' +
          '</span>' +
          '</div>' +
          '</button>';
      }).join("");
    } else {
      $("#s2-title").textContent = "Build your own road trip";
      $("#s2-sub").textContent = "Name your trip, enter your start town, and add your stops one by one.";
      $("#byo-title").value = state.customTitle || "";
      $("#byo-start").value = state.customStart || "";
      renderByoStopList();
      syncMapModeForState();
      initByoMap();
    }
  }

  function renderByoStopList() {
    var el = $("#byo-stop-list");
    var list = state.customStops || [];
    if (!list.length) {
      el.innerHTML = '<div class="byo-empty">No stops added yet. Type a town above and tap <strong>+ Add Stop</strong>.</div>';
      return;
    }
    el.innerHTML = list.map(function (s, idx) {
      var cfg = state.stops[s.id] || { on: true, nights: s.nights || 1 };
      var meta = cfg.nights + " night" + (cfg.nights > 1 ? "s" : "") + (s.driveNote ? " - " + s.driveNote : " - " + driveText(s.mins));
      return '<div class="byo-stop-row">' +
        '<div class="byo-stop-main">' +
        '<span class="stop-num-badge">' + (idx + 1) + '</span>' +
        '<div>' +
        '<div class="byo-stop-name">' + esc(s.name) + '</div>' +
        '<div class="byo-stop-meta">' + esc(meta) + '</div>' +
        '</div>' +
        '</div>' +
        '<div class="byo-stop-controls">' +
        '<button type="button" class="icon-btn" data-byo-move="up" data-idx="' + idx + '" aria-label="Move up"' + (idx === 0 ? " disabled" : "") + '>&uarr;</button>' +
        '<button type="button" class="icon-btn" data-byo-move="down" data-idx="' + idx + '" aria-label="Move down"' + (idx === list.length - 1 ? " disabled" : "") + '>&darr;</button>' +
        '<button type="button" class="icon-btn" data-nights-delta="-1" data-stop-id="' + esc(s.id) + '" aria-label="Fewer nights">-</button>' +
        '<button type="button" class="icon-btn" data-nights-delta="1" data-stop-id="' + esc(s.id) + '" aria-label="More nights">+</button>' +
        '<button type="button" class="icon-btn icon-btn-danger" data-remove-custom-stop="' + esc(s.id) + '" aria-label="Remove stop">&times;</button>' +
        '</div>' +
        '</div>';
    }).join("");
  }

  /* ---------- Step 3 Renderer ---------- */
  function renderStep3() {
    var stops = allStops();
    var days = buildDays();
    var totalKm = 0;
    stops.forEach(function (s) {
      if (state.stops[s.id] && state.stops[s.id].on) totalKm += s.km || 0;
    });
    var activeCount = stops.filter(function (s) { return state.stops[s.id] && state.stops[s.id].on; }).length;
    $("#s3-stops-summary").textContent = activeCount + " stops, " + days.length + " nights, ~" + totalKm + " km";

    $("#s3-stops-list").innerHTML = stops.map(function (s) {
      var cfg = state.stops[s.id] || { on: true, nights: s.nights || 1 };
      var driveLine = s.driveNote ? s.driveNote : (driveText(s.mins) + (s.km ? " (" + s.km + " km)" : ""));
      return '<div class="stop-row' + (cfg.on ? "" : " off") + '">' +
        '<label class="stop-toggle-label">' +
        '<input type="checkbox" data-toggle-stop="' + esc(s.id) + '"' + (cfg.on ? " checked" : "") + '>' +
        '<span>' +
        '<span class="stop-row-title">' + esc(s.name) + (s.custom ? " (Custom)" : "") + '</span><br>' +
        '<span class="stop-row-drive">' + esc(driveLine) + '</span>' +
        '</span>' +
        '</label>' +
        '<div class="stepper">' +
        '<button type="button" class="icon-btn" data-nights-delta="-1" data-stop-id="' + esc(s.id) + '" aria-label="Fewer nights">-</button>' +
        '<span class="stepper-val">' + cfg.nights + ' night' + (cfg.nights > 1 ? "s" : "") + '</span>' +
        '<button type="button" class="icon-btn" data-nights-delta="1" data-stop-id="' + esc(s.id) + '" aria-label="More nights">+</button>' +
        (s.custom ? '<button type="button" class="icon-btn icon-btn-danger" data-remove-custom-stop="' + esc(s.id) + '" aria-label="Remove stop">&times;</button>' : '') +
        '</div>' +
        '</div>';
    }).join("");

    $("#s3-vibe-grid").innerHTML = DATA.vibes.map(function (v) {
      return '<button type="button" class="pill-choice' + (state.vibe === v.id ? " active" : "") + '" data-set-vibe="' + esc(v.id) + '">' + esc(v.label) + '</button>';
    }).join("");

    $("#s3-budget-grid").innerHTML = DATA.budgets.map(function (b) {
      return '<button type="button" class="pill-choice' + (state.budget === b.id ? " active" : "") + '" data-set-budget="' + esc(b.id) + '">' + esc(b.label) + '</button>';
    }).join("");

    var toggleBtn = $("#s3-map-toggle");
    var bodyEl = $("#s3-map-body");
    toggleBtn.setAttribute("aria-expanded", s3MapExpanded ? "true" : "false");
    bodyEl.hidden = !s3MapExpanded;
    if (s3MapExpanded) {
      $("#s3-map-container").innerHTML = buildMapSvg(routeObj(), stops, mapSelectedStopId, "s3");
      renderMapDetail(stops);
    }
  }

  function renderMapDetail(stops) {
    var el = $("#s3-map-detail");
    if (!el) return;
    if (!mapSelectedStopId) {
      el.textContent = "Tap any numbered pin to see stop details.";
      return;
    }
    var st = stops.filter(function (x) { return x.id === mapSelectedStopId; })[0];
    if (!st) {
      el.textContent = "Tap any numbered pin to see stop details.";
      return;
    }
    var cfg = state.stops[st.id] || { on: true, nights: st.nights || 1 };
    el.innerHTML = '<strong>' + esc(st.name) + '</strong>: ' +
      (cfg.on ? cfg.nights + " night" + (cfg.nights > 1 ? "s" : "") : "Switched off") +
      ' - ' + esc(st.driveNote || (driveText(st.mins) + (st.km ? ", " + st.km + " km" : "")));
  }

  /* ---------- Step 4 Renderer ---------- */
  function optionCardHtml(d, slot, o, isBest, isVote) {
    var pk = isVote ? votePicksFor(d) : picksFor(d);
    var isPicked = pk[slot] === o.id;
    var tags = [];
    if (isBest) tags.push('<span class="mini-tag mini-tag-best">Top pick</span>');
    if (o.kids && tags.length < 2) tags.push('<span class="mini-tag">Kid-friendly</span>');
    if (o.time && tags.length < 2) tags.push('<span class="mini-tag">' + esc(o.time) + '</span>');

    var extLink = "";
    if (!isVote && o.cost > 0) {
      if (slot === "stay") {
        extLink = '<a class="ext-link" href="' + esc(o.customUrl || bookingLink(o.link || (o.title + " " + d.stop.name))) + '" target="_blank" rel="noopener noreferrer">Check on Booking.com &rarr;</a>';
      } else if (o.link || o.customUrl) {
        extLink = '<a class="ext-link" href="' + esc(o.customUrl || viatorLink(o.link || (o.title + " " + d.stop.name))) + '" target="_blank" rel="noopener noreferrer">Browse on Viator &rarr;</a>';
      }
    }

    var btnAttr = isVote
      ? 'data-vote-pick="1" data-day-key="' + esc(dayKey(d)) + '" data-slot="' + esc(slot) + '" data-opt-id="' + esc(o.id) + '"'
      : 'data-pick-opt="1" data-day-key="' + esc(dayKey(d)) + '" data-slot="' + esc(slot) + '" data-opt-id="' + esc(o.id) + '"';

    return '<article class="option-card' + (isPicked ? " picked" : "") + '">' +
      '<div class="option-top">' +
      '<div class="option-title">' + esc(o.title) + '</div>' +
      '<span class="option-price">' + esc(priceText(o)) + '</span>' +
      '</div>' +
      '<p class="option-desc">' + esc(o.desc || "") + '</p>' +
      (tags.length ? '<div class="option-tags">' + tags.join("") + '</div>' : '') +
      '<div class="option-foot">' +
      '<button type="button" class="pick-btn' + (isPicked ? " picked" : "") + '" ' + btnAttr + '>' + (isPicked ? (isVote ? "Voted" : "Picked") : (isVote ? "Vote for this" : "Pick this")) + '</button>' +
      extLink +
      '</div>' +
      '</article>';
  }

  function renderStep4() {
    var days = buildDays();
    if (!days.length) return;
    if (activeDay >= days.length) activeDay = days.length - 1;
    if (activeDay < 0) activeDay = 0;

    var totals = budgetTotals();
    $("#s4-running-est").textContent = "Est. " + money(totals.total);

    $("#s4-day-pills").innerHTML = days.map(function (d, idx) {
      return '<button type="button" class="day-pill' + (idx === activeDay ? " active" : "") + '" role="tab" aria-selected="' + (idx === activeDay ? "true" : "false") + '" data-select-day="' + idx + '">Day ' + d.dayNum + ': ' + esc(d.stop.name) + '</button>';
    }).join("");

    var d = days[activeDay];
    var driveInfo = d.isArrival
      ? ("Drive from " + d.fromTown + ": " + (d.stop.driveNote || (driveText(d.stop.mins) + (d.stop.km ? " (" + d.stop.km + " km)" : ""))))
      : ("Exploring " + d.stop.name + " (Night " + d.nightAtStop + " of " + d.totalNightsAtStop + ")");

    $("#s4-day-banner").innerHTML =
      '<h3 class="day-focus-title">Day ' + d.dayNum + ': ' + esc(d.stop.name) + '</h3>' +
      '<p class="day-focus-drive">' + esc(driveInfo) + '</p>';

    var customWrap = $("#s4-custom-pick-wrap");
    customWrap.hidden = !customPickOpen;
    if (customPickOpen) {
      customWrap.innerHTML =
        '<div class="calm-card">' +
        '<h3 class="card-section-title">Add your own pick for ' + esc(d.stop.name) + '</h3>' +
        '<div class="form-row-2">' +
        '<label class="field-label"><span>Time of day</span><select id="cp-slot" class="text-input">' +
        SLOTS.map(function (sl) { return '<option value="' + sl.id + '">' + esc(sl.label) + '</option>'; }).join("") +
        '</select></label>' +
        '<label class="field-label"><span>Title</span><input type="text" id="cp-title" class="text-input" placeholder="e.g. Blowhole Point picnic" maxlength="70"></label>' +
        '</div>' +
        '<div class="form-row-2" style="margin-top:10px">' +
        '<label class="field-label"><span>Short note</span><input type="text" id="cp-desc" class="text-input" placeholder="e.g. Quick stop by the ocean" maxlength="120"></label>' +
        '<label class="field-label"><span>Est. cost in A$ (0 for free)</span><input type="number" id="cp-cost" class="text-input" min="0" max="5000" value="0"></label>' +
        '</div>' +
        '<div class="inline-actions">' +
        '<button type="button" class="btn btn-teal btn-sm" id="cp-save-btn">Save Custom Pick</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="cp-cancel-btn">Cancel</button>' +
        '</div>' +
        '</div>';
    }

    var helperHtml = "";
    if (d.stop.custom) {
      helperHtml =
        '<div class="byo-helper-card">' +
        '<h4>Planning your own stop in ' + esc(d.stop.name) + '</h4>' +
        '<p>Pick from the starter ideas below, add your own favourites with <strong>+ Add Custom Pick</strong>, or check live stays and tours in ' + esc(d.stop.name) + '.</p>' +
        '<div class="inline-actions" style="margin-top:0">' +
        '<a class="btn btn-outline btn-sm" href="' + esc(bookingLink(d.stop.name)) + '" target="_blank" rel="noopener noreferrer">Search stays on Booking.com &rarr;</a>' +
        '<a class="btn btn-outline btn-sm" href="' + esc(viatorLink(d.stop.name)) + '" target="_blank" rel="noopener noreferrer">Browse activities on Viator &rarr;</a>' +
        '</div>' +
        '</div>';
    }

    var slotsHtml = SLOTS.map(function (sl) {
      var opts = sortedOptions(d.stop, sl.id);
      return '<div class="slot-group">' +
        '<h4 class="slot-heading">' + esc(sl.label) + '</h4>' +
        '<div class="option-grid">' +
        opts.map(function (o, idx) {
          return optionCardHtml(d, sl.id, o, idx === 0 && !d.stop.custom, false);
        }).join("") +
        '</div>' +
        '</div>';
    }).join("");

    $("#s4-slots-wrap").innerHTML = helperHtml + slotsHtml;
  }

  /* ---------- Trip dates & calendar (.ics) export ---------- */
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function toISODate(dt) { return dt.getFullYear() + "-" + pad2(dt.getMonth() + 1) + "-" + pad2(dt.getDate()); }
  function nextSaturdayISO() {
    var dt = new Date();
    var add = (6 - dt.getDay() + 7) % 7;
    if (add === 0) add = 7;
    dt.setDate(dt.getDate() + add);
    return toISODate(dt);
  }
  function isValidISODate(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s || ""))) return false;
    var p = String(s).split("-");
    var dt = new Date(+p[0], +p[1] - 1, +p[2]);
    return dt.getFullYear() === +p[0] && dt.getMonth() === +p[1] - 1 && dt.getDate() === +p[2];
  }
  function tripStartDate() {
    if (!state.startDate || !isValidISODate(state.startDate)) state.startDate = nextSaturdayISO();
    return state.startDate;
  }
  function dateForDayIndex(startISO, idx) {
    var p = startISO.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2] + idx);
  }
  function formatLongDate(dt) {
    try {
      return dt.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    } catch (e) {
      return toISODate(dt);
    }
  }
  function tripDateRangeText() {
    var days = buildDays();
    var start = tripStartDate();
    var a = dateForDayIndex(start, 0);
    if (days.length <= 1) return "Starts " + formatLongDate(a);
    var b = dateForDayIndex(start, days.length - 1);
    return formatLongDate(a) + " to " + formatLongDate(b);
  }

  var CAL_SLOTS = [
    { id: "morning", label: "Morning", start: "090000", end: "113000" },
    { id: "food", label: "Food & Coffee", start: "123000", end: "133000" },
    { id: "afternoon", label: "Afternoon", start: "140000", end: "163000" },
    { id: "stay", label: "Where to Stay check-in", start: "170000", end: "180000" }
  ];

  function icsEscape(s) {
    return String(s == null ? "" : s)
      .replace(/\\/g, "\\\\")
      .replace(/\r\n|\r|\n/g, "\\n")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,");
  }
  function utf8Len(ch) {
    var c = ch.codePointAt(0);
    if (c < 0x80) return 1;
    if (c < 0x800) return 2;
    if (c < 0x10000) return 3;
    return 4;
  }
  function icsFold(line) {
    var out = [];
    var cur = "";
    var bytes = 0;
    for (var i = 0; i < Array.from(line).length; i++) {
      var ch = Array.from(line)[i];
      var w = utf8Len(ch);
      var limit = 75;
      if (bytes + w > limit) {
        out.push(cur);
        cur = " " + ch;
        bytes = 1 + w;
      } else {
        cur += ch;
        bytes += w;
      }
    }
    out.push(cur);
    return out.join("\r\n");
  }
  function icsStampUTC(dt) {
    return dt.getUTCFullYear() + pad2(dt.getUTCMonth() + 1) + pad2(dt.getUTCDate()) + "T" +
      pad2(dt.getUTCHours()) + pad2(dt.getUTCMinutes()) + pad2(dt.getUTCSeconds()) + "Z";
  }
  function kidsSafeCalText(s) {
    var t = sanitizeKidsText(s);
    t = t.replace(/https?:\/\/\S+/gi, "")
      .replace(/\b(booking\.com|viator\.com|affiliate|budget)\b/gi, "")
      .replace(/\bA?\$\s*[\d,.]+/g, "")
      .replace(/\$/g, "")
      .replace(/\b(dollars?|prices?|costs?|estimates?|estimated)\b/gi, "")
      .replace(/\s{2,}/g, " ")
      .trim();
    return t;
  }
  function slugify(s) {
    var t = String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return t || "openroad-au-trip";
  }

  function collectCalendarEvents(kids) {
    var days = buildDays();
    var start = tripStartDate();
    var events = [];
    days.forEach(function (d, idx) {
      var pk = picksFor(d);
      var dt = dateForDayIndex(start, idx);
      var ymd = String(dt.getFullYear()) + pad2(dt.getMonth() + 1) + pad2(dt.getDate());
      var firstOfDay = true;
      CAL_SLOTS.forEach(function (sl) {
        var opt = pk[sl.id] ? findOption(d.stop, sl.id, pk[sl.id]) : null;
        if (!opt && kids) {
          var fb = sortedOptions(d.stop, sl.id)[0];
          if (fb) opt = fb;
        }
        if (!opt) return;
        var title = kids ? kidsSafeCalText(opt.title) : String(opt.title || "");
        var desc = kids ? kidsSafeCalText(opt.desc || "") : String(opt.desc || "");
        var notes = [];
        if (desc) notes.push(desc);
        if (firstOfDay && d.isArrival) {
          var drive = "Drive from " + d.fromTown + ": " + (d.stop.driveNote || driveText(d.stop.mins));
          notes.push(kids ? kidsSafeCalText(drive) : drive);
        }
        if (!kids) notes.push(priceText(opt));
        notes.push("Planned with OpenRoad AU");
        events.push({
          uid: "openroad-" + slugify(tripTitle()) + "-d" + d.dayNum + "-" + sl.id + "-" + String(opt.id).replace(/[^a-zA-Z0-9_-]/g, "") + (kids ? "-kids" : "") + "@openroad-au",
          ymd: ymd,
          start: sl.start,
          end: sl.end,
          summary: "Day " + d.dayNum + " " + sl.label + ": " + title,
          location: (kids ? kidsSafeCalText(d.stop.name) : String(d.stop.name)) + ", Australia",
          description: notes.join("\n")
        });
        firstOfDay = false;
      });
    });
    return events;
  }

  function buildICS(kids) {
    var events = collectCalendarEvents(kids);
    var stamp = icsStampUTC(new Date());
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//OpenRoad AU//Road Trip Planner//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:" + icsEscape((kids ? "Kids Calendar: " : "") + tripTitle())
    ];
    events.forEach(function (ev) {
      lines.push("BEGIN:VEVENT");
      lines.push("UID:" + ev.uid);
      lines.push("DTSTAMP:" + stamp);
      lines.push("DTSTART:" + ev.ymd + "T" + ev.start);
      lines.push("DTEND:" + ev.ymd + "T" + ev.end);
      lines.push("SUMMARY:" + icsEscape(ev.summary));
      lines.push("LOCATION:" + icsEscape(ev.location));
      lines.push("DESCRIPTION:" + icsEscape(ev.description));
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    var text = lines.map(icsFold).join("\r\n") + "\r\n";
    if (kids) text = text.replace(/\$/g, "");
    return { text: text, count: events.length };
  }

  function downloadICS(kids) {
    var res = buildICS(kids);
    if (!res.count) {
      toast(kids ? "No adventures to add yet. Pick some day activities first." : "No events picked yet. Go back to Plan Your Days and pick or tap Surprise Me first.");
      return;
    }
    var name = slugify(tripTitle()) + (kids ? "-kids-calendar" : "-trip") + ".ics";
    var blob = new Blob([res.text], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1500);
    toast((kids ? "Kids calendar" : "Calendar file") + " downloaded: " + res.count + " event" + (res.count === 1 ? "" : "s") + ". Open it to add them to your calendar.");
  }

  function startDateControlHtml(idSuffix) {
    return '<div class="start-date-card no-print">' +
      '<label class="start-date-label" for="trip-start-date' + idSuffix + '">' +
      '<span class="start-date-title">Trip start date</span>' +
      '<span class="start-date-range">' + esc(tripDateRangeText()) + '</span>' +
      '</label>' +
      '<input type="date" class="text-input start-date-input" id="trip-start-date' + idSuffix + '" data-start-date="1" value="' + esc(tripStartDate()) + '">' +
      '</div>';
  }

  /* ---------- Step 5 Renderers (Full Trip & Kids' Itinerary) ---------- */
  function renderStep5() {
    var fullEl = $("#s5-full-view");
    var kidsEl = $("#s5-kids-view");
    var tabFull = $("#tab-full-trip");
    var tabKids = $("#tab-kids-trip");

    var isKids = kidsViewActive || kidsDirectMode;
    fullEl.hidden = isKids;
    kidsEl.hidden = !isKids;

    if (tabFull && tabKids) {
      tabFull.classList.toggle("active", !isKids);
      tabFull.setAttribute("aria-pressed", !isKids ? "true" : "false");
      tabKids.classList.toggle("active", isKids);
      tabKids.setAttribute("aria-pressed", isKids ? "true" : "false");
    }

    if (isKids) {
      renderKidsItinerary();
      return;
    }

    var days = buildDays();
    var stops = allStops();
    var totals = budgetTotals();
    var activeCount = stops.filter(function (s) { return state.stops[s.id] && state.stops[s.id].on; }).length;

    $("#s5-trip-hero").innerHTML =
      '<h2>' + esc(tripTitle()) + '</h2>' +
      '<div class="trip-hero-meta">' +
      days.length + ' days &bull; ' + activeCount + ' stops &bull; ' + esc(vibeLabel(state.vibe)) + ' &bull; ' + esc(budgetObj().label) + ' style' +
      '</div>' + startDateControlHtml("");

    $("#s5-budget-card").innerHTML =
      '<h3 class="card-section-title">Rough A$ Budget Estimate</h3>' +
      '<div class="budget-grid">' +
      '<div class="budget-stat"><span class="budget-stat-label">Stays</span><span class="budget-stat-val">' + money(totals.stays) + '</span></div>' +
      '<div class="budget-stat"><span class="budget-stat-label">Activities</span><span class="budget-stat-val">' + money(totals.acts) + '</span></div>' +
      '<div class="budget-stat"><span class="budget-stat-label">Food &amp; Coffee</span><span class="budget-stat-val">' + money(totals.food) + '</span></div>' +
      '<div class="budget-stat"><span class="budget-stat-label">Est. Fuel (' + totals.km + ' km)</span><span class="budget-stat-val">' + money(totals.fuel) + '</span></div>' +
      '</div>' +
      '<div class="budget-total-bar"><span>Total Estimated Trip</span><span>' + money(totals.total) + '</span></div>';

    var mapBtn = $("#s5-map-toggle");
    var mapBody = $("#s5-map-body");
    mapBtn.setAttribute("aria-expanded", s5MapExpanded ? "true" : "false");
    mapBody.hidden = !s5MapExpanded;
    if (s5MapExpanded) {
      $("#s5-map-container").innerHTML = buildMapSvg(routeObj(), stops, null, "s5");
    }

    $("#s5-itinerary-list").innerHTML = days.map(function (d, idx) {
      var pk = picksFor(d);
      var rows = SLOTS.map(function (sl) {
        var opt = pk[sl.id] ? findOption(d.stop, sl.id, pk[sl.id]) : null;
        if (!opt) {
          return '<div class="itin-slot-row"><div><div class="itin-slot-label">' + esc(sl.label) + '</div><div class="itin-slot-desc">Not picked yet</div></div></div>';
        }
        var linkHtml = "";
        if (opt.cost > 0) {
          if (sl.id === "stay") {
            linkHtml = '<a class="ext-link no-print" href="' + esc(opt.customUrl || bookingLink(opt.link || (opt.title + " " + d.stop.name))) + '" target="_blank" rel="noopener noreferrer">Booking.com &rarr;</a>';
          } else if (opt.link || opt.customUrl) {
            linkHtml = '<a class="ext-link no-print" href="' + esc(opt.customUrl || viatorLink(opt.link || (opt.title + " " + d.stop.name))) + '" target="_blank" rel="noopener noreferrer">Viator &rarr;</a>';
          }
        }
        return '<div class="itin-slot-row">' +
          '<div>' +
          '<div class="itin-slot-label">' + esc(sl.label) + '</div>' +
          '<div class="itin-slot-title">' + esc(opt.title) + '</div>' +
          '<div class="itin-slot-desc">' + esc(priceText(opt)) + (opt.desc ? " - " + esc(opt.desc) : "") + '</div>' +
          '</div>' +
          linkHtml +
          '</div>';
      }).join("");

      return '<article class="itin-day-card">' +
        '<div class="itin-day-head">' +
        '<h3>Day ' + d.dayNum + ': ' + esc(d.stop.name) + '</h3>' +
        '<button type="button" class="btn btn-outline btn-sm no-print" data-edit-day="' + idx + '">Edit Day</button>' +
        '</div>' +
        '<div class="itin-slot-list">' + rows + '</div>' +
        '</article>';
    }).join("");
  }

  /* STRICT ZERO-DOLLAR KIDS' ITINERARY VIEW */
  function sanitizeKidsText(s) {
    return String(s == null ? "" : s).replace(/A?\$\s*[\d,.]+/g, "").replace(/\$/g, "").trim();
  }

  function renderKidsItinerary() {
    var days = buildDays();
    var stops = allStops();
    var mapSvg = buildMapSvg(routeObj(), stops, null, "kids");

    var topActions = kidsDirectMode
      ? '<div class="kids-actions-bar no-print">' +
        '<button type="button" class="btn btn-teal" id="kids-print-btn">Print Kids&#39; PDF</button>' +
        '<button type="button" class="btn btn-outline" id="kids-calendar-btn">Kids&#39; Calendar (.ics)</button>' +
        '</div>'
      : '<div class="kids-actions-bar no-print">' +
        '<button type="button" class="btn btn-teal" id="kids-print-btn">Print Kids&#39; PDF</button>' +
        '<button type="button" class="btn btn-outline" id="kids-calendar-btn">Kids&#39; Calendar (.ics)</button>' +
        '<button type="button" class="btn btn-outline" id="kids-copy-link-btn">Copy Kids&#39; Link</button>' +
        '<button type="button" class="btn btn-ghost" id="kids-back-full-btn">Back to Full Trip</button>' +
        '</div>';

    var daysHtml = days.map(function (d) {
      var pk = picksFor(d);
      var driveLine = d.isArrival
        ? ("Drive from " + d.fromTown + ": " + (d.stop.driveNote || driveText(d.stop.mins)))
        : ("Adventure day in " + d.stop.name);

      var itemsHtml = SLOTS.map(function (sl) {
        var opt = pk[sl.id] ? findOption(d.stop, sl.id, pk[sl.id]) : null;
        if (!opt) {
          var fallback = sortedOptions(d.stop, sl.id)[0];
          if (!fallback) return "";
          opt = fallback;
        }
        var chkKey = dayKey(d) + ":" + sl.id;
        var checked = !!kidsChecks[chkKey];
        return '<label class="kids-check-item' + (checked ? " checked" : "") + '">' +
          '<input type="checkbox" data-kids-check="' + esc(chkKey) + '"' + (checked ? " checked" : "") + '>' +
          '<span>' +
          '<span class="kids-slot-tag">' + esc(sl.label) + '</span>' +
          '<span class="kids-item-title">' + esc(sanitizeKidsText(opt.title)) + '</span>' +
          (opt.desc ? '<span class="kids-item-desc">' + esc(sanitizeKidsText(opt.desc)) + '</span>' : '') +
          '</span>' +
          '</label>';
      }).join("");

      return '<article class="kids-day-card">' +
        '<div class="kids-day-head">' +
        '<h3>Day ' + d.dayNum + ': ' + esc(sanitizeKidsText(d.stop.name)) + '</h3>' +
        '<span class="kids-day-date">' + esc(dateForDayIndex(tripStartDate(), d.dayNum - 1).toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" })) + '</span>' +
        '<span class="kids-day-drive">' + esc(sanitizeKidsText(driveLine)) + '</span>' +
        '</div>' +
        itemsHtml +
        '</article>';
    }).join("");

    var bonusHtml = '<section class="kids-bonus-card">' +
      '<h3>Road Trip Adventure Checklist</h3>' +
      '<div class="kids-bonus-grid">' +
      KIDS_BONUS_TASKS.map(function (task, idx) {
        var bKey = "bonus:" + idx;
        var checked = !!kidsChecks[bKey];
        return '<label class="kids-bonus-item">' +
          '<input type="checkbox" data-kids-check="' + esc(bKey) + '"' + (checked ? " checked" : "") + '>' +
          '<span>' + esc(task) + '</span>' +
          '</label>';
      }).join("") +
      '</div>' +
      '</section>';

    $("#s5-kids-view").innerHTML =
      '<div class="kids-banner">' +
      '<span class="kids-badge">Kids&#39; Road Trip Adventure</span>' +
      '<h2>' + esc(sanitizeKidsText(tripTitle())) + '</h2>' +
      '<p>' + days.length + ' days of stops, sights and road trip fun. Tick off each adventure as you go!</p>' +
      '</div>' +
      '<p class="kids-date-line">Adventure starts ' + esc(formatLongDate(dateForDayIndex(tripStartDate(), 0))) + '</p>' +
      topActions +
      '<div class="calm-card" style="padding:12px">' +
      '<div class="map-canvas-wrap">' + mapSvg + '</div>' +
      '</div>' +
      daysHtml +
      bonusHtml;
  }

  /* ---------- Family Vote Mode (#vote=...) ---------- */
  function buildVotePayload(voterName) {
    return "OPENROAD-VOTE:" + b64Encode({
      v: 1,
      n: voterName.trim() || "Family Member",
      r: state.route,
      p: votePicks
    });
  }

  function renderVoteMode() {
    var days = buildDays();
    if (!days.length) return;
    if (voteActiveDay >= days.length) voteActiveDay = 0;
    var d = days[voteActiveDay];

    var nameVal = ($("#vote-name-input") && $("#vote-name-input").value) || "";
    var pills = days.map(function (day, idx) {
      return '<button type="button" class="day-pill' + (idx === voteActiveDay ? " active" : "") + '" data-vote-day="' + idx + '">Day ' + day.dayNum + ': ' + esc(day.stop.name) + '</button>';
    }).join("");

    var slotsHtml = SLOTS.map(function (sl) {
      var opts = sortedOptions(d.stop, sl.id);
      return '<div class="slot-group">' +
        '<h4 class="slot-heading">' + esc(sl.label) + '</h4>' +
        '<div class="option-grid">' +
        opts.map(function (o) { return optionCardHtml(d, sl.id, o, false, true); }).join("") +
        '</div>' +
        '</div>';
    }).join("");

    $("#screen-vote").innerHTML =
      '<div class="screen-head">' +
      '<h2 id="vote-title">Vote on ' + esc(tripTitle()) + '</h2>' +
      '<p class="screen-sub">Pick your favourite activities, food and stays for each day, then copy your vote code back to the trip organiser.</p>' +
      '</div>' +
      '<div class="calm-card">' +
      '<label class="field-label"><span>Your Name</span><input type="text" id="vote-name-input" class="text-input" placeholder="e.g. Sam" value="' + esc(nameVal) + '" maxlength="40"></label>' +
      '</div>' +
      '<div class="day-pills-bar">' + pills + '</div>' +
      '<div class="day-focus-banner"><h3 class="day-focus-title">Day ' + d.dayNum + ': ' + esc(d.stop.name) + '</h3></div>' +
      slotsHtml +
      '<div class="calm-card">' +
      '<h3 class="card-section-title">Finished voting?</h3>' +
      '<p class="muted-note">Copy your vote code and send it back in the family chat.</p>' +
      '<div class="inline-actions">' +
      '<button type="button" class="btn btn-primary" id="vote-copy-code-btn">Copy My Vote Code</button>' +
      '<button type="button" class="btn btn-ghost" id="vote-exit-btn">Back to Planner</button>' +
      '</div>' +
      '<textarea class="code-box" id="vote-code-output" readonly style="margin-top:12px" placeholder="Your OPENROAD-VOTE code will appear here"></textarea>' +
      '</div>';
  }

  /* ---------- Family Hub Modal (Send / Tally / Google Form) ---------- */
  function parseVotesFromText(raw) {
    var matches = String(raw || "").match(/OPENROAD-VOTE:[A-Za-z0-9_-]+/g) || [];
    var voters = [];
    matches.forEach(function (tok, idx) {
      var data = b64Decode(tok.replace("OPENROAD-VOTE:", ""));
      if (data && data.p) {
        voters.push({
          id: "v" + idx + "_" + (data.n || "voter"),
          name: data.n || ("Voter " + (idx + 1)),
          picks: data.p
        });
      }
    });
    return voters;
  }

  function computeTally(voters) {
    var active = voters.filter(function (v) { return !excludedVoters[v.id]; });
    var days = buildDays();
    return days.map(function (d) {
      var dk = dayKey(d);
      var slotResults = SLOTS.map(function (sl) {
        var counts = {};
        active.forEach(function (v) {
          var oid = v.picks[dk] && v.picks[dk][sl.id];
          if (oid) counts[oid] = (counts[oid] || 0) + 1;
        });
        var maxV = 0;
        var leaders = [];
        Object.keys(counts).forEach(function (oid) {
          if (counts[oid] > maxV) {
            maxV = counts[oid];
            leaders = [oid];
          } else if (counts[oid] === maxV) {
            leaders.push(oid);
          }
        });
        var tieKey = dk + ":" + sl.id;
        var winnerId = leaders.length === 1 ? leaders[0] : (tieOverrides[tieKey] || leaders[0] || null);
        return {
          slot: sl,
          counts: counts,
          maxV: maxV,
          leaders: leaders,
          tieKey: tieKey,
          winnerId: winnerId
        };
      });
      return { day: d, slots: slotResults };
    });
  }

  function generateGoogleFormScript() {
    var days = buildDays();
    var title = tripTitle() + " - Family Road Trip Vote";
    var lines = [
      "function createRoadTripVoteForm() {",
      "  var form = FormApp.create(" + JSON.stringify(title) + ");",
      "  form.setDescription(" + JSON.stringify("Pick your favourite activities, food and stays for our upcoming Australian road trip.") + ");",
      "  form.addTextItem().setTitle(" + JSON.stringify("Your Name") + ").setRequired(true);"
    ];
    days.forEach(function (d) {
      lines.push("  form.addSectionHeaderItem().setTitle(" + JSON.stringify("Day " + d.dayNum + ": " + d.stop.name) + ");");
      SLOTS.forEach(function (sl) {
        var opts = sortedOptions(d.stop, sl.id);
        if (!opts.length) return;
        var choices = opts.map(function (o) { return o.title + " (" + priceText(o) + ")"; });
        lines.push("  form.addMultipleChoiceItem().setTitle(" + JSON.stringify("Day " + d.dayNum + " " + sl.label + " (" + d.stop.name + ")") + ").setChoiceValues(" + JSON.stringify(choices) + ");");
      });
    });
    lines.push("  Logger.log('Form URL: ' + form.getPublishedUrl());");
    lines.push("}");
    return lines.join("\n");
  }

  function generateQuestionsList() {
    var days = buildDays();
    var out = [tripTitle() + " - Family Vote Questions", ""];
    days.forEach(function (d) {
      out.push("Day " + d.dayNum + ": " + d.stop.name);
      SLOTS.forEach(function (sl) {
        var opts = sortedOptions(d.stop, sl.id);
        out.push("  " + sl.label + ": " + opts.map(function (o) { return o.title; }).join(" / "));
      });
      out.push("");
    });
    return out.join("\n");
  }

  function openFamilyHub(tabName) {
    hubTab = tabName || "send";
    $("#modal-family-hub").hidden = false;
    renderFamilyHub();
  }

  function closeFamilyHub() {
    $("#modal-family-hub").hidden = true;
  }

  function renderFamilyHub() {
    $all("[data-hub-tab]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-hub-tab") === hubTab);
    });
    var body = $("#hub-modal-body");

    if (hubTab === "send") {
      var voteUrl = buildUrlWithHash("vote", false);
      body.innerHTML =
        '<p class="muted-note">Send this link to the family chat. Everyone taps their favourite stops and sends back a short vote code.</p>' +
        '<textarea class="code-box" id="hub-vote-url" readonly style="min-height:84px">' + esc(voteUrl) + '</textarea>' +
        '<div class="inline-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" id="hub-copy-vote-url">Copy Vote Link</button>' +
        '<button type="button" class="btn btn-outline btn-sm" id="hub-preview-vote-btn">Open Vote Mode</button>' +
        '</div>';
    } else if (hubTab === "tally") {
      var voters = parseVotesFromText(tallyRawText);
      var tallyHtml = "";
      if (voters.length) {
        var results = computeTally(voters);
        var voterPills = voters.map(function (v) {
          var ex = !!excludedVoters[v.id];
          return '<button type="button" class="voter-pill' + (ex ? " excluded" : "") + '" data-toggle-voter="' + esc(v.id) + '">' + esc(v.name) + (ex ? " (off)" : "") + '</button>';
        }).join("");

        var summaryRows = results.map(function (r) {
          var slotLines = r.slots.map(function (sr) {
            if (!sr.winnerId) return "";
            var winOpt = findOption(r.day.stop, sr.slot.id, sr.winnerId);
            if (!winOpt) return "";
            var tieHtml = "";
            if (sr.leaders.length > 1) {
              tieHtml = '<div><small>Tie! Pick winner:</small><br>' + sr.leaders.map(function (lid) {
                var lo = findOption(r.day.stop, sr.slot.id, lid);
                return '<button type="button" class="tie-pick-btn' + (sr.winnerId === lid ? " active" : "") + '" data-tie-key="' + esc(sr.tieKey) + '" data-tie-opt="' + esc(lid) + '">' + esc(lo ? lo.title : lid) + '</button>';
              }).join("") + '</div>';
            }
            return '<div class="tally-slot-row"><strong>Day ' + r.day.dayNum + ' ' + esc(sr.slot.label) + ':</strong> ' + esc(winOpt.title) + ' (' + sr.maxV + ' vote' + (sr.maxV > 1 ? "s" : "") + ')' + tieHtml + '</div>';
          }).join("");
          return slotLines;
        }).join("");

        tallyHtml =
          '<div class="tally-voter-pills">' + voterPills + '</div>' +
          '<div>' + summaryRows + '</div>' +
          '<div class="inline-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" id="hub-lock-winners-btn">Lock In Winners &amp; View Trip</button>' +
          '</div>';
      }

      body.innerHTML =
        '<p class="muted-note">Paste one or more <code>OPENROAD-VOTE:...</code> codes below (all together is fine).</p>' +
        '<textarea class="code-box" id="hub-tally-input" placeholder="Paste OPENROAD-VOTE:... codes here">' + esc(tallyRawText) + '</textarea>' +
        tallyHtml;
    } else {
      var codeText = gformView === "script" ? generateGoogleFormScript() : generateQuestionsList();
      body.innerHTML =
        '<p class="muted-note">Prefer Google Forms? Paste this script into <strong>script.google.com</strong> and run <code>createRoadTripVoteForm</code>.</p>' +
        '<div class="inline-actions" style="margin-top:0;margin-bottom:10px">' +
        '<button type="button" class="btn btn-sm ' + (gformView === "script" ? "btn-primary" : "btn-outline") + '" data-gform-view="script">Apps Script</button>' +
        '<button type="button" class="btn btn-sm ' + (gformView === "questions" ? "btn-primary" : "btn-outline") + '" data-gform-view="questions">Plain Questions List</button>' +
        '</div>' +
        '<textarea class="code-box" id="hub-gform-code" readonly style="min-height:170px">' + esc(codeText) + '</textarea>' +
        '<div class="inline-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" id="hub-copy-gform-btn">Copy to Clipboard</button>' +
        '</div>';
    }
  }

  /* ---------- Master Render ---------- */
  function renderAll() {
    updateBodyClasses();
    renderHeader();

    for (var i = 1; i <= 5; i++) {
      var scr = $("#screen-" + i);
      if (scr) scr.hidden = voteMode || step !== i;
    }
    var voteScr = $("#screen-vote");
    if (voteScr) voteScr.hidden = !voteMode;

    if (voteMode) {
      renderVoteMode();
      return;
    }
    if (step === 2) renderStep2();
    else if (step === 3) renderStep3();
    else if (step === 4) renderStep4();
    else if (step === 5) renderStep5();
  }

  /* ---------- Event Binding ---------- */
  function addCustomStopFromInputs(nameEl, nightsEl, driveEl) {
    var name = String(nameEl.value || "").trim();
    if (!name) {
      toast("Type a town or stop name first.");
      nameEl.focus();
      return false;
    }
    var nights = Math.max(MIN_NIGHTS, Math.min(MAX_NIGHTS, parseInt(nightsEl.value, 10) || 1));
    var coord = coordForInputValue(nameEl);
    if (coord && !String(driveEl.value || "").trim()) {
      fillDriveNote(driveEl.id, previousPointFor(nameEl.id), coord, false);
    }
    var parsed = parseDriveNote(driveEl.value);
    var id = newStopId();
    var newStop = {
      id: id,
      name: name,
      nights: nights,
      km: parsed.km,
      mins: parsed.mins,
      driveNote: parsed.driveNote
    };
    if (coord) {
      newStop.lat = coord.lat;
      newStop.lon = coord.lon;
    }
    state.customStops.push(newStop);
    state.stops[id] = { on: true, nights: nights };
    nameEl.value = "";
    driveEl.value = "";
    delete inputPicks[nameEl.id];
    delete autoDriveValues[driveEl.id];
    if (nameEl.id === "byo-stop-name") pendingStop = null;
    closeAc(nameEl.id);
    return true;
  }


  /* ---------- v4.1: Town lookup, autocomplete and map picker ---------- */
  var AU_TOWNS = (DATA.auTowns || []).map(function (row) {
    return { name: row[0], state: row[1], lat: row[2], lon: row[3], src: "local" };
  });
  var STATE_ABBR = {
    "new south wales": "NSW", "victoria": "VIC", "queensland": "QLD", "south australia": "SA",
    "western australia": "WA", "tasmania": "TAS", "northern territory": "NT", "australian capital territory": "ACT"
  };
  var NOMINATIM = "https://nominatim.openstreetmap.org/";
  var AC_INPUTS = {
    "byo-start": { drive: null },
    "byo-stop-name": { drive: "byo-stop-drive" },
    "s3-new-stop-name": { drive: "s3-new-stop-drive" }
  };
  var inputPicks = {};
  var acState = {};
  var byoMap = null;
  var byoLayers = null;
  var byoTownLayer = null;
  var mapTapMode = "start";
  var pendingStop = null;
  var mapTapSeq = 0;
  var lastDotClickAt = 0;
  var lastMapAction = null;
  var leafletLoading = false;
  var autoDriveValues = {};

  function normText(s) {
    var t = String(s == null ? "" : s).toLowerCase();
    if (t.normalize) t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return t.replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function townLabel(t) { return t.state ? t.name + ", " + t.state : t.name; }
  var stopSeq = 0;
  function newStopId() {
    stopSeq++;
    return "cstop_" + Date.now().toString(36) + "_" + stopSeq + "_" + Math.floor(Math.random() * 999);
  }
  function townKey(t) { return normText(t.name) + "|" + String(t.state || "").toLowerCase(); }
  function isFiniteNum(n) { return typeof n === "number" && isFinite(n); }
  function hasCoord(o) { return !!o && isFiniteNum(o.lat) && isFiniteNum(o.lon); }

  function stateAbbr(st) {
    var s = String(st || "").trim();
    if (!s) return "";
    if (/^(NSW|VIC|QLD|SA|WA|TAS|NT|ACT)$/i.test(s)) return s.toUpperCase();
    return STATE_ABBR[s.toLowerCase()] || "";
  }

  function findBundledTown(text) {
    var q = normText(text);
    if (!q) return null;
    var wantState = "";
    var m = /^(.*?)[ ,]+(nsw|vic|qld|sa|wa|tas|nt|act)$/.exec(q);
    if (m && m[1]) { q = m[1].trim(); wantState = m[2]; }
    var hits = AU_TOWNS.filter(function (t) {
      return normText(t.name) === q && (!wantState || t.state.toLowerCase() === wantState);
    });
    return hits.length ? hits[0] : null;
  }

  function localTownMatches(query) {
    var q = normText(query);
    if (q.length < 2) return [];
    var scored = [];
    AU_TOWNS.forEach(function (t, idx) {
      var n = normText(t.name);
      var full = normText(townLabel(t));
      var score = -1;
      if (n.indexOf(q) === 0) score = 0;
      else if (n.split(" ").some(function (w) { return w.indexOf(q) === 0; })) score = 1;
      else if (full.indexOf(q) === 0) score = 1;
      else if (n.indexOf(q) > 0) score = 2;
      if (score >= 0) scored.push({ t: t, score: score, idx: idx });
    });
    scored.sort(function (a, b) { return a.score - b.score || a.idx - b.idx; });
    return scored.slice(0, 8).map(function (x) { return x.t; });
  }

  function placeFromNominatim(item) {
    if (!item) return null;
    var a = item.address || {};
    if (a.country_code && String(a.country_code).toLowerCase() !== "au") return null;
    var kind = String(item.addresstype || item.type || "");
    if (/^(state|country)$/.test(kind)) return null;
    var name = a.city || a.town || a.village || a.hamlet || "";
    if (!name && /^(city|town|village|hamlet|suburb|municipality|locality)$/.test(kind)) name = item.name || "";
    if (!name) name = a.suburb || a.locality || "";
    if (!name) name = a.municipality || a.county || "";
    if (!name && kind !== "administrative") name = item.name || "";
    if (!name && item.display_name) name = String(item.display_name).split(",")[0];
    name = String(name || "").trim();
    if (/^(district|city|shire|municipality|county|region) of\b|\b(council|shire|region|district)$/i.test(name)) return null;
    var lat = parseFloat(item.lat);
    var lon = parseFloat(item.lon);
    if (!name || !isFinite(lat) || !isFinite(lon)) return null;
    return { name: name, state: stateAbbr(a.state), lat: lat, lon: lon, src: "live" };
  }

  function fetchJson(url, ms) {
    if (typeof fetch !== "function") return Promise.reject(new Error("no fetch"));
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, ms || 7000);
    return fetch(url, { headers: { "Accept": "application/json" }, signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) {
        clearTimeout(timer);
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      }, function (err) { clearTimeout(timer); throw err; });
  }

  function nearestBundledTown(lat, lon) {
    var best = null;
    var bestD = Infinity;
    AU_TOWNS.forEach(function (t) {
      var d = haversineKm({ lat: lat, lon: lon }, t);
      if (d < bestD) { bestD = d; best = t; }
    });
    return best ? { town: best, km: bestD } : null;
  }

  function haversineKm(a, b) {
    var R = 6371;
    var rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad;
    var dLon = (b.lon - a.lon) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function driveEstimate(from, to) {
    var road = haversineKm(from, to) * 1.25;
    var km = Math.max(1, Math.round(road));
    var mins = Math.max(5, Math.round(road / 82 * 60));
    if (mins >= 60) mins = Math.round(mins / 5) * 5;
    var time;
    if (mins < 60) time = "~" + mins + " min";
    else {
      var h = Math.floor(mins / 60);
      var mm = mins % 60;
      time = "~" + h + " hr" + (mm ? " " + mm + " min" : "");
    }
    return { text: time + ", " + km + " km", km: km, mins: mins };
  }

  function startCoord() {
    if (isFiniteNum(state.customStartLat) && isFiniteNum(state.customStartLon)) {
      return { lat: state.customStartLat, lon: state.customStartLon };
    }
    var b = findBundledTown(state.customStart);
    return b ? { lat: b.lat, lon: b.lon } : null;
  }

  function stopCoord(cs) {
    if (hasCoord(cs)) return { lat: cs.lat, lon: cs.lon };
    var b = findBundledTown(cs.name);
    return b ? { lat: b.lat, lon: b.lon } : null;
  }

  /* Previous point before a new stop in a given input context. */
  function previousPointFor(inputId) {
    var list = state.customStops || [];
    if (inputId === "s3-new-stop-name" && state.mode !== "custom") {
      for (var j = list.length - 1; j >= 0; j--) {
        var c0 = stopCoord(list[j]);
        if (c0) return c0;
      }
      return null;
    }
    for (var i = list.length - 1; i >= 0; i--) {
      var c = stopCoord(list[i]);
      if (c) return c;
    }
    if (state.mode === "custom") return startCoord();
    return null;
  }

  function coordForInputValue(inputEl) {
    var pick = inputPicks[inputEl.id];
    if (pick && pick.label === String(inputEl.value || "").trim()) return pick;
    var b = findBundledTown(inputEl.value);
    return b || null;
  }

  function fillDriveNote(driveId, from, to, force) {
    var el = driveId ? document.getElementById(driveId) : null;
    if (!el || !from || !to) return;
    var cur = String(el.value || "").trim();
    if (cur && !force && cur !== autoDriveValues[driveId]) return;
    var est = driveEstimate(from, to);
    el.value = est.text;
    autoDriveValues[driveId] = est.text;
  }

  /* ----- Autocomplete dropdown ----- */
  function acListEl(inputId) { return document.getElementById(inputId + "-ac"); }

  function closeAc(inputId) {
    var list = acListEl(inputId);
    var inp = document.getElementById(inputId);
    if (list) { list.hidden = true; list.innerHTML = ""; }
    if (inp) inp.setAttribute("aria-expanded", "false");
    if (acState[inputId]) { acState[inputId].items = []; acState[inputId].active = -1; }
  }

  function closeAllAc(except) {
    Object.keys(AC_INPUTS).forEach(function (id) { if (id !== except) closeAc(id); });
  }

  function renderAc(inputId, items, note) {
    var list = acListEl(inputId);
    var inp = document.getElementById(inputId);
    if (!list || !inp) return;
    if (!acState[inputId]) acState[inputId] = { items: [], active: -1, seq: 0, timer: null };
    acState[inputId].items = items;
    acState[inputId].active = -1;
    if (!items.length) {
      list.innerHTML = note ? '<div class="ac-note">' + esc(note) + '</div>' : "";
      list.hidden = !note;
      inp.setAttribute("aria-expanded", note ? "true" : "false");
      return;
    }
    list.innerHTML = items.map(function (t, i) {
      return '<button type="button" class="ac-item" role="option" data-ac-input="' + esc(inputId) + '" data-ac-idx="' + i + '" id="' + esc(inputId) + '-opt-' + i + '">' +
        '<span>' + esc(t.name) + (t.state ? ", " + esc(t.state) : "") + '</span>' +
        (t.state ? '<span class="ac-state">' + esc(t.state) + '</span>' : "") +
        '</button>';
    }).join("") + (note ? '<div class="ac-note">' + esc(note) + '</div>' : "");
    list.hidden = false;
    inp.setAttribute("aria-expanded", "true");
  }

  function mergeTowns(base, extra) {
    var seen = {};
    var out = [];
    base.concat(extra).forEach(function (t) {
      var k = townKey(t);
      if (seen[k]) return;
      // Skip a live duplicate that shares the name with a bundled town in the same state, or with no state.
      var dupName = out.some(function (o) {
        return normText(o.name) === normText(t.name) && (!t.state || !o.state || o.state === t.state);
      });
      if (dupName) return;
      seen[k] = true;
      out.push(t);
    });
    return out.slice(0, 10);
  }

  function onAcInput(inp) {
    var inputId = inp.id;
    if (!acState[inputId]) acState[inputId] = { items: [], active: -1, seq: 0, timer: null };
    var st = acState[inputId];
    clearTimeout(st.timer);
    st.seq++;
    var pick = inputPicks[inputId];
    if (pick && pick.label !== String(inp.value || "").trim()) delete inputPicks[inputId];
    if (inputId === "byo-stop-name" && pendingStop && pendingStop.label !== String(inp.value || "").trim()) {
      pendingStop = null;
      refreshByoMap(false);
    }
    var q = String(inp.value || "").trim();
    if (normText(q).length < 2) { closeAc(inputId); return; }
    var local = localTownMatches(q);
    renderAc(inputId, local, local.length ? "" : "Looking up more towns...");
    var mySeq = st.seq;
    st.timer = setTimeout(function () {
      liveTownSearch(q)
        .then(function (live) {
          if (mySeq !== st.seq || document.activeElement !== inp) return;
          var qn = normText(q);
          live = live.filter(function (t) { return normText(t.name).indexOf(qn) >= 0; });
          var merged = mergeTowns(localTownMatches(q), live);
          renderAc(inputId, merged, merged.length ? "" : "No matching town found. You can still use what you typed.");
        })
        .catch(function () {
          if (mySeq !== st.seq) return;
          if (!local.length) renderAc(inputId, [], "Live town lookup is unavailable right now. You can still use what you typed.");
        });
    }, 350);
  }

  function chooseAcItem(inputId, idx) {
    var st = acState[inputId];
    var inp = document.getElementById(inputId);
    if (!st || !inp || !st.items[idx]) return;
    applyTownToInput(inp, st.items[idx]);
    closeAc(inputId);
  }

  function applyTownToInput(inp, town) {
    var inputId = inp.id;
    var label = townLabel(town);
    inp.value = label;
    inputPicks[inputId] = { label: label, name: town.name, state: town.state, lat: town.lat, lon: town.lon };
    if (acState[inputId]) { acState[inputId].seq++; clearTimeout(acState[inputId].timer); }

    if (inputId === "byo-start") {
      state.customStart = label;
      state.customStartLat = town.lat;
      state.customStartLon = town.lon;
      setMapTapMode("stop");
      setMapStatus("Start town set to " + label + ". Now tap the map or type to add your next stop.");
      refreshByoMap(true, { lat: town.lat, lon: town.lon });
      var stopInp = $("#byo-stop-name");
      if (stopInp && stopInp.value.trim()) fillDriveNote("byo-stop-drive", startCoord(), coordForInputValue(stopInp), true);
      return;
    }

    var driveId = AC_INPUTS[inputId] && AC_INPUTS[inputId].drive;
    fillDriveNote(driveId, previousPointFor(inputId), town, true);
    if (inputId === "byo-stop-name") {
      pendingStop = { label: label, lat: town.lat, lon: town.lon };
      refreshByoMap(true, { lat: town.lat, lon: town.lon });
    }
  }

  function moveAcActive(inputId, dir) {
    var st = acState[inputId];
    var list = acListEl(inputId);
    if (!st || !list || list.hidden || !st.items.length) return;
    st.active = (st.active + dir + st.items.length) % st.items.length;
    $all(".ac-item", list).forEach(function (b, i) { b.classList.toggle("active", i === st.active); });
    var el = document.getElementById(inputId + "-opt-" + st.active);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }

  /* ----- Map picker ----- */
  function setMapStatus(msg) {
    var el = $("#byo-map-status");
    if (el) el.textContent = msg;
  }

  function setMapTapMode(mode) {
    mapTapMode = mode === "stop" ? "stop" : "start";
    var a = $("#map-mode-start");
    var b = $("#map-mode-stop");
    if (a) { a.classList.toggle("active", mapTapMode === "start"); a.setAttribute("aria-pressed", mapTapMode === "start" ? "true" : "false"); }
    if (b) { b.classList.toggle("active", mapTapMode === "stop"); b.setAttribute("aria-pressed", mapTapMode === "stop" ? "true" : "false"); }
  }

  function loadLeafletFallback(done) {
    if (window.L) { done(); return; }
    if (leafletLoading) return;
    leafletLoading = true;
    var s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js";
    s.onload = function () { leafletLoading = false; done(); };
    s.onerror = function () { leafletLoading = false; done(); };
    document.head.appendChild(s);
    if (!document.querySelector('link[href*="cdnjs"][href*="leaflet"]')) {
      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css";
      document.head.appendChild(l);
    }
  }

  function showMapFallback(show) {
    var fb = $("#byo-map-fallback");
    if (fb) fb.hidden = !show;
  }

  function pinIcon(text, cls) {
    return window.L.divIcon({
      className: "or-pin " + cls,
      html: "<span><b>" + esc(text) + "</b></span>",
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });
  }

  function initByoMap() {
    var el = $("#byo-map");
    if (!el) return;
    if (!window.L) {
      showMapFallback(true);
      loadLeafletFallback(function () {
        if (window.L) { showMapFallback(false); initByoMap(); }
      });
      return;
    }
    showMapFallback(false);
    if (byoMap) {
      setTimeout(function () { byoMap.invalidateSize(); refreshByoMap(true); }, 60);
      return;
    }
    byoMap = window.L.map(el, { scrollWheelZoom: false, tap: true, worldCopyJump: false }).setView([-28.5, 134.5], 4);
    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(byoMap);
    byoTownLayer = window.L.layerGroup().addTo(byoMap);
    AU_TOWNS.forEach(function (t) {
      var m = window.L.circleMarker([t.lat, t.lon], {
        radius: 4, color: "#0b2c59", weight: 1, fillColor: "#febb02", fillOpacity: 0.85
      });
      m.bindTooltip(esc(townLabel(t)), { direction: "top", className: "or-town-tip" });
      m.on("click", function (ev) {
        // Stop this tap reaching the map's own click handler (Leaflet bubbles marker clicks to the map).
        lastDotClickAt = Date.now();
        if (ev) {
          window.L.DomEvent.stopPropagation(ev);
          if (ev.originalEvent) window.L.DomEvent.stopPropagation(ev.originalEvent);
        }
        applyMapTown(t, "pin");
      });
      m.addTo(byoTownLayer);
    });
    byoLayers = window.L.layerGroup().addTo(byoMap);
    byoMap.on("click", onByoMapClick);
    byoMap.on("zoomend", updateTownPinVisibility);
    updateTownPinVisibility();
    setTimeout(function () { byoMap.invalidateSize(); refreshByoMap(true); }, 80);
  }

  function updateTownPinVisibility() {
    if (!byoMap || !byoTownLayer) return;
    var show = true;
    if (show && !byoMap.hasLayer(byoTownLayer)) byoMap.addLayer(byoTownLayer);
    if (!show && byoMap.hasLayer(byoTownLayer)) byoMap.removeLayer(byoTownLayer);
  }

  function onByoMapClick(e) {
    if (!e || !e.latlng) return;
    // Ignore the map click that follows a yellow town dot tap (mouse or touch).
    if (Date.now() - lastDotClickAt < 400) return;
    var lat = e.latlng.lat;
    var lon = e.latlng.lng;
    var seq = ++mapTapSeq;
    setMapStatus("Finding the nearest town...");
    reverseTown(lat, lon, 10)
      .then(function (place) {
        if (seq !== mapTapSeq) return;
        if (place) {
          // Keep the pin where the finger tapped, but use the resolved town name.
          applyMapTown({ name: place.name, state: place.state, lat: lat, lon: lon }, "tap", { lat: lat, lon: lon });
        } else {
          fallbackMapPoint(lat, lon);
        }
      })
      .catch(function () {
        if (seq !== mapTapSeq) return;
        fallbackMapPoint(lat, lon);
      });
  }

  function reverseTown(lat, lon, zoom) {
    return fetchJson(NOMINATIM + "reverse?format=jsonv2&lat=" + lat.toFixed(5) + "&lon=" + lon.toFixed(5) + "&zoom=" + zoom + "&addressdetails=1", 7000)
      .then(function (row) {
        var place = placeFromNominatim(row);
        // zoom=10 can resolve to the whole state in rural areas, so zoom in once more.
        if (!place && zoom < 14) return reverseTown(lat, lon, 14);
        return place;
      });
  }

  function placeFromPhoton(f) {
    var p = (f && f.properties) || {};
    var g = (f && f.geometry && f.geometry.coordinates) || [];
    if (String(p.countrycode || "").toUpperCase() !== "AU") return null;
    if (!/^(city|town|village|hamlet|suburb|locality)$/.test(String(p.osm_value || ""))) return null;
    var lon = parseFloat(g[0]);
    var lat = parseFloat(g[1]);
    if (!p.name || !isFinite(lat) || !isFinite(lon)) return null;
    return { name: String(p.name), state: stateAbbr(p.state), lat: lat, lon: lon, src: "live" };
  }

  /* Live lookup: OpenStreetMap Nominatim plus Photon (both free, no key).
     Nominatim matches full names, Photon also matches partial names as you type. */
  function liveTownSearch(q) {
    var nom = fetchJson(NOMINATIM + "search?format=jsonv2&countrycodes=au&limit=6&addressdetails=1&q=" + encodeURIComponent(q), 7000)
      .then(function (rows) { return (Array.isArray(rows) ? rows : []).map(placeFromNominatim).filter(Boolean); })
      .catch(function () { return null; });
    var pho = fetchJson("https://photon.komoot.io/api/?limit=8&lang=en&bbox=112,-44,154,-10&q=" + encodeURIComponent(q), 7000)
      .then(function (res) { return ((res && res.features) || []).map(placeFromPhoton).filter(Boolean); })
      .catch(function () { return null; });
    return Promise.all([nom, pho]).then(function (pair) {
      if (pair[0] === null && pair[1] === null) throw new Error("live lookup unavailable");
      return (pair[1] || []).concat(pair[0] || []);
    });
  }

  function fallbackMapPoint(lat, lon) {
    var near = nearestBundledTown(lat, lon);
    if (near && near.km <= 40) {
      applyMapTown(near.town, "tap");
      return;
    }
    applyMapTown({ name: "Map point " + lat.toFixed(2) + ", " + lon.toFixed(2), state: "", lat: lat, lon: lon }, "tap");
  }

  function applyMapTown(town, source, tappedAt) {
    var label = townLabel(town);
    var startInp = $("#byo-start");
    var useStart = mapTapMode === "start" || !String(state.customStart || "").trim();
    if (useStart) {
      if (startInp) startInp.value = label;
      state.customStart = label;
      state.customStartLat = town.lat;
      state.customStartLon = town.lon;
      inputPicks["byo-start"] = { label: label, name: town.name, state: town.state, lat: town.lat, lon: town.lon };
      lastMapAction = { type: "start" };
      setMapTapMode("stop");
      setMapStatus("Start town set to " + label + ". Now tap the map to add your next stop.");
      refreshByoMap(true, tappedAt || null);
      toast("Start town: " + label);
      return;
    }
    var nights = Math.max(MIN_NIGHTS, Math.min(MAX_NIGHTS, parseInt($("#byo-stop-nights").value, 10) || 2));
    var prev = previousPointFor("byo-stop-name");
    var est = prev ? driveEstimate(prev, town) : null;
    var id = newStopId();
    state.customStops.push({
      id: id,
      name: label,
      nights: nights,
      km: est ? est.km : 90,
      mins: est ? est.mins : 60,
      driveNote: est ? est.text : "",
      lat: town.lat,
      lon: town.lon
    });
    state.stops[id] = { on: true, nights: nights };
    lastMapAction = { type: "stop", id: id };
    pendingStop = null;
    var stopInp = $("#byo-stop-name");
    if (stopInp) stopInp.value = "";
    var driveEl = $("#byo-stop-drive");
    if (driveEl) driveEl.value = "";
    renderByoStopList();
    setMapStatus("Added stop " + state.customStops.length + ": " + label + (est ? " (" + est.text + ")" : "") + ".");
    refreshByoMap(true);
    toast("Stop added: " + label);
  }

  function refreshByoMap(fit, focus) {
    updateMapCount();
    if (!byoMap || !byoLayers || !window.L) return;
    byoLayers.clearLayers();
    var pts = [];
    var sc = String(state.customStart || "").trim() ? startCoord() : null;
    if (sc) {
      pts.push(sc);
      window.L.marker([sc.lat, sc.lon], { icon: pinIcon("S", "or-pin-start"), title: "Start: " + state.customStart, zIndexOffset: 500 })
        .bindTooltip("Start: " + esc(state.customStart), { direction: "top", offset: [7, -28] })
        .addTo(byoLayers);
    }
    (state.customStops || []).forEach(function (cs, idx) {
      var c = stopCoord(cs);
      if (!c) return;
      pts.push(c);
      window.L.marker([c.lat, c.lon], { icon: pinIcon(String(idx + 1), "or-pin-stop"), title: cs.name, zIndexOffset: 600 })
        .bindTooltip((idx + 1) + ". " + esc(cs.name), { direction: "top", offset: [7, -28] })
        .addTo(byoLayers);
    });
    if (pts.length >= 2) {
      window.L.polyline(pts.map(function (p) { return [p.lat, p.lon]; }), { color: "#0d9488", weight: 4, opacity: 0.9 }).addTo(byoLayers);
    }
    var pend = pendingStop;
    if (pend) {
      var last = pts.length ? pts[pts.length - 1] : null;
      window.L.marker([pend.lat, pend.lon], { icon: pinIcon("+", "or-pin-pending"), title: pend.label, zIndexOffset: 700 })
        .bindTooltip("Next: " + esc(pend.label) + " (tap + Add Stop)", { direction: "top", offset: [7, -28] })
        .addTo(byoLayers);
      if (last) {
        window.L.polyline([[last.lat, last.lon], [pend.lat, pend.lon]], { color: "#0d9488", weight: 3, opacity: 0.7, dashArray: "6 8" }).addTo(byoLayers);
      }
      pts = pts.concat([pend]);
    }
    if (!fit) return;
    if (pts.length >= 2) {
      byoMap.fitBounds(pts.map(function (p) { return [p.lat, p.lon]; }), { padding: [40, 40], maxZoom: 11 });
    } else if (pts.length === 1) {
      byoMap.setView([pts[0].lat, pts[0].lon], Math.max(byoMap.getZoom(), 8));
    } else if (focus) {
      byoMap.setView([focus.lat, focus.lon], 8);
    }
  }

  function updateMapCount() {
    var el = $("#byo-map-count");
    if (!el) return;
    var n = (state.customStops || []).length;
    el.textContent = (String(state.customStart || "").trim() ? "Start set" : "No start yet") + ", " + n + " stop" + (n === 1 ? "" : "s");
  }

  function syncMapModeForState() {
    setMapTapMode(String(state.customStart || "").trim() ? "stop" : "start");
    setMapStatus(String(state.customStart || "").trim()
      ? "Tap the map to add your next stop, or switch back to change the start town."
      : "Tap the map to set your start town.");
  }

  function bindV41Events() {
    document.addEventListener("pointerdown", function (e) {
      var item = e.target.closest("[data-ac-input]");
      if (item) {
        e.preventDefault();
        chooseAcItem(item.getAttribute("data-ac-input"), parseInt(item.getAttribute("data-ac-idx"), 10));
        return;
      }
      if (!e.target.closest(".ac-wrap")) closeAllAc();
    });

    document.addEventListener("click", function (e) {
      var t = e.target;
      var modeBtn = t.closest("[data-map-mode]");
      if (modeBtn) {
        setMapTapMode(modeBtn.getAttribute("data-map-mode"));
        setMapStatus(mapTapMode === "start" ? "Tap the map to set your start town." : "Tap the map to add your next stop.");
        return;
      }
      if (t.closest("#byo-map-fit-btn")) {
        if (byoMap) refreshByoMap(true);
        return;
      }
      if (t.closest("#byo-map-undo-btn")) {
        if (!lastMapAction) { toast("No map tap to undo yet."); return; }
        if (lastMapAction.type === "stop") {
          var uid = lastMapAction.id;
          state.customStops = state.customStops.filter(function (cs) { return cs.id !== uid; });
          delete state.stops[uid];
          renderByoStopList();
          setMapStatus("Last map stop removed.");
        } else {
          state.customStart = "";
          state.customStartLat = null;
          state.customStartLon = null;
          var si = $("#byo-start");
          if (si) si.value = "";
          delete inputPicks["byo-start"];
          setMapTapMode("start");
          setMapStatus("Start town cleared. Tap the map to set your start town.");
        }
        lastMapAction = null;
        refreshByoMap(true);
        return;
      }
    });

    document.addEventListener("input", function (e) {
      var t = e.target;
      if (!t.id || !AC_INPUTS[t.id]) return;
      if (t.id === "byo-start") {
        var pk = inputPicks["byo-start"];
        if (!pk || pk.label !== t.value.trim()) {
          var b = findBundledTown(t.value);
          state.customStartLat = b ? b.lat : null;
          state.customStartLon = b ? b.lon : null;
          if (b && normText(t.value) === normText(townLabel(b))) {
            setMapTapMode("stop");
          }
        }
        refreshByoMap(false);
      }
      onAcInput(t);
    });

    document.addEventListener("keydown", function (e) {
      var t = e.target;
      if (!t.id || !AC_INPUTS[t.id]) return;
      var st = acState[t.id];
      var list = acListEl(t.id);
      var open = list && !list.hidden && st && st.items.length;
      if (e.key === "ArrowDown" && open) { e.preventDefault(); moveAcActive(t.id, 1); }
      else if (e.key === "ArrowUp" && open) { e.preventDefault(); moveAcActive(t.id, -1); }
      else if (e.key === "Enter" && open && st.active >= 0) { e.preventDefault(); chooseAcItem(t.id, st.active); }
      else if (e.key === "Enter" && open && t.id !== "byo-start" && st.items.length) {
        // Enter with no highlight picks the top suggestion instead of submitting nothing.
        e.preventDefault();
        chooseAcItem(t.id, 0);
      } else if (e.key === "Escape") { closeAc(t.id); }
    });

    document.addEventListener("focusin", function (e) {
      var t = e.target;
      if (t.id && AC_INPUTS[t.id] && normText(t.value).length >= 2 && !inputPicks[t.id]) onAcInput(t);
    });

    document.addEventListener("focusout", function (e) {
      var t = e.target;
      if (!t.id || !AC_INPUTS[t.id]) return;
      setTimeout(function () {
        if (document.activeElement !== t) closeAc(t.id);
      }, 200);
      // If the typed town matches a known town exactly, lock in its coordinates.
      if (!inputPicks[t.id]) {
        var b = findBundledTown(t.value);
        if (b) {
          inputPicks[t.id] = { label: String(t.value).trim(), name: b.name, state: b.state, lat: b.lat, lon: b.lon };
          if (t.id === "byo-start") {
            state.customStartLat = b.lat;
            state.customStartLon = b.lon;
            setMapTapMode("stop");
            refreshByoMap(true);
          } else {
            var dId = AC_INPUTS[t.id].drive;
            var dEl = dId ? document.getElementById(dId) : null;
            if (dEl && !String(dEl.value || "").trim()) fillDriveNote(dId, previousPointFor(t.id), b, false);
            if (t.id === "byo-stop-name") {
              pendingStop = { label: townLabel(b), lat: b.lat, lon: b.lon };
              refreshByoMap(true);
            }
          }
        }
      }
    });
  }

  function bindEvents() {
    document.addEventListener("click", function (e) {
      var t = e.target;

      var brandBtn = t.closest("#brand-home-btn");
      if (brandBtn) {
        if (kidsDirectMode) {
          kidsDirectMode = false;
          kidsViewActive = false;
          try { history.replaceState(null, "", window.location.href.split("#")[0]); } catch (err) {}
        }
        voteMode = false;
        goStep(1);
        return;
      }

      var jumpBtn = t.closest("[data-jump-step]");
      if (jumpBtn && !jumpBtn.disabled) {
        goStep(parseInt(jumpBtn.getAttribute("data-jump-step"), 10));
        return;
      }

      if (t.closest("#start-preplanned-btn")) {
        if (state.mode !== "preplanned") {
          state = defaultState(DATA.routes[0].id, "preplanned");
        }
        goStep(2);
        return;
      }

      if (t.closest("#start-custom-btn")) {
        if (state.mode !== "custom") {
          state = defaultState(DATA.routes[0].id, "custom");
          state.stops = {};
        }
        goStep(2);
        return;
      }

      var navBtn = t.closest("[data-nav]");
      if (navBtn) {
        var dir = navBtn.getAttribute("data-nav");
        goStep(dir === "next" ? step + 1 : step - 1);
        return;
      }

      var routeCard = t.closest("[data-select-route]");
      if (routeCard) {
        var rid = routeCard.getAttribute("data-select-route");
        if (state.route !== rid || state.mode !== "preplanned") {
          state = defaultState(rid, "preplanned");
          activeDay = 0;
          mapSelectedStopId = null;
        }
        renderStep2();
        return;
      }

      if (t.closest("#byo-add-stop-btn")) {
        if (addCustomStopFromInputs($("#byo-stop-name"), $("#byo-stop-nights"), $("#byo-stop-drive"))) {
          renderByoStopList();
          refreshByoMap(true);
          toast("Stop added!");
        }
        return;
      }

      var moveBtn = t.closest("[data-byo-move]");
      if (moveBtn && !moveBtn.disabled) {
        var idx = parseInt(moveBtn.getAttribute("data-idx"), 10);
        var dirMove = moveBtn.getAttribute("data-byo-move") === "up" ? -1 : 1;
        var swap = idx + dirMove;
        if (swap >= 0 && swap < state.customStops.length) {
          var tmp = state.customStops[idx];
          state.customStops[idx] = state.customStops[swap];
          state.customStops[swap] = tmp;
          renderByoStopList();
          refreshByoMap(true);
        }
        return;
      }

      var nightsBtn = t.closest("[data-nights-delta]");
      if (nightsBtn) {
        var sid = nightsBtn.getAttribute("data-stop-id");
        var delta = parseInt(nightsBtn.getAttribute("data-nights-delta"), 10);
        if (!state.stops[sid]) state.stops[sid] = { on: true, nights: 1 };
        var curN = state.stops[sid].nights || 1;
        state.stops[sid].nights = Math.max(MIN_NIGHTS, Math.min(MAX_NIGHTS, curN + delta));
        state.customStops.forEach(function (cs) {
          if (cs.id === sid) cs.nights = state.stops[sid].nights;
        });
        renderAll();
        return;
      }

      var rmStopBtn = t.closest("[data-remove-custom-stop]");
      if (rmStopBtn) {
        var rmId = rmStopBtn.getAttribute("data-remove-custom-stop");
        state.customStops = state.customStops.filter(function (cs) { return cs.id !== rmId; });
        delete state.stops[rmId];
        renderAll();
        toast("Stop removed.");
        return;
      }

      if (t.closest("#s3-toggle-add-stop")) {
        var f = $("#s3-add-stop-form");
        f.hidden = !f.hidden;
        if (!f.hidden) $("#s3-new-stop-name").focus();
        return;
      }
      if (t.closest("#s3-cancel-new-stop")) {
        $("#s3-add-stop-form").hidden = true;
        return;
      }
      if (t.closest("#s3-save-new-stop")) {
        if (addCustomStopFromInputs($("#s3-new-stop-name"), $("#s3-new-stop-nights"), $("#s3-new-stop-drive"))) {
          $("#s3-add-stop-form").hidden = true;
          renderStep3();
          toast("Custom stop added!");
        }
        return;
      }

      var vibeBtn = t.closest("[data-set-vibe]");
      if (vibeBtn) {
        state.vibe = vibeBtn.getAttribute("data-set-vibe");
        renderStep3();
        return;
      }

      var budgetBtn = t.closest("[data-set-budget]");
      if (budgetBtn) {
        state.budget = budgetBtn.getAttribute("data-set-budget");
        renderStep3();
        return;
      }

      if (t.closest("#s3-map-toggle")) {
        s3MapExpanded = !s3MapExpanded;
        renderStep3();
        return;
      }
      if (t.closest("#s5-map-toggle")) {
        s5MapExpanded = !s5MapExpanded;
        renderStep5();
        return;
      }

      var mapPin = t.closest("[data-map-stop]");
      if (mapPin) {
        mapSelectedStopId = mapPin.getAttribute("data-map-stop");
        if (step === 3 && s3MapExpanded) renderStep3();
        return;
      }

      var dayBtn = t.closest("[data-select-day]");
      if (dayBtn) {
        activeDay = parseInt(dayBtn.getAttribute("data-select-day"), 10);
        customPickOpen = false;
        renderStep4();
        return;
      }

      if (t.closest("#s4-surprise-btn")) {
        var days = buildDays();
        if (days[activeDay]) {
          var alreadyFilled = Object.keys(picksFor(days[activeDay])).length === SLOTS.length;
          fillDay(days[activeDay], alreadyFilled);
          renderStep4();
          toast("Day " + days[activeDay].dayNum + " filled with top picks!");
        }
        return;
      }

      if (t.closest("#s4-custom-pick-btn")) {
        customPickOpen = !customPickOpen;
        renderStep4();
        return;
      }
      if (t.closest("#cp-cancel-btn")) {
        customPickOpen = false;
        renderStep4();
        return;
      }
      if (t.closest("#cp-save-btn")) {
        var daysNow = buildDays();
        var curDay = daysNow[activeDay];
        if (!curDay) return;
        var title = String($("#cp-title").value || "").trim();
        if (!title) {
          toast("Give your custom pick a title.");
          $("#cp-title").focus();
          return;
        }
        var slot = $("#cp-slot").value;
        var desc = String($("#cp-desc").value || "").trim();
        var cost = Math.max(0, parseInt($("#cp-cost").value, 10) || 0);
        var optId = "cp_" + Date.now().toString(36);
        if (!state.customPicks[curDay.stop.id]) state.customPicks[curDay.stop.id] = {};
        if (!state.customPicks[curDay.stop.id][slot]) state.customPicks[curDay.stop.id][slot] = [];
        state.customPicks[curDay.stop.id][slot].unshift({
          id: optId,
          title: title,
          desc: desc,
          cost: cost,
          unit: slot === "stay" ? "night" : "pp",
          custom: true
        });
        var dk = dayKey(curDay);
        if (!state.picks[dk]) state.picks[dk] = {};
        state.picks[dk][slot] = optId;
        customPickOpen = false;
        renderStep4();
        toast("Custom pick saved!");
        return;
      }

      if (t.closest("#s4-family-vote-btn")) {
        openFamilyHub("send");
        return;
      }

      var pickBtn = t.closest("[data-pick-opt]");
      if (pickBtn) {
        var dkPick = pickBtn.getAttribute("data-day-key");
        var slPick = pickBtn.getAttribute("data-slot");
        var oidPick = pickBtn.getAttribute("data-opt-id");
        if (!state.picks[dkPick]) state.picks[dkPick] = {};
        if (state.picks[dkPick][slPick] === oidPick) delete state.picks[dkPick][slPick];
        else state.picks[dkPick][slPick] = oidPick;
        renderStep4();
        return;
      }

      /* Step 5 & Kids' Itinerary actions */
      if (t.closest("#tab-full-trip") || t.closest("#kids-back-full-btn")) {
        kidsViewActive = false;
        kidsDirectMode = false;
        renderAll();
        syncHash();
        return;
      }
      if (t.closest("#tab-kids-trip")) {
        kidsViewActive = true;
        renderAll();
        syncHash();
        return;
      }

      var editDayBtn = t.closest("[data-edit-day]");
      if (editDayBtn) {
        activeDay = parseInt(editDayBtn.getAttribute("data-edit-day"), 10);
        goStep(4);
        return;
      }

      if (t.closest("#s5-copy-share-btn")) {
        var shareUrl = buildUrlWithHash("trip", true);
        copyText(shareUrl, function () { toast("Share link copied!"); });
        return;
      }
      if (t.closest("#s5-copy-kids-btn") || t.closest("#kids-copy-link-btn")) {
        var kidsUrl = buildUrlWithHash("kids", true);
        copyText(kidsUrl, function () { toast("Kids' Itinerary link copied!"); });
        return;
      }
      if (t.closest("#s5-calendar-btn")) {
        downloadICS(false);
        return;
      }
      if (t.closest("#kids-calendar-btn")) {
        downloadICS(true);
        return;
      }
      if (t.closest("#s5-tally-btn")) {
        openFamilyHub("tally");
        return;
      }
      if (t.closest("#s5-print-btn")) {
        kidsViewActive = false;
        updateBodyClasses();
        window.print();
        return;
      }
      if (t.closest("#s5-print-kids-btn") || t.closest("#kids-print-btn")) {
        var wasKids = kidsViewActive;
        kidsViewActive = true;
        renderAll();
        window.print();
        if (!wasKids && !kidsDirectMode) {
          kidsViewActive = false;
          renderAll();
        }
        return;
      }
      if (t.closest("#s5-start-over-btn")) {
        state = defaultState(DATA.routes[0].id, "preplanned");
        maxStepReached = 1;
        activeDay = 0;
        kidsViewActive = false;
        kidsDirectMode = false;
        try { history.replaceState(null, "", window.location.href.split("#")[0]); } catch (err) {}
        goStep(1);
        return;
      }

      /* Family Hub Modal controls */
      var closeModalBtn = t.closest("[data-close-modal]");
      if (closeModalBtn || t.id === "modal-family-hub") {
        closeFamilyHub();
        return;
      }
      var hubTabBtn = t.closest("[data-hub-tab]");
      if (hubTabBtn) {
        hubTab = hubTabBtn.getAttribute("data-hub-tab");
        renderFamilyHub();
        return;
      }
      if (t.closest("#hub-copy-vote-url")) {
        copyText($("#hub-vote-url").value, function () { toast("Family vote link copied!"); });
        return;
      }
      if (t.closest("#hub-preview-vote-btn")) {
        closeFamilyHub();
        voteMode = true;
        voteActiveDay = 0;
        votePicks = {};
        renderAll();
        window.scrollTo(0, 0);
        return;
      }
      var voterPill = t.closest("[data-toggle-voter]");
      if (voterPill) {
        var vid = voterPill.getAttribute("data-toggle-voter");
        excludedVoters[vid] = !excludedVoters[vid];
        renderFamilyHub();
        return;
      }
      var tieBtn = t.closest("[data-tie-key]");
      if (tieBtn) {
        tieOverrides[tieBtn.getAttribute("data-tie-key")] = tieBtn.getAttribute("data-tie-opt");
        renderFamilyHub();
        return;
      }
      if (t.closest("#hub-lock-winners-btn")) {
        var voters = parseVotesFromText(tallyRawText);
        var res = computeTally(voters);
        res.forEach(function (r) {
          var dk = dayKey(r.day);
          if (!state.picks[dk]) state.picks[dk] = {};
          r.slots.forEach(function (sr) {
            if (sr.winnerId) state.picks[dk][sr.slot.id] = sr.winnerId;
          });
        });
        closeFamilyHub();
        toast("Family winners locked in!");
        goStep(5);
        return;
      }
      var gformBtn = t.closest("[data-gform-view]");
      if (gformBtn) {
        gformView = gformBtn.getAttribute("data-gform-view");
        renderFamilyHub();
        return;
      }
      if (t.closest("#hub-copy-gform-btn")) {
        copyText($("#hub-gform-code").value, function () { toast("Copied to clipboard!"); });
        return;
      }

      /* Vote Mode actions */
      var vDayBtn = t.closest("[data-vote-day]");
      if (vDayBtn) {
        voteActiveDay = parseInt(vDayBtn.getAttribute("data-vote-day"), 10);
        renderVoteMode();
        return;
      }
      var vPickBtn = t.closest("[data-vote-pick]");
      if (vPickBtn) {
        var vdk = vPickBtn.getAttribute("data-day-key");
        var vsl = vPickBtn.getAttribute("data-slot");
        var voidId = vPickBtn.getAttribute("data-opt-id");
        if (!votePicks[vdk]) votePicks[vdk] = {};
        votePicks[vdk][vsl] = voidId;
        renderVoteMode();
        return;
      }
      if (t.closest("#vote-copy-code-btn")) {
        var nm = ($("#vote-name-input") && $("#vote-name-input").value) || "Family Member";
        var payload = buildVotePayload(nm);
        var out = $("#vote-code-output");
        if (out) out.value = payload;
        copyText(payload, function () { toast("Vote code copied!"); });
        return;
      }
      if (t.closest("#vote-exit-btn")) {
        voteMode = false;
        try { history.replaceState(null, "", window.location.href.split("#")[0]); } catch (err) {}
        renderAll();
        return;
      }
    });

    document.addEventListener("change", function (e) {
      var t = e.target;
      if (t.hasAttribute("data-start-date")) {
        if (isValidISODate(t.value)) {
          state.startDate = t.value;
          renderStep5();
          syncHash();
          toast("Trip dates updated.");
        } else {
          t.value = tripStartDate();
        }
        return;
      }
      if (t.hasAttribute("data-toggle-stop")) {
        var sid = t.getAttribute("data-toggle-stop");
        if (!state.stops[sid]) state.stops[sid] = { on: true, nights: 1 };
        state.stops[sid].on = t.checked;
        renderStep3();
        return;
      }
      if (t.hasAttribute("data-kids-check")) {
        var ck = t.getAttribute("data-kids-check");
        kidsChecks[ck] = t.checked;
        renderKidsItinerary();
        return;
      }
    });

    document.addEventListener("input", function (e) {
      var t = e.target;
      if (t.id === "byo-title") {
        state.customTitle = t.value;
      } else if (t.id === "byo-start") {
        state.customStart = t.value;
      } else if (t.id === "hub-tally-input") {
        tallyRawText = t.value;
        renderFamilyHub();
        var inp = $("#hub-tally-input");
        if (inp) {
          inp.focus();
          inp.selectionStart = inp.selectionEnd = inp.value.length;
        }
      }
    });
  }

  /* ---------- Init & Hash Loading ---------- */
  function loadFromHash() {
    var h = window.location.hash || "";
    if (h.indexOf("#kids=") === 0) {
      var ks = decodeState(h.slice(6));
      if (ks) {
        state = ks;
        step = 5;
        maxStepReached = 5;
        kidsViewActive = true;
        kidsDirectMode = true;
        voteMode = false;
        return true;
      }
    }
    if (h.indexOf("#vote=") === 0) {
      var vs = decodeState(h.slice(6));
      if (vs) {
        state = vs;
        voteMode = true;
        voteActiveDay = 0;
        votePicks = {};
        kidsViewActive = false;
        kidsDirectMode = false;
        return true;
      }
    }
    if (h.indexOf("#trip=") === 0) {
      var ts = decodeState(h.slice(6));
      if (ts) {
        state = ts;
        step = 5;
        maxStepReached = 5;
        voteMode = false;
        kidsViewActive = false;
        kidsDirectMode = false;
        return true;
      }
    }
    return false;
  }

  function init() {
    state = defaultState(DATA.routes[0].id, "preplanned");
    loadFromHash();
    bindEvents();
    bindV41Events();
    renderAll();
    window.addEventListener("hashchange", function () {
      if (loadFromHash()) renderAll();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
