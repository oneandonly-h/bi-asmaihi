(function () {
  "use strict";

  var SAVED_KEY = "biAsmaihi.saved";

  var stage = document.getElementById("stage");
  var tabbar = document.getElementById("tabbar");

  if (!stage || !tabbar) {
    console.error("Required page elements are missing.");
    return;
  }

  if (typeof NAMES === "undefined" || typeof SOURCES === "undefined") {
    console.error("names.js could not be loaded correctly.");
    return;
  }

  var state = {
    view: "discover",
    revealed: false,
    currentId: null,
    query: ""
  };

  // --------------------------------------------------
  // Helpers
  // --------------------------------------------------

  function byId(id) {
    for (var i = 0; i < NAMES.length; i++) {
      if (NAMES[i].id === id) {
        return NAMES[i];
      }
    }

    return null;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value);
  }

  function safeSourceUrl(value) {
    try {
      var url = new URL(value);

      if (url.protocol !== "https:") {
        return "#";
      }

      return url.href;
    } catch (e) {
      return "#";
    }
  }

  // --------------------------------------------------
  // Storage
  // --------------------------------------------------

  function getSaved() {
    try {
      var raw = localStorage.getItem(SAVED_KEY);

      if (!raw) {
        return [];
      }

      var parsed = JSON.parse(raw);

      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed
        .map(function (id) {
          return Number(id);
        })
        .filter(function (id, index, array) {
          return (
            Number.isInteger(id) &&
            byId(id) !== null &&
            array.indexOf(id) === index
          );
        });
    } catch (e) {
      return [];
    }
  }

  function setSaved(ids) {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
    } catch (e) {
      // Local storage may be unavailable.
    }
  }

  function isSaved(id) {
    return getSaved().indexOf(id) !== -1;
  }

  function toggleSaved(id) {
    if (!byId(id)) {
      return;
    }

    var saved = getSaved();
    var index = saved.indexOf(id);

    if (index === -1) {
      saved.push(id);
    } else {
      saved.splice(index, 1);
    }

    setSaved(saved);
  }

  // --------------------------------------------------
  // Random name
  // --------------------------------------------------

  function randomName(excludeId) {
    if (!NAMES.length) {
      return null;
    }

    var pool = NAMES;

    if (excludeId != null && NAMES.length > 1) {
      pool = NAMES.filter(function (item) {
        return item.id !== excludeId;
      });
    }

    return pool[Math.floor(Math.random() * pool.length)];
  }

  // --------------------------------------------------
  // Sources
  // --------------------------------------------------

  function sourceLine(nameObj) {
    if (!nameObj || !Array.isArray(nameObj.sources)) {
      return "";
    }

    return nameObj.sources
      .map(function (key) {
        var source = SOURCES[key];

        if (!source) {
          return "";
        }

        return (
          '<a href="' +
          escapeAttribute(safeSourceUrl(source.url)) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(source.label) +
          "</a>"
        );
      })
      .filter(Boolean)
      .join(" · ");
  }

  function shareText(nameObj) {
    if (!nameObj) {
      return "";
    }

    var lines = [
      nameObj.name,
      nameObj.meaning
    ];

    if (nameObj.evidence) {
      lines.push("الدليل: " + nameObj.evidence);
    }

    if (Array.isArray(nameObj.sources)) {
      var sourceUrls = nameObj.sources
        .map(function (key) {
          return SOURCES[key] ? safeSourceUrl(SOURCES[key].url) : "";
        })
        .filter(function (url) {
          return url && url !== "#";
        });

      if (sourceUrls.length) {
        lines.push("المصدر: " + sourceUrls.join(" ، "));
      }
    }

    lines.push("— بأسمائه");

    return lines.join("\n");
  }

  // --------------------------------------------------
  // Toast
  // --------------------------------------------------

  function showToast(message) {
    var toast = document.getElementById("toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = message;

    requestAnimationFrame(function () {
      toast.classList.add("show");
    });

    clearTimeout(showToast._timer);

    showToast._timer = setTimeout(function () {
      toast.classList.remove("show");
    }, 1800);
  }

  // --------------------------------------------------
  // Decorative star
  // --------------------------------------------------

  var starSvg =
    '<svg class="star" viewBox="0 0 40 40" fill="none" ' +
    'xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M20 2 L23 17 L38 20 L23 23 L20 38 L17 23 L2 20 L17 17 Z" ' +
    'stroke="#C6A15B" stroke-width="1.2" stroke-linejoin="round"/>' +
    "</svg>";

  // --------------------------------------------------
  // Name card
  // --------------------------------------------------

  function nameCardHTML(nameObj) {
    if (!nameObj) {
      return "";
    }

    var saved = isSaved(nameObj.id);

    var evidenceBlock = "";

    if (nameObj.evidence) {
      evidenceBlock =
        '<div class="name-evidence">' +
        "<b>الدليل</b> — " +
        escapeHtml(nameObj.evidence) +
        "</div>";
    }

    return (
      '<div class="name-card">' +

      starSvg +

      '<div class="name-display">' +
      escapeHtml(nameObj.name) +
      "</div>" +

      '<p class="name-meaning">' +
      escapeHtml(nameObj.meaning) +
      "</p>" +

      evidenceBlock +

      '<div class="name-source">المصدر: ' +
      sourceLine(nameObj) +
      "</div>" +

      '<div class="actions">' +

      '<button type="button" class="btn btn-save' +
      (saved ? " is-saved" : "") +
      '" data-action="save" data-id="' +
      escapeAttribute(nameObj.id) +
      '" aria-pressed="' +
      (saved ? "true" : "false") +
      '">' +

      '<span class="heart" aria-hidden="true">' +
      (saved ? "♥" : "♡") +
      "</span> " +
      (saved ? "محفوظ" : "حفظ") +

      "</button>" +

      '<button type="button" class="btn" data-action="share" data-id="' +
      escapeAttribute(nameObj.id) +
      '">نسخ</button>' +

      "</div>" +
      "</div>"
    );
  }

  // --------------------------------------------------
  // Discover
  // --------------------------------------------------

  function renderDiscover() {
    if (!state.revealed) {
      stage.innerHTML =
        '<div class="prompt-screen">' +
        starSvg +
        '<p class="prompt-question">ما الاسم الذي ستتعرّف عليه اليوم؟</p>' +
        '<button type="button" class="btn btn-primary" id="discoverBtn">' +
        "اكتشف ✨" +
        "</button>" +
        "</div>";

      var discoverBtn = document.getElementById("discoverBtn");

      if (discoverBtn) {
        discoverBtn.addEventListener("click", function () {
          var nameObj = randomName();

          if (!nameObj) {
            showToast("تعذّر تحميل الأسماء");
            return;
          }

          state.currentId = nameObj.id;
          state.revealed = true;

          renderDiscover();
        });
      }

      return;
    }

    var nameObj = byId(state.currentId);

    if (!nameObj) {
      state.revealed = false;
      renderDiscover();
      return;
    }

    stage.innerHTML =
      nameCardHTML(nameObj) +
      '<div class="discover-again">' +
      '<button type="button" class="link-btn" id="againBtn">' +
      "↺ اكتشف اسماً آخر" +
      "</button>" +
      "</div>" +
      aboutNoteHTML();

    var againBtn = document.getElementById("againBtn");

    if (againBtn) {
      againBtn.addEventListener("click", function () {
        var nextName = randomName(state.currentId);

        if (!nextName) {
          return;
        }

        state.currentId = nextName.id;

        renderDiscover();
      });
    }

    bindCardActions(stage);
  }

  // --------------------------------------------------
  // Explore
  // --------------------------------------------------

  function renderExplore() {
    var query = state.query || "";

    stage.innerHTML =
      '<div class="search-wrap">' +
      '<input type="search" class="search-input" id="searchInput" ' +
      'placeholder="ابحث بالاسم أو المعنى…" ' +
      'aria-label="البحث بالاسم أو المعنى" ' +
      'autocomplete="off" value="' +
      escapeAttribute(query) +
      '" />' +
      "</div>" +
      '<div id="gridHolder"></div>';

    renderGrid(query);

    var input = document.getElementById("searchInput");

    if (input) {
      input.addEventListener("input", function (event) {
        state.query = event.target.value;
        renderGrid(state.query);
      });

      try {
        input.focus({
          preventScroll: true
        });
      } catch (e) {
        input.focus();
      }
    }
  }

  function renderGrid(query) {
    var q = String(query || "").trim()
