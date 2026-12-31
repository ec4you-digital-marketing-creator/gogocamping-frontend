/* Campers' notes ("Write your own note"): saved in the backend and shown on the Blogs page.
   This browser only remembers which notes are its own (id + secret key), so they can be edited.
   While the backend is not reachable, a note waits in this browser and is sent on the next visit. */
(function () {
  var WAITING = 'gogo_pocket_notes'; // whole notes, not sent yet
  var OWN = 'gogo_my_notes';         // [{ id, key }]
  var API = '/api/camper-notes/';

  // Hand-drawn stickers, in the same pen as the drawings in the pocket notebook (64 x 56)
  var STICKERS = {
    tent: ['Tent', '<path d="M5 47 C13 34 22 20 31 7 C40 20 50 33 59 46"/><path d="M3 48 C20 46 44 49 61 47"/><path d="M31 8 C30 22 27 36 22 47"/><path d="M31 20 C34 30 37 39 41 47"/><path d="M31 7 L35 2"/>'],
    campfire: ['Campfire', '<path d="M32 40 C20 38 19 27 26 20 C27 25 30 25 30 21 C30 14 33 9 38 5 C36 13 45 18 45 28 C45 35 40 40 32 40 Z"/><path d="M32 39 C27 36 29 30 33 27 C34 31 38 32 36 38"/><path d="M14 50 C26 47 38 44 50 40"/><path d="M14 41 C27 44 39 47 51 50"/>'],
    telescope: ['Telescope', '<path d="M7 21 L47 5 L52 17 L12 32 Z"/><path d="M47 5 L55 4 L59 14 L52 17"/><path d="M12 32 L7 21 L3 23 L7 33 Z"/><path d="M32 25 L31 35"/><path d="M31 35 L19 53 M31 35 L32 54 M31 35 L45 52"/>'],
    stars: ['Moon and stars', '<path d="M37 7 C23 8 14 18 15 30 C16 43 28 51 41 47 C31 43 25 35 26 25 C26 17 31 10 37 7 Z"/><path d="M48 12 L48 22 M43 17 L53 17"/><path d="M53 31 L53 37 M50 34 L56 34"/><path d="M41 27 L41 31 M39 29 L43 29"/>'],
    hills: ['Hills', '<path d="M2 47 C9 36 16 24 24 13 L32 26 L37 21 C46 30 54 39 62 47"/><path d="M18 22 L23 26 L27 21"/><path d="M2 49 C20 46 42 50 62 48"/><path d="M44 14 C44 9 51 8 53 12 C55 16 49 20 46 17"/>'],
    birds: ['Birds', '<path d="M3 27 C7 15 14 15 18 25 C21 14 28 11 34 18"/><path d="M30 46 C33 36 40 35 44 42 C47 33 54 31 60 36"/><path d="M40 13 C42 7 46 7 48 12 C50 6 54 5 58 9"/>'],
    chai: ['Chai', '<path d="M13 22 C14 33 15 42 18 50 C26 52 35 52 42 50 C45 42 46 32 46 22"/><path d="M13 22 C22 25 37 25 46 22 C38 19 21 19 13 22 Z"/><path d="M46 27 C56 25 57 39 44 40"/><path d="M23 14 C20 10 26 8 23 3"/><path d="M34 14 C31 10 37 8 34 3"/>'],
    tree: ['Tree', '<path d="M29 53 C30 45 30 38 30 30 M35 53 C34 46 34 40 34 32"/><path d="M24 34 C12 36 8 25 16 20 C13 10 24 5 31 9 C39 2 51 8 48 18 C58 23 53 36 41 34"/><path d="M20 54 C28 52 38 55 46 53"/><path d="M31 38 L24 31 M34 36 L41 28"/>'],
    leaf: ['Leaf', '<path d="M12 48 C8 26 24 8 54 7 C56 34 38 50 16 42"/><path d="M8 53 C18 38 31 26 44 17"/><path d="M23 34 L22 23 M31 27 L31 16 M26 32 L38 33 M34 24 L46 25"/>'],
    butterfly: ['Butterfly', '<path d="M32 17 C31 27 31 36 32 45"/><path d="M31 23 C24 7 8 5 6 15 C5 25 17 30 31 28"/><path d="M33 23 C40 7 56 5 58 15 C59 25 47 30 33 28"/><path d="M31 30 C20 30 12 37 16 45 C21 51 29 43 31 34"/><path d="M33 30 C44 30 52 37 48 45 C43 51 35 43 33 34"/><path d="M32 17 C30 11 27 8 24 6 M32 17 C34 11 37 8 40 6"/>'],
    sun: ['Sunrise', '<path d="M3 42 C20 40 44 43 61 41"/><path d="M17 41 C17 21 47 21 47 41"/><path d="M32 17 L32 7 M18 23 L11 15 M46 23 L53 15 M11 33 L3 30 M53 33 L61 30"/><path d="M14 49 C26 47 38 50 50 48"/>'],
  };

  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var WIDTHS = [0, 64, 54, 46]; // more stickers are drawn smaller, so that they stay on one line
  var PLACE_HEIGHT = 130;       // px: how far down a sticker can be placed

  // place: [x, y] in percent; x counts within the note's width, so a sticker never sticks out on a narrower screen
  function placeStyle(place, width) {
    return 'position:absolute;left:calc((100% - ' + width + 'px) * ' + Number(place[0]) / 100 + ');top:' + Number(place[1]) / 100 * PLACE_HEIGHT + 'px';
  }

  var PLACED = 'absolute inset-x-0 top-0 pointer-events-none'; // the box around stickers that have a place

  function drawing(name, width) {
    if (!Object.prototype.hasOwnProperty.call(STICKERS, name)) return '';
    return '<svg width="' + width + '" height="' + Math.round(width * 56 / 64) + '" viewBox="0 0 64 56" class="shrink-0" fill="none" stroke="#1f2d22" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + STICKERS[name][1] + '</svg>';
  }

  function read(name) { try { return JSON.parse(localStorage.getItem(name) || '[]'); } catch (e) { return []; } }
  function write(name, list) { localStorage.setItem(name, JSON.stringify(list)); }

  // Resolves to the answer; rejects with an Error that has .status (503 = backend not reachable)
  function call(path, note) {
    return fetch(API + path, note ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(note) } : { cache: 'no-store' })
      .catch(function () { return { status: 503, json: function () { return Promise.resolve({}); } }; })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (res.ok) return data;
          var error = new Error(data.error || 'Could not save the note. Please try again.');
          error.status = res.status;
          throw error;
        });
      });
  }

  function create(note) {
    return call('', note).then(function (data) {
      write(OWN, read(OWN).concat({ id: data.note.id, key: data.key }));
      return data.note;
    });
  }

  function dropWaiting(id) { write(WAITING, read(WAITING).filter(function (n) { return n.id !== id; })); }

  // Sends the notes that wait in this browser, one after the other
  function sendWaiting() {
    return read(WAITING).reduce(function (before, note) {
      return before.then(function () {
        return create(note).then(function () { dropWaiting(note.id); }, function (error) {
          if (error.status !== 400) throw error; // not reachable or too busy: try again on the next visit
        });
      });
    }, Promise.resolve()).catch(function () { /* they keep waiting */ });
  }

  window.CamperNotes = {
    /** [{ name, label, svg }] for the sticker choice on the write page. */
    stickers: Object.keys(STICKERS).map(function (name) { return { name: name, label: STICKERS[name][0], svg: drawing(name, 64) }; }),

    /** A note as HTML, in the style of the pocket notebook. Always the same four parts, so that notes beside each other line up. */
    html: function (n) {
      var day = new Date(n.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      var stickers = n.stickers || [];
      var width = WIDTHS[stickers.length];
      var places = n.stickerPlaces && n.stickerPlaces.length === stickers.length ? n.stickerPlaces : [];
      var drawn = stickers.map(function (name, i) {
        return '<span data-sticker="' + esc(name) + '" class="block"' + (places[i] ? ' style="' + placeStyle(places[i], width) + '"' : '') + '>' + drawing(name, width) + '</span>';
      }).join('');
      return '<div class="relative flex flex-wrap items-start justify-between gap-x-4 min-h-[56px]"><div class="min-w-0 grow basis-[100px]">' +
          '<p class="fn-label text-[#2f3d2d] mt-4 break-words">' + day + ' / ' + esc(n.place || 'At camp') + '</p>' +
          (n.stickerText ? '<p class="fn-hand text-[24px] leading-[26px] text-[#1f2d22] mt-2 break-words">' + esc(n.stickerText) + '</p>' : '') +
        '</div><div class="' + (places.length ? PLACED : 'flex gap-2') + '">' + drawn + '</div></div>' +
        '<p class="fn-hand text-[28px] leading-[32px] text-[#1f2d22] mt-4 min-w-0 break-words">' + esc(n.headline) + '</p>' +
        '<div class="min-w-0">' + (n.story ? '<p class="text-[14.5px] leading-[22px] text-[#26332a] mt-4 whitespace-pre-line break-words">' + esc(n.story) + '</p>' : '') + '</div>' +
        '<div class="flex items-end gap-4 mt-4"><p class="fn-hand text-[22px] text-[#1f2d22] min-w-0 break-words">— ' + esc(n.name || 'a camper') + '</p>' +
          (n.edit ? '<a href="/blogs/write/?edit=' + encodeURIComponent(n.edit) + '" class="fn-link shrink-0 py-1" aria-label="Edit this note"><i data-lucide="pencil" class="w-3.5 h-3.5"></i> Edit</a>' : '') + '</div>';
    },

    /** Lets the stickers in `box` (which shows html()) be dragged, or moved with the arrow keys. onMove gets { name: [x, y] } for all of them. */
    makeMovable: function (box, onMove) {
      function all() { return Array.from(box.querySelectorAll('[data-sticker]')); }
      function limit(value, most) { return Math.round(Math.min(most === undefined ? 100 : most, Math.max(0, value))); }
      // The lowest place where the sticker is still inside the note
      function lowest(el) {
        return Math.min(100, Math.floor((box.getBoundingClientRect().bottom - box.firstElementChild.getBoundingClientRect().top - el.offsetHeight + 12) / PLACE_HEIGHT * 100));
      }
      // Where every sticker is now, also while they are still lined up
      function read() {
        var area = box.firstElementChild.getBoundingClientRect();
        var places = {};
        all().forEach(function (el) {
          var r = el.getBoundingClientRect();
          places[el.dataset.sticker] = [limit((r.left - area.left) / (area.width - r.width) * 100), limit((r.top - area.top) / PLACE_HEIGHT * 100)];
        });
        return places;
      }
      function find(name) { return all().filter(function (el) { return el.dataset.sticker === name; })[0]; }

      box.addEventListener('pointerdown', function (e) {
        var el = e.target.closest('[data-sticker]');
        if (!el || e.button) return;
        e.preventDefault();
        var name = el.dataset.sticker, places = read(), start = places[name], bottom = lowest(el), moved = false;
        var area = box.firstElementChild.getBoundingClientRect(), width = el.getBoundingClientRect().width;
        function move(ev) {
          places[name] = [limit(start[0] + (ev.clientX - e.clientX) / (area.width - width) * 100), limit(start[1] + (ev.clientY - e.clientY) / PLACE_HEIGHT * 100, bottom)];
          // Only the styles change while dragging: a finger loses an element that is drawn again
          moved = true;
          el.parentNode.className = PLACED;
          all().forEach(function (s) { s.style.cssText = placeStyle(places[s.dataset.sticker], width); });
        }
        function end() {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', end);
          window.removeEventListener('pointercancel', end);
          if (moved) onMove(places);
          if (find(name)) find(name).focus({ preventScroll: true });
        }
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', end);
        window.addEventListener('pointercancel', end);
      });

      box.addEventListener('keydown', function (e) {
        var step = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key];
        var el = e.target.closest('[data-sticker]');
        if (!step || !el) return;
        e.preventDefault();
        var name = el.dataset.sticker, places = read();
        places[name] = [limit(places[name][0] + step[0]), limit(places[name][1] + step[1], lowest(el))];
        onMove(places);
        find(name).focus();
      });
    },

    /** All notes, newest first. Own notes have edit: the value for /blogs/write/?edit= */
    list: function () {
      // One tab at a time, so that no note is sent twice
      var sent = navigator.locks ? navigator.locks.request('gogo-notes', sendWaiting) : sendWaiting();
      return sent.then(function () { return call(''); }).then(function (data) { return data.notes; }, function () { return []; }).then(function (notes) {
        var own = read(OWN);
        notes.forEach(function (n) { if (own.some(function (o) { return o.id === n.id; })) n.edit = n.id; });
        var waiting = read(WAITING).reverse().map(function (n) { n.edit = n.id; return n; });
        return waiting.concat(notes);
      });
    },

    /** One of this browser's own notes, by its ?edit= value; null when there is none. */
    get: function (id) {
      var waiting = read(WAITING).filter(function (n) { return n.id === id; })[0];
      if (waiting) return Promise.resolve(waiting);
      var own = read(OWN).filter(function (o) { return String(o.id) === id; })[0];
      if (!own) return Promise.resolve(null);
      return call(own.key + '/').then(function (data) { data.note.key = own.key; return data.note; });
    },

    /** Saves a new note, or the changes to `editing` (from get). */
    save: function (note, editing) {
      if (editing && editing.key) return call(editing.key + '/', note);
      if (editing) note.createdAt = editing.createdAt;
      return create(note).then(function () { if (editing) dropWaiting(editing.id); }, function (error) {
        if (error.status !== 503) throw error;
        note.id = editing ? editing.id : 'n' + Date.now();
        note.createdAt = note.createdAt || new Date().toISOString();
        var list = read(WAITING);
        var at = list.findIndex(function (n) { return n.id === note.id; });
        if (at >= 0) list[at] = note; else list.push(note);
        try { write(WAITING, list); } catch (full) { throw new Error('Could not save the note in this browser.'); }
      });
    },
  };
})();
