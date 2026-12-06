(function () {
  // Single source of truth for the service price, used in the form's price reminder and price cards.
  var PRICE = '15,000';
  document.querySelectorAll('[data-price]').forEach(function (el) { el.textContent = PRICE; });

  var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var form = document.getElementById('callForm');
  var next = document.getElementById('next');
  var back = document.getElementById('back');
  var bar = document.getElementById('bar');
  var count = document.getElementById('stepCount');
  var error = document.getElementById('error');
  var slotsEl = document.getElementById('slots');
  // Put the real WhatsApp number here (country code, digits only, e.g. 20XXXXXXXXXX). The button stays hidden until set.
  var WA_NUMBER = '';
  var wa = document.getElementById('waFloat');
  if (WA_NUMBER) { wa.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('أهلا سطور، عايز أعرف عن موقع لمكتب التشطيب بتاعي'); wa.hidden = false; }

  // Paste the VSL video here: a YouTube/Vimeo link or a direct .mp4/.webm file.
  // The poster placeholder above stays visible until this is set.
  var VSL_URL = '';
  var vslFrame = document.getElementById('vsl');
  function vslEmbed(url) {
    var yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
    if (yt) return 'https://www.youtube.com/embed/' + yt[1] + '?rel=0';
    var vimeo = url.match(/vimeo\.com\/(\d+)/);
    if (vimeo) return 'https://player.vimeo.com/video/' + vimeo[1];
    return url;
  }
  if (VSL_URL && vslFrame) {
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(VSL_URL)) {
      vslFrame.innerHTML = '<video src="' + VSL_URL + '" controls playsinline preload="metadata"></video>';
    } else {
      vslFrame.innerHTML = '<iframe src="' + vslEmbed(VSL_URL) + '" title="فيديو سطور التعريفي" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    }
  }
  var current = 0;
  var chosenSlot = null;

  // Sample slots. Replace with a real calendar (Calendly, Cal.com, etc).
  var days = ['الأحد', 'الاتنين', 'التلات', 'الأربع'];
  var times = ['11:00 ص', '1:00 م', '4:00 م', '8:00 م'];
  days.forEach(function (d, i) {
    times.slice(i % 2, (i % 2) + 2).forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot';
      b.innerHTML = '<b>' + d + '</b>' + t;
      b.addEventListener('click', function () {
        document.querySelectorAll('.slot').forEach(function (s) { s.classList.remove('sel'); });
        b.classList.add('sel');
        chosenSlot = d + ' ' + t;
      });
      slotsEl.appendChild(b);
    });
  });

  function show(i) {
    steps.forEach(function (s, idx) { s.hidden = idx !== i; });
    current = i;
    bar.style.width = ((i + 1) / steps.length * 100) + '%';
    count.textContent = 'الخطوة ' + (i + 1) + ' من ' + steps.length;
    back.hidden = i === 0;
    next.textContent = i === steps.length - 1 ? 'احجز المكالمة' : 'التالي';
    error.hidden = true;
  }

  function valid() {
    var step = steps[current];
    if (current === steps.length - 1) return !!chosenSlot;
    var ok = true;
    step.querySelectorAll('input[required]').forEach(function (inp) {
      if (inp.type === 'radio') {
        if (!step.querySelector('input[name="' + inp.name + '"]:checked')) ok = false;
      } else if (!inp.value.trim()) ok = false;
    });
    return ok;
  }

  next.addEventListener('click', function () {
    if (!valid()) { error.hidden = false; return; }
    if (current < steps.length - 1) { show(current + 1); return; }
    // Final step: send form data to your backend here.
    form.hidden = true;
    document.querySelector('#book > h2').hidden = true;
    document.querySelector('#book > .label').hidden = true;
    document.querySelector('.progress').hidden = true;
    count.hidden = true;
    document.getElementById('whenText').textContent = chosenSlot;
    document.getElementById('confirm').hidden = false;
    document.getElementById('book').scrollIntoView();
  });

  back.addEventListener('click', function () { if (current > 0) show(current - 1); });
  show(0);
})();
