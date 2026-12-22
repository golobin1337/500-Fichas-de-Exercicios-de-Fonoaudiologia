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

  /* ---- Lightbox das fichas (carrossel do entregável) ----
     Clique numa ficha para ampliar; navega com setas/teclado e fecha
     clicando fora, no botão × ou com ESC. */
  var sheets = Array.prototype.slice.call(document.querySelectorAll('.sheet-row .sheet img'));
  if (sheets.length) {
    var items = sheets.map(function (img) {
      return { src: img.getAttribute('src'), caption: img.getAttribute('alt') || '' };
    });

    // Monta o lightbox
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('aria-hidden', 'true');
    lb.innerHTML =
      '<button class="lb-close" aria-label="Fechar">&times;</button>' +
      '<button class="lb-nav lb-prev" aria-label="Anterior">&#8249;</button>' +
      '<div class="lb-stage">' +
        '<img class="lb-img" src="" alt="">' +
        '<div class="lb-caption"></div>' +
        '<div class="lb-dots"></div>' +
      '</div>' +
      '<button class="lb-nav lb-next" aria-label="Próxima">&#8250;</button>';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector('.lb-img');
    var lbCap = lb.querySelector('.lb-caption');
    var lbDots = lb.querySelector('.lb-dots');
    var current = 0;

    items.forEach(function (_, i) {
      var d = document.createElement('i');
      d.addEventListener('click', function () { show(i); });
      lbDots.appendChild(d);
    });
    var dotEls = Array.prototype.slice.call(lbDots.children);

    function show(i) {
      current = (i + items.length) % items.length;
      lbImg.src = items[current].src;
      lbImg.alt = items[current].caption;
      lbCap.textContent = items[current].caption;
      dotEls.forEach(function (d, k) { d.classList.toggle('active', k === current); });
    }
    function open(i) {
      show(i);
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    sheets.forEach(function (img, i) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () { open(i); });
    });

    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
    // Clique fora da imagem (no fundo) fecha
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lb-stage')) close();
    });
    // Teclado
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(current - 1);
      else if (e.key === 'ArrowRight') show(current + 1);
    });
  }

});
