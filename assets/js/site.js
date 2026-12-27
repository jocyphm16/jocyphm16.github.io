(function () {
  var config = window.PTQ_CONFIG || {};

  function lookup(path) {
    return path.split(".").reduce(function (obj, key) {
      return obj == null ? null : obj[key];
    }, config);
  }

  function present(value) {
    return Array.isArray(value) ? value.length > 0 : value != null && value !== "";
  }

  // <a data-link="links.github"> gets its href from config, or is removed.
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var value = lookup(el.getAttribute("data-link"));
    if (!present(value)) { el.remove(); return; }
    var prefix = el.getAttribute("data-link-prefix") || "";
    el.setAttribute("href", prefix + value);
    el.hidden = false;
  });

  // <span data-text="proctoring.year"> is filled from config.
  document.querySelectorAll("[data-text]").forEach(function (el) {
    var value = lookup(el.getAttribute("data-text"));
    if (present(value)) el.textContent = value;
  });

  // Blocks that only make sense when at least one of their keys is set.
  document.querySelectorAll("[data-show-if]").forEach(function (el) {
    var keys = el.getAttribute("data-show-if").split(/\s+/);
    var any = keys.some(function (k) { return present(lookup(k)); });
    if (any) el.hidden = false; else el.remove();
  });

  // Optional contribution list on the project page.
  var list = document.querySelector("[data-contributions]");
  var items = lookup("proctoring.contributions");
  if (list && present(items)) {
    list.innerHTML = "";
    items.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      list.appendChild(li);
    });
    list.hidden = false;
    var fallback = document.querySelector("[data-contributions-fallback]");
    if (fallback) fallback.remove();
  }

  // Highlight the section being read in a project page's table of contents.
  var tocLinks = document.querySelectorAll(".toc a");
  if ("IntersectionObserver" in window && tocLinks.length) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.remove("is-active"); });
        if (byId[e.target.id]) byId[e.target.id].classList.add("is-active");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll(".article section[id]").forEach(function (s) { io.observe(s); });
  }

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  document.documentElement.classList.add("is-ready");
})();
