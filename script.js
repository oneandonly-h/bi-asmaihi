(function () {
  "use strict";

  var SAVED_KEY = "biAsmaihi.saved";
  var stage = document.getElementById("stage");
  var tabbar = document.getElementById("tabbar");

  var state = {
    view: "discover",
    revealed: false,
    currentId: null
  };

  // ---------- storage ----------

  function getSaved() {
    try {
      var raw = localStorage.getItem(SAVED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function setSaved(ids) {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
    } catch (e) {
      /* المتصفح قد يمنع التخزين المحلي؛ نتجاهل بصمت */
    }
  }

  function isSaved(id) {
    return getSaved().indexOf(id) !== -1;
  }

  function toggleSaved(id) {
    var saved = getSaved();
    var idx = saved.indexOf(id);

    if (idx === -1) {
      saved.push(id);
    } else {
      saved.splice(idx, 1);
    }

    setSaved(saved);
  }

  // ---------- helpers ----------

  function byId(id) {
    for (var i = 0; i < NAMES.length; i++) {
      if (NAMES[i].id === id) return NAMES[i];
    }

    return null;
  }

  function randomName(excludeId) {
    var pool = NAMES;

    if (excludeId != null && NAMES.length > 1) {
      pool = NAMES.filter(function (n) {
        return n.id !== excludeId;
      });
    }

    return pool[Math.floor(Math.random() * pool.length)];
  }

  function sourceLine(nameObj) {
    var links = nameObj.sources.map(function (key) {
      var s = SOURCES[key];

      return '<a href="' +
        s.url +
        '" target="_blank" rel="noopener">' +
        s.label +
        "</a>";
    });

    return links.join(" · ");
  }

  function shareText(nameObj) {
    var lines = [
      nameObj.name,
      nameObj.meaning
    ];

    if (nameObj.evidence) {
      lines.push("الدليل: " + nameObj.evidence);
    }

    lines.push(
      "المصدر: " +
      nameObj.sources.map(function (k) {
        return SOURCES[k].url;
      }).join(" ، ")
    );

    lines.push("— بأسمائه");

    return lines.join("\n");
  }

  function showToast(msg) {
    var t = document.getElementById("toast");

    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      document.body.appendChild(t);
    }

    t.textContent = msg;

    requestAnimationFrame(function () {
      t.classList.add("show");
    });

    clearTimeout(showToast._timer);

    showToast._timer = setTimeout(function () {
      t.classList.remove("show");
    }, 1800);
  }

  var starSvg =
    '<svg class="star" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M20 2 L23 17 L38 20 L23 23 L20 38 L17 23 L2 20 L17 17 Z" stroke="#C6A15B" stroke-width="1.2" stroke-linejoin="round"/>' +
    "</svg>";

  // ---------- name detail markup (shared by discover / overlay) ----------

  function nameCardHTML(nameObj, opts) {
    opts = opts || {};

    var saved = isSaved(nameObj.id);

    var evidenceBlock = nameObj.evidence
      ? '<div class="name-evidence"><b>الدليل</b> — ' +
        nameObj.evidence +
        "</div>"
      : "";

    return (
      '<div class="name-card">' +
      starSvg +

      '<div class="name-display">' +
      nameObj.name +
      "</div>" +

      '<p class="name-meaning">' +
      nameObj.meaning +
      "</p>" +

      evidenceBlock +

      '<div class="name-source">المصدر: ' +
      sourceLine(nameObj) +
      "</div>" +

      '<div class="actions">' +

      '<button class="btn btn-save' +
      (saved ? " is-saved" : "") +
      '" data-action="save" data-id="' +
      nameObj.id +
      '">' +

      '<span class="heart">' +
      (saved ? "♥" : "♡") +
      "</span> " +
      (saved ? "محفوظ" : "حفظ") +

      "</button>" +

      '<button class="btn" data-action="share" data-id="' +
      nameObj.id +
      '">نسخ</button>' +

      "</div>" +
      "</div>"
    );
  }

  // ---------- views ----------

  function renderDiscover() {
    if (!state.revealed) {
      stage.innerHTML =
        '<div class="prompt-screen">' +
        starSvg +
        '<p class="prompt-question">ما الاسم الذي ستتعرّف عليه اليوم؟</p>' +
        '<button class="btn btn-primary" id="discoverBtn">اكتشف ✨</button>' +
        "</div>";

      document
        .getElementById("discoverBtn")
        .addEventListener("click", function () {
          var n = randomName();

          state.currentId = n.id;
          state.revealed = true;

          renderDiscover();
        });

      return;
    }

    var nameObj = byId(state.currentId);

    stage.innerHTML =
      nameCardHTML(nameObj) +
      '<div class="discover-again">' +
      '<button class="link-btn" id="againBtn">↺ اكتشف اسماً آخر</button>' +
      "</div>" +
      aboutNoteHTML();

    document
      .getElementById("againBtn")
      .addEventListener("click", function () {
        var n = randomName(state.currentId);

        state.currentId = n.id;

        renderDiscover();
      });

    bindCardActions(stage);
  }

  function renderExplore() {
    var query = state.query || "";

    stage.innerHTML =
      '<div class="search-wrap">' +
      '<input type="text" class="search-input" id="searchInput" placeholder="ابحث بالاسم أو المعنى…" value="' +
      escapeHtml(query) +
      '" />' +
      "</div>" +

      '<div id="gridHolder"></div>';

    renderGrid(query);

    var input = document.getElementById("searchInput");

    input.addEventListener("input", function (e) {
      state.query = e.target.value;

      renderGrid(state.query);
    });

    input.focus({
      preventScroll: true
    });
  }

  function renderGrid(query) {
    var q = (query || "").trim();

    var qPlain = q.replace(
      /[\u064B-\u0652\u0670]/g,
      ""
    );

    var list = NAMES.filter(function (n) {
      if (!qPlain) return true;

      return (
        n.plain.indexOf(qPlain) !== -1 ||
        n.meaning.indexOf(q) !== -1
      );
    });

    var holder =
      document.getElementById("gridHolder");

    if (!holder) return;

    if (list.length === 0) {
      holder.innerHTML =
        '<div class="empty-state">' +
        "لا توجد أسماء مطابقة لبحثك.<br>" +
        "جرّب كلمة أخرى من الاسم أو المعنى." +
        "</div>";

      return;
    }

    holder.innerHTML =
      '<div class="name-grid">' +

      list
        .map(function (n) {
          var heart = isSaved(n.id)
            ? '<span class="chip-heart">♥ محفوظ</span>'
            : "";

          return (
            '<div class="name-chip" data-id="' +
            n.id +
            '">' +
            n.name +
            heart +
            "</div>"
          );
        })
        .join("") +

      "</div>";

    holder
      .querySelectorAll(".name-chip")
      .forEach(function (chip) {
        chip.addEventListener("click", function () {
          openOverlay(
            parseInt(
              chip.getAttribute("data-id"),
              10
            )
          );
        });
      });
  }

  function renderSaved() {
    var ids = getSaved();

    if (ids.length === 0) {
      stage.innerHTML =
        '<div class="empty-state">' +
        'لم تحفظ أي اسم بعد.<br>' +
        'افتح "استكشف" واضغط ♡ عند الاسم الذي يلامسك لتجده هنا لاحقًا.' +
        "</div>";

      return;
    }

    var items = ids
      .map(byId)
      .filter(Boolean)
      .map(function (n) {
        return (
          '<div class="saved-item" data-id="' +
          n.id +
          '">' +

          "<div>" +

          '<div class="saved-item-name">' +
          n.name +
          "</div>" +

          '<div class="saved-item-meaning">' +
          n.meaning +
          "</div>" +

          "</div>" +

          '<button class="unsave-btn" data-action="unsave" data-id="' +
          n.id +
          '" aria-label="إزالة من المحفوظة">♥</button>' +

          "</div>"
        );
      })
      .join("");

    stage.innerHTML =
      '<p class="section-title">الأسماء المحفوظة</p>' +
      '<div class="saved-list">' +
      items +
      "</div>";

    stage
      .querySelectorAll(".saved-item")
      .forEach(function (item) {
        item.addEventListener("click", function (e) {
          if (
            e.target.closest(
              "[data-action='unsave']"
            )
          ) {
            return;
          }

          openOverlay(
            parseInt(
              item.getAttribute("data-id"),
              10
            )
          );
        });
      });

    stage
      .querySelectorAll(
        "[data-action='unsave']"
      )
      .forEach(function (btn) {
        btn.addEventListener(
          "click",
          function (e) {
            e.stopPropagation();

            toggleSaved(
              parseInt(
                btn.getAttribute("data-id"),
                10
              )
            );

            renderSaved();
          }
        );
      });
  }

  function aboutNoteHTML() {
    return (
      '<div class="about-note">الأسماء ومعانيها الموجزة من ' +

      '<a href="' +
      SOURCES.uqc.url +
      '" target="_blank" rel="noopener">' +
      SOURCES.uqc.label +
      "</a>" +

      "، وبعض الأدلة من " +

      '<a href="' +
      SOURCES.iw.url +
      '" target="_blank" rel="noopener">' +
      SOURCES.iw.label +
      "</a>" +

      ". سرد الأسماء التسعة والتسعين مشهور برواية الترمذي، وقد ناقش أهل العلم ثبوت هذا السرد بعينه." +

      "</div>"
    );
  }

  // ---------- overlay (used from explore & saved) ----------

  function openOverlay(id) {
    var nameObj = byId(id);

    if (!nameObj) return;

    var overlay =
      document.createElement("div");

    overlay.className = "overlay";

    overlay.innerHTML =
      '<div class="overlay-sheet">' +
      '<button class="overlay-close" aria-label="إغلاق"></button>' +
      nameCardHTML(nameObj) +
      "</div>";

    overlay.addEventListener(
      "click",
      function (e) {
        if (e.target === overlay) {
          document.body.removeChild(
            overlay
          );
        }
      }
    );

    overlay
      .querySelector(".overlay-close")
      .addEventListener(
        "click",
        function () {
          document.body.removeChild(
            overlay
          );
        }
      );

    bindCardActions(
      overlay,
      function () {
        // بعد الحفظ/الإلغاء من داخل النافذة،
        // أعد رسم الشبكة/القائمة خلفها

        if (state.view === "explore") {
          renderGrid(state.query);
        }

        if (state.view === "saved") {
          renderSaved();
        }
      }
    );

    document.body.appendChild(overlay);
  }

  // ---------- shared action binding (save / copy) ----------

  function bindCardActions(
    root,
    afterChange
  ) {
    var saveBtn =
      root.querySelector(
        "[data-action='save']"
      );

    if (saveBtn) {
      saveBtn.addEventListener(
        "click",
        function () {
          var id = parseInt(
            saveBtn.getAttribute(
              "data-id"
            ),
            10
          );

          toggleSaved(id);

          var nowSaved =
            isSaved(id);

          saveBtn.classList.toggle(
            "is-saved",
            nowSaved
          );

          saveBtn.innerHTML =
            '<span class="heart">' +
            (nowSaved ? "♥" : "♡") +
            "</span> " +
            (nowSaved
              ? "محفوظ"
              : "حفظ");

          showToast(
            nowSaved
              ? "أُضيف إلى المحفوظة"
              : "أُزيل من المحفوظة"
          );

          if (afterChange) {
            afterChange();
          }
        }
      );
    }

    var shareBtn =
      root.querySelector(
        "[data-action='share']"
      );

    if (shareBtn) {
      shareBtn.addEventListener(
        "click",
        function () {
          var id = parseInt(
            shareBtn.getAttribute(
              "data-id"
            ),
            10
          );

          var nameObj =
            byId(id);

          var text =
            shareText(nameObj);

          if (
            navigator.clipboard &&
            navigator.clipboard.writeText
          ) {
            navigator.clipboard
              .writeText(text)
              .then(function () {
                showToast(
                  "تم النسخ"
                );
              })
              .catch(function () {
                fallbackCopy(
                  text
                );
              });
          } else {
            fallbackCopy(text);
          }
        }
      );
    }
  }

  function fallbackCopy(text) {
    var ta =
      document.createElement(
        "textarea"
      );

    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";

    document.body.appendChild(
      ta
    );

    ta.select();

    try {
      document.execCommand(
        "copy"
      );

      showToast("تم النسخ");
    } catch (e) {
      showToast(
        "تعذّر النسخ"
      );
    }

    document.body.removeChild(
      ta
    );
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "'");
  }

  // ---------- routing ----------

  function render() {
    tabbar
      .querySelectorAll(".tab")
      .forEach(function (btn) {
        btn.classList.toggle(
          "active",
          btn.getAttribute(
            "data-view"
          ) === state.view
        );
      });

    if (
      state.view === "discover"
    ) {
      renderDiscover();
    } else if (
      state.view === "explore"
    ) {
      renderExplore();
    } else if (
      state.view === "saved"
    ) {
      renderSaved();
    }
  }

  tabbar
    .querySelectorAll(".tab")
    .forEach(function (btn) {
      btn.addEventListener(
        "click",
        function () {
          state.view =
            btn.getAttribute(
              "data-view"
            );

          render();
        }
      );
    });

  render();
})();
