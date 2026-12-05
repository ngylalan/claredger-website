(function () {
  var KEY = "claredger-lang";
  try {
    var switches = document.querySelectorAll("[data-lang-set]");
    for (var i = 0; i < switches.length; i++) {
      switches[i].addEventListener("click", function () {
        try {
          localStorage.setItem(KEY, this.getAttribute("data-lang-set"));
        } catch (e) {}
      });
    }
  } catch (e) {}

  var toggle = document.querySelector("[data-nav-toggle]");
  var header = document.querySelector(".site-header");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
})();
