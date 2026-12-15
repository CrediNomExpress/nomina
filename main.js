document.addEventListener('DOMContentLoaded', function(){
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('nav.menu');
  if(toggle && menu){
    toggle.addEventListener('click', function(){
      menu.classList.toggle('open');
    });
  }

  document.querySelectorAll('nav.menu > ul > li').forEach(function(li){
    var link = li.querySelector('a.top');
    if(li.querySelector('.submenu')){
      link.addEventListener('click', function(e){
        if(window.innerWidth <= 880){
          e.preventDefault();
          var isOpen = li.classList.contains('open');
          document.querySelectorAll('nav.menu > ul > li.open').forEach(function(o){o.classList.remove('open');});
          if(!isOpen) li.classList.add('open');
        }
      });
    }
  });
});

// PRUEBA TEMPORAL: bloque de Contact desactivado
// (function () {
//   if (window.__cneWhatsAppTracking) return;
//   window.__cneWhatsAppTracking = true;
//
//   document.addEventListener('click', function (e) {
//     var link = e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href*="whatsapp.com/send"]');
//     if (!link) return;
//     var now = Date.now();
//     if (window.__cneLastContact && now - window.__cneLastContact < 1000) return;
//     window.__cneLastContact = now;
//     if (typeof fbq === 'function') {
//       fbq('track', 'Contact');
//     }
//   });
// })();
