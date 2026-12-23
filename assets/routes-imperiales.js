/* Projection de desserte RP. Aucune connexion au serveur de jeu. */
(function () {
  'use strict';
  var svg = document.getElementById('route-map');
  if (!svg) return;
  var ns = 'http://www.w3.org/2000/svg';
  var filter = document.getElementById('route-filter');
  var toggle = document.getElementById('motion-toggle');
  var status = document.getElementById('motion-status');
  var error = document.getElementById('route-error');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var running = !reduced.matches;
  var elapsed = 0;
  var previous = null;
  var frame = null;
  var tracks = [];

  function element(tag, attributes, text) {
    var node = document.createElementNS(ns, tag);
    Object.keys(attributes).forEach(function (key) { node.setAttribute(key, attributes[key]); });
    if (text) node.textContent = text;
    return node;
  }
  function updateStatus() {
    toggle.textContent = running ? 'Mettre en pause' : 'Animer les convois';
    status.textContent = running ? (document.hidden ? 'Animation suspendue · onglet masqué' : 'Projection animée · boucle RP') : 'Projection en pause';
  }
  function paint() {
    tracks.forEach(function (track) {
      var progress = (elapsed / track.duration + track.offset) % 1;
      var point = track.path.getPointAtLength(progress * track.length);
      track.marker.setAttribute('transform', 'translate(' + point.x + ' ' + point.y + ')');
    });
  }
  function tick(time) {
    frame = null;
    if (!running || document.hidden) { previous = null; return; }
    if (previous !== null) elapsed += Math.max(0, Math.min(time - previous, 100));
    previous = time;
    paint();
    frame = window.requestAnimationFrame(tick);
  }
  function schedule() {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    previous = null;
    updateStatus();
    if (running && !document.hidden) frame = window.requestAnimationFrame(tick);
  }
  function filterRoutes() {
    var chosen = filter.value;
    tracks.forEach(function (track) {
      var shown = chosen === 'all' || chosen === track.id;
      track.path.style.display = shown ? '' : 'none';
      track.marker.style.display = shown ? '' : 'none';
    });
    document.querySelectorAll('[data-manifest]').forEach(function (card) {
      card.hidden = chosen !== 'all' && card.getAttribute('data-manifest') !== chosen;
    });
  }
  function validate(data) {
    if (!data || !Array.isArray(data.nodes) || !Array.isArray(data.routes) || data.routes.length === 0) throw new Error('Données absentes');
    var ids = new Set();
    data.nodes.forEach(function (n) {
      if (typeof n.id !== 'string' || typeof n.name !== 'string' || !Number.isFinite(n.x) || !Number.isFinite(n.y)) throw new Error('Point invalide');
    });
    data.routes.forEach(function (r) {
      if (typeof r.id !== 'string' || ids.has(r.id) || typeof r.name !== 'string' || typeof r.path !== 'string' || !/^#[0-9a-f]{6}$/i.test(r.color) || !Number.isFinite(r.duration) || r.duration <= 0 || !Number.isFinite(r.offset)) throw new Error('Axe invalide');
      ids.add(r.id);
    });
    return data;
  }

  fetch('routes.json', {cache: 'no-cache'}).then(function (response) {
    if (!response.ok) throw new Error('Chargement impossible');
    return response.json();
  }).then(validate).then(function (data) {
    var stars = document.getElementById('map-stars');
    for (var i = 0; i < 70; i++) {
      stars.appendChild(element('circle', {cx: (i * 137 + 43) % 960 + 10, cy: (i * 83 + 17) % 540 + 10, r: i % 4 === 0 ? 1.5 : .8, fill: '#94abc0', opacity: .35}));
    }
    var paths = document.getElementById('route-paths');
    var markers = document.getElementById('convoy-markers');
    data.routes.forEach(function (route) {
      var path = element('path', {d: route.path, stroke: route.color, class: 'route-path'});
      paths.appendChild(path);
      var marker = element('circle', {r: 5, fill: route.color, class: 'convoy-marker'});
      markers.appendChild(marker);
      var length = path.getTotalLength();
      if (!Number.isFinite(length) || length <= 0) throw new Error('Tracé invalide');
      tracks.push({id: route.id, path: path, length: length, marker: marker, duration: route.duration, offset: ((route.offset % 1) + 1) % 1});
      var option = document.createElement('option');
      option.value = route.id;
      option.textContent = route.name;
      filter.appendChild(option);
    });
    var nodes = document.getElementById('map-nodes');
    data.nodes.forEach(function (node) {
      var group = element('g', {transform: 'translate(' + node.x + ' ' + node.y + ')'});
      group.appendChild(element('circle', {r: 12, class: 'map-node-ring'}));
      group.appendChild(element('circle', {r: 4, class: 'map-node-core'}));
      var right = node.x > 750;
      group.appendChild(element('text', {x: right ? -20 : 20, y: -8, 'text-anchor': right ? 'end' : 'start', class: 'map-node-label'}, node.name));
      group.appendChild(element('text', {x: right ? -20 : 20, y: 13, 'text-anchor': right ? 'end' : 'start', class: 'map-node-detail'}, node.detail || ''));
      nodes.appendChild(group);
    });
    filter.disabled = false;
    toggle.disabled = false;
    filter.addEventListener('change', filterRoutes);
    toggle.addEventListener('click', function () { running = !running; schedule(); });
    document.addEventListener('visibilitychange', schedule);
    function preferenceChanged(event) {
      if (event.matches) { running = false; schedule(); }
    }
    if (reduced.addEventListener) reduced.addEventListener('change', preferenceChanged);
    else if (reduced.addListener) reduced.addListener(preferenceChanged);
    paint();
    schedule();
  }).catch(function () {
    running = false;
    if (frame !== null) window.cancelAnimationFrame(frame);
    document.getElementById('route-paths').replaceChildren();
    document.getElementById('convoy-markers').replaceChildren();
    status.textContent = 'Projection indisponible';
    error.textContent = 'La carte ne peut pas être chargée. Les manifestes de desserte ci-dessous restent consultables.';
    error.hidden = false;
    filter.disabled = true;
    toggle.disabled = true;
  });
})();
