// ===== Physical Therapy Exercise Sheets — landing interactions =====

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Smooth scroll for in-page anchor buttons ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length > 1) {
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---- Carousel dots (bonuses / testimonials) ----
     Purely visual indicator: clicking a dot or arrow updates the active state. */
  document.querySelectorAll('.dots').forEach(function (group) {
    var dots = Array.prototype.slice.call(group.querySelectorAll('i'));

    function setActive(index) {
      index = (index + dots.length) % dots.length;
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === index);
      });
    }

    dots.forEach(function (dot, i) {
      dot.style.cursor = 'pointer';
      dot.addEventListener('click', function () { setActive(i); });
    });

    // Wire the arrows that sit just before this dots group, if present
    var arrows = group.previousElementSibling;
    if (arrows && arrows.classList.contains('arrows')) {
      var btns = arrows.querySelectorAll('b');
      if (btns.length === 2) {
        var current = function () {
          return dots.findIndex(function (d) { return d.classList.contains('active'); });
        };
        btns[0].addEventListener('click', function () { setActive(current() - 1); });
        btns[1].addEventListener('click', function () { setActive(current() + 1); });
      }
    }
  });

  /* ---- FAQ accordion ----
     Native <details> already toggles; this keeps only one open at a time. */
  var faqItems = document.querySelectorAll('.faq details');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

});
