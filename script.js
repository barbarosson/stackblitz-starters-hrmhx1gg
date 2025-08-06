// Sayfanın HTML içeriği tamamen yüklendiğinde bu fonksiyon çalışır.
document.addEventListener('DOMContentLoaded', function() {

  // Gerekli HTML elemanlarını seçiyoruz.
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mainNav = document.getElementById('main-nav');

  // Eğer menü butonu ve menü navigasyonu varsa...
  if (mobileMenuToggle && mainNav) {
      // Menü butonuna tıklandığında...
      mobileMenuToggle.addEventListener('click', function() {
          // mainNav elemanının class listesine 'active' class'ını ekle veya çıkar.
          // Bu class, CSS'te menünün görünürlüğünü kontrol ediyor.
          mainNav.classList.toggle('active');
      });
  }

}); 