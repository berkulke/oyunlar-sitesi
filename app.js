/* ==========================================================================
   Berk Ülke Games — Interactive i18n, Parallax, Scroll Reveal & Lightbox
   Zero dependencies · Lightweight (< 9 KB) for 90+ Mobile Lighthouse
   ========================================================================== */

(function () {
  'use strict';

  const translations = {
    tr: {
      metaTitle: 'Berk Ülke Games — Oynaması keyifli, unutması zor oyunlar',
      metaDesc: "Berk Ülke Games, Türkiye'den bağımsız mobil oyun stüdyosu. Kebapçı, Berber, Kasaba ve yakında gelecek yeni dünyalarımızı keşfedin.",
      skip: 'İçeriğe geç',
      'nav.games': 'Oyunlar',
      'nav.featured': 'Öne Çıkan',
      'nav.studio': 'Stüdyo',
      'nav.news': 'Haberler',
      'nav.contact': 'İletişim',
      'hero.badge': "Türkiye'den Bağımsız Mobil Oyun Stüdyosu",
      'hero.title': 'Oynaması keyifli, <span class="highlight">unutması zor</span> oyunlar',
      'hero.subtitle': "Gündelik hayatın sıcaklığından ilham alan, samimi ve yüksek kaliteli mobil oyun dünyaları geliştiriyoruz. Küçük bir kebapçıdan canlı kasabalara kadar her dokunuşta keyif.",
      'hero.ctaGames': 'Oyunlarımız',
      'hero.ctaPlay': 'Google Play',
      'hero.trust1': 'Kebapçı şimdi yayında',
      'hero.trust2': 'Simülasyon · Casual · Şehir Kurma',
      'badge.live': 'Yayında',
      'badge.soon': 'Yakında',
      'badge.dev': 'Geliştiriliyor',
      'badge.concept': 'Konsept',
      'badge.mystery': 'Gizemli Proje',
      'games.eyebrow': 'Oyun Portföyümüz',
      'games.title': 'Her biri özenle kurulan dünyalar',
      'games.desc': 'Gündelik yaşamın en keyifli anlarını modern mobil oyun dinamikleriyle buluşturuyoruz.',
      'games.kebapci.genre': 'Simülasyon · Yönetim',
      'games.kebapci.desc': "Sıcacık bir Türk kebapçısını yönet! Döner kes, Adana ve lahmacun pişir, ekibini kur ve Türkiye'nin dört bir yanında yeni şubeler aç.",
      'games.playBtn': "Google Play'den İndir",
      'games.details': 'Detaylar →',
      'games.berber.genre': 'Simülasyon · Casual',
      'games.berber.desc': 'Şık ve samimi bir Türk berber dükkanı işlet. Müşterilerine özenle hizmet ver, yeni stiller aç ve mahallenin en sevilen salonunu büyüt.',
      'games.kasaba.genre': 'Kasaba Kurma',
      'games.kasaba.desc': 'Kendi canlı Türk kasabanı sıfırdan kur ve büyüt. Meydanlar, çarşılar, sahil sokakları ve mutlu sakinlerle yaşayan bir dünya tasarla.',
      'games.dugun.title': 'Düğün Gecesi',
      'games.dugun.genre': 'Sosyal Çıkarım · Parti',
      'games.dugun.desc': 'Goose Goose Duck tarzı eğlenceli düğün kaosu! Davetliler arasında gizlenen sabotajcıyı bul, görevleri tamamla ve düğünü kurtar.',
      'games.cay.title': 'Çay Ocağı',
      'games.cay.genre': 'Hızlı Servis · Cozy',
      'games.cay.desc': 'Semaverin başından hiç ayrılma! İnce belli bardaklarda tavşan kanı çaylar yetiştir, esnafa ve mahalleye neşe dağıt.',
      'games.minibus.title': 'Minibüs',
      'games.minibus.genre': 'Sürüş · Arcade',
      'games.minibus.desc': 'Sahil hattında direksiyona geç! Duraklardan yolcu topla, trafiği ustaca aş, aracını kişiselleştir ve hattın kralı ol.',
      'games.bakkal.title': 'Bakkal',
      'games.bakkal.genre': 'Yönetim · Mahalle',
      'games.bakkal.desc': 'Mahallenin emektar bakkalını yönet! Rafları taze ürünlerle doldur, siparişleri yetiştir ve küçük dükkanı süpermarkete dönüştür.',
      'games.pazar.title': 'Pazar Yeri',
      'games.pazar.genre': 'Ticaret · Simülasyon',
      'games.pazar.desc': 'Renkli semt pazarında kendi tezgahını kur! Taze ürünler getir, müşterilerle keyifli pazarlıklar yap ve tüm pazarı büyüt.',
      'games.kargo.title': 'Kargo',
      'games.kargo.genre': 'Lojistik · Macera',
      'games.kargo.desc': 'Paketleri zamanında ulaştır! Akıllı rotalar planla, kargo filonu genişlet ve şehirler arası teslimat ağını kur.',
      'games.conceptNote': 'Tasarım & prototip',
      'games.inDev': 'Geliştirme aşamasında',
      'games.mystery.title': 'Yeni oyun geliyor',
      'games.mystery.genre': 'Sürpriz Tür',
      'games.mystery.desc': 'Stüdyomuzun perde arkasında yepyeni, daha büyük ölçekli bir proje şekilleniyor. İlk ipuçları ve duyurular için takipte kalın.',
      'games.mystery.note': 'Çok yakında duyurulacak',
      'games.follow': 'Takip et →',
      'featured.eyebrow': 'Öne Çıkan Oyun',
      'featured.liveBadge': "Google Play'de Yayında",
      'featured.lead': "Küçük bir ocakbaşı tezgâhından Türkiye çapında sevilen bir lezzet zincirine uzanan yolculuk. Hızlı servis, zengin Türk mutfağı ve stratejik büyüme tek oyunda.",
      'featured.cta': "Google Play'de Oyna",
      'featured.shot1': 'Mangal, Döner ve Taş Fırın',
      'featured.shot2': 'Sıcak Atmosfer ve Mutlu Müşteriler',
      'featured.shot3': "Türkiye'nin Dört Bir Yanında Şubeler",
      'featured.f1Title': 'Zengin Türk Mutfağı',
      'featured.f1Desc': 'Döner, Adana kebap, çıtır lahmacun ve buz gibi ayran menüleri.',
      'featured.f2Title': 'Ekip Kur & Geliştir',
      'featured.f2Desc': 'Ustalar ve garsonlar işe al, servis hızını ve kaliteyi artır.',
      'featured.f3Title': 'Yeni Şubeler Aç',
      'featured.f3Desc': 'Farklı şehirlerde yeni restoranlar açarak lezzet zincirini büyüt.',
      'featured.f4Title': 'Dekor & Yükseltmeler',
      'featured.f4Desc': 'Dükkanını özelleştir, ekipmanlarını güçlendir ve zirveye çık.',
      'studio.eyebrow': 'Stüdyomuz',
      'studio.title': 'Gündelik hayattan büyük dünyalara',
      'studio.desc': "Berk Ülke Games, Türkiye'de kurulmuş büyüyen bir bağımsız mobil oyun stüdyosudur.",
      'studio.p1': "Bizim için iyi bir oyun; ilk dokunuşta gülümseten, akıcı oynanışıyla saatlerin nasıl geçtiğini unutturan ve kendine has bir ruhu olan oyundur. Gündelik hayatın samimi detaylarını — bir kebapçının telaşını, mahalle berberinin sohbetini ya da hareketli bir kasabanın ritmini — renkli mobil deneyimlere dönüştürüyoruz.",
      'studio.p2': 'Vizyonumuz; rahatlatıcı casual ve simülasyon oyunlarıyla başladığımız bu yolculuğu, zamanla çok daha büyük, derin ve uluslararası ölçekte ses getiren profesyonel yapımlarla büyütmek.',
      'studio.pillar1Title': 'Oyuncu Odaklı Tasarım',
      'studio.pillar1Desc': 'Hızlı öğrenilen, akıcı, dengeli ve her yaştan oyuncunun keyif alacağı mekanikler.',
      'studio.pillar2Title': 'Yerel Ruh, Evrensel Kalite',
      'studio.pillar2Desc': 'Kültürümüzün sıcaklığını tüm dünyadaki oyuncuların seveceği modern sanat diliyle sunuyoruz.',
      'studio.pillar3Title': 'Sürekli Büyüyen Vizyon',
      'studio.pillar3Desc': 'Casual ve simülasyondan daha büyük ölçekli yapımlara uzanan sağlam bir yol haritası.',
      'stats.games': 'Oyun & Proje',
      'stats.gamesNote': 'Yayında ve geliştirme aşamasında',
      'stats.cities': 'Şehir İlhamı',
      'stats.citiesNote': "Türkiye'nin her köşesinden renkler",
      'stats.players': 'Hedeflenen Oyuncu',
      'stats.playersNote': 'Her gün büyüyen topluluğumuz',
      'news.eyebrow': 'Haberler & Güncellemeler',
      'news.title': 'Stüdyodan en son gelişmeler',
      'news.desc': 'Yeni oyun duyuruları, güncelleme notları ve geliştirme günlüklerimiz.',
      'news.n1Tag': 'Yayınlandı',
      'news.n1Date': 'Aralık 2026',
      'news.n1Title': "Kebapçı Google Play'de Yayında!",
      'news.n1Desc': 'İlk amiral gemisi simülasyon oyunumuz Kebapçı artık Android cihazlarda! İlk şubenizi açın, döner ve Adana kebap ustası olun.',
      'news.n2Tag': 'Geliştirme Günlüğü',
      'news.n2Date': 'Aralık 2026',
      'news.n2Title': 'Berber: Yeni Salon Mekaniği İlk Bakış',
      'news.n2Desc': 'Yakında gelecek Berber oyunumuzda saç & sakal tasarımları, müşteri memnuniyeti ve salon dekorasyonu sistemlerini test ediyoruz.',
      'news.n3Tag': 'Yol Haritası',
      'news.n3Date': 'Kasım 2026',
      'news.n3Title': 'Kasaba ve Yeni Stüdyo Projeleri',
      'news.n3Desc': 'Kasaba kurma oyunumuzun sanat dili tamamlandı. Çok yakında erken erişim kayıtları ve gizemli projemizin ilk ipuçları paylaşılacak.',
      'contact.eyebrow': 'İletişim',
      'contact.title': 'Bizimle iletişime geçin',
      'contact.desc': 'Oyunlarımız hakkında geri bildirim, iş birliği, basın veya destek talepleriniz için bize her zaman ulaşabilirsiniz.',
      'contact.copy': 'E-postayı Kopyala',
      'contact.copied': 'Kopyalandı!',
      'footer.tagline': 'Oynaması keyifli, unutması zor mobil oyunlar geliştiren bağımsız oyun stüdyosu.',
      'footer.gamesHeading': 'Oyunlar',
      'footer.gamePrivacyHeading': 'Oyun Gizlilik Politikaları',
      'footer.kebapciPrivacy': 'Kebapçı Gizlilik Politikası',
      'footer.berberPrivacy': 'Berber Gizlilik Politikası',
      'footer.kasabaPrivacy': 'Kasaba Gizlilik Politikası',
      'footer.studioHeading': 'Stüdyo & Yasal',
      'footer.privacy': 'Gizlilik Politikası',
      'footer.terms': 'Kullanım Koşulları',
      'footer.rights': 'Tüm hakları saklıdır.'
    },
    en: {
      metaTitle: 'Berk Ülke Games — Fun to play, hard to forget',
      metaDesc: 'Berk Ülke Games is an independent mobile game studio from Turkey. Discover Kebapçı, Berber, Kasaba, and upcoming worlds.',
      skip: 'Skip to content',
      'nav.games': 'Games',
      'nav.featured': 'Featured',
      'nav.studio': 'Studio',
      'nav.news': 'News',
      'nav.contact': 'Contact',
      'hero.badge': 'Independent Mobile Game Studio from Turkey',
      'hero.title': 'Fun to play, <span class="highlight">hard to forget</span>',
      'hero.subtitle': 'We craft warm, memorable mobile game worlds inspired by everyday life — from a bustling Turkish kebab shop to vibrant towns and bigger titles ahead.',
      'hero.ctaGames': 'Our Games',
      'hero.ctaPlay': 'Google Play',
      'hero.trust1': 'Kebapçı is live now',
      'hero.trust2': 'Simulation · Casual · Town Building',
      'badge.live': 'Live Now',
      'badge.soon': 'Coming Soon',
      'badge.dev': 'In Development',
      'badge.concept': 'Concept',
      'badge.mystery': 'Mystery Project',
      'games.eyebrow': 'Our Portfolio',
      'games.title': 'Worlds crafted with warmth & polish',
      'games.desc': 'Turning the charm of everyday life into joyful, modern mobile gameplay.',
      'games.kebapci.genre': 'Simulation · Management',
      'games.kebapci.desc': 'Run a cozy Turkish kebab shop! Slice döner, grill Adana and bake lahmacun, hire staff, and open branches across Turkey.',
      'games.playBtn': 'Get on Google Play',
      'games.details': 'Explore →',
      'games.berber.genre': 'Simulation · Casual',
      'games.berber.desc': 'Run a stylish Turkish barber shop, craft sharp cuts, keep every customer smiling, and grow your neighborhood salon.',
      'games.kasaba.genre': 'Town Building',
      'games.kasaba.desc': 'Build and grow your own lively Turkish town from scratch with bustling squares, coastal alleys, markets, and happy townsfolk.',
      'games.dugun.title': 'Wedding Night',
      'games.dugun.genre': 'Social Deduction · Party',
      'games.dugun.desc': 'Goose Goose Duck-style Turkish wedding chaos! Complete tasks, spot the secret saboteur among the guests, and save the party.',
      'games.cay.title': 'Tea House',
      'games.cay.genre': 'Fast Service · Cozy',
      'games.cay.desc': 'Keep the samovar brewing! Serve steaming tulip-glass Turkish tea, delight regular guests, and upgrade your cozy corner.',
      'games.minibus.title': 'Minibus',
      'games.minibus.genre': 'Driving · Arcade',
      'games.minibus.desc': 'Take the wheel along the coastal avenue! Pick up passengers, weave through lively traffic, and customize your classic dolmuş.',
      'games.bakkal.title': 'Corner Grocer',
      'games.bakkal.genre': 'Management · Neighborhood',
      'games.bakkal.desc': 'Run the beloved neighborhood bakkal! Stock fresh shelves, fulfill daily orders, and grow from a corner shop into a market.',
      'games.pazar.title': 'Street Bazaar',
      'games.pazar.genre': 'Trade · Simulation',
      'games.pazar.desc': 'Set up your stall at the vibrant open-air market! Bring fresh produce, haggle playfully, and expand the whole bazaar.',
      'games.kargo.title': 'Cargo Rush',
      'games.kargo.genre': 'Logistics · Adventure',
      'games.kargo.desc': 'Deliver every parcel on time! Plan smart routes, expand your delivery fleet, and connect neighborhoods across the map.',
      'games.conceptNote': 'Design & prototype',
      'games.inDev': 'In development',
      'games.mystery.title': 'A new game is coming',
      'games.mystery.genre': 'Unannounced',
      'games.mystery.desc': 'A brand-new, larger-scale adventure is taking shape behind the scenes at our studio. Stay tuned for the first reveal.',
      'games.mystery.note': 'Reveal coming soon',
      'games.follow': 'Follow us →',
      'featured.eyebrow': 'Featured Game',
      'featured.liveBadge': 'Live on Google Play',
      'featured.lead': 'Grow from a humble neighborhood grill into a beloved nationwide kebab empire. Fast-paced cooking, authentic Turkish flavors, and rewarding progression.',
      'featured.cta': 'Play on Google Play',
      'featured.shot1': 'Charcoal Grill, Döner & Stone Oven',
      'featured.shot2': 'Cozy Dining Hall & Happy Guests',
      'featured.shot3': 'Open Branches Across Turkey',
      'featured.f1Title': 'Authentic Turkish Menu',
      'featured.f1Desc': 'Serve sizzling döner, Adana kebab, crispy lahmacun, and cold ayran.',
      'featured.f2Title': 'Hire & Train Staff',
      'featured.f2Desc': 'Recruit skilled chefs and servers to speed up service and quality.',
      'featured.f3Title': 'Expand Nationwide',
      'featured.f3Desc': 'Unlock new cities and grow your cozy kebab shop into a chain.',
      'featured.f4Title': 'Upgrade & Decorate',
      'featured.f4Desc': 'Customize your shop interior, upgrade grills, and delight every guest.',
      'studio.eyebrow': 'The Studio',
      'studio.title': 'From everyday charm to big productions',
      'studio.desc': 'Berk Ülke Games is a growing independent mobile game studio based in Turkey.',
      'studio.p1': 'To us, a great game sparks a smile from the very first tap, feels effortless to play, and carries an unmistakable soul. We transform authentic slices of everyday life — the energy of a kebab kitchen, the warmth of a local barber, or the rhythm of a coastal town — into vibrant mobile worlds.',
      'studio.p2': 'Our vision is to grow steadily from polished casual and simulation titles toward larger, deeper, internationally loved productions without ever losing our warmth.',
      'studio.pillar1Title': 'Player-First Craft',
      'studio.pillar1Desc': 'Intuitive controls, satisfying loops, and balanced progression for players of all ages.',
      'studio.pillar2Title': 'Local Heart, Global Polish',
      'studio.pillar2Desc': 'Bringing the warmth of Turkish everyday culture to players everywhere with modern 3D art.',
      'studio.pillar3Title': 'Ambitious Roadmap',
      'studio.pillar3Desc': 'Growing steadily from beloved casual sims to larger-scale original games.',
      'stats.games': 'Games & Projects',
      'stats.gamesNote': 'Live and in active development',
      'stats.cities': 'Cities of Inspiration',
      'stats.citiesNote': 'Colors from every corner of Turkey',
      'stats.players': 'Player Milestone Goal',
      'stats.playersNote': 'A community growing every day',
      'news.eyebrow': 'News & Updates',
      'news.title': 'Latest from the studio',
      'news.desc': 'Game announcements, dev diaries, and milestone updates.',
      'news.n1Tag': 'Launch',
      'news.n1Date': 'December 2026',
      'news.n1Title': 'Kebapçı is Now Live on Google Play!',
      'news.n1Desc': 'Our flagship simulation game Kebapçı is out now on Android! Open your first shop and master döner, Adana kebab, and lahmacun.',
      'news.n2Tag': 'Dev Diary',
      'news.n2Date': 'December 2026',
      'news.n2Title': 'Berber: First Look at Salon Mechanics',
      'news.n2Desc': 'We are testing hair & beard styling, customer mood systems, and custom salon upgrades for our upcoming title Berber.',
      'news.n3Tag': 'Roadmap',
      'news.n3Date': 'November 2026',
      'news.n3Title': 'Kasaba & Our Next Studio Projects',
      'news.n3Desc': 'Visual direction for our town builder Kasaba is locked in, with early previews and mystery project teasers on the way.',
      'contact.eyebrow': 'Contact',
      'contact.title': 'Get in touch with us',
      'contact.desc': 'Have feedback on our games, partnership ideas, press inquiries, or support questions? We would love to hear from you.',
      'contact.copy': 'Copy Email',
      'contact.copied': 'Copied!',
      'footer.tagline': 'Independent mobile game studio crafting fun-to-play, hard-to-forget games.',
      'footer.gamesHeading': 'Games',
      'footer.gamePrivacyHeading': 'Game Privacy Policies',
      'footer.kebapciPrivacy': 'Kebapçı Privacy Policy',
      'footer.berberPrivacy': 'Berber Privacy Policy',
      'footer.kasabaPrivacy': 'Kasaba Privacy Policy',
      'footer.studioHeading': 'Studio & Legal',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Use',
      'footer.rights': 'All rights reserved.'
    }
  };

  let currentLang = 'tr';

  function applyLanguage(lang) {
    if (!translations[lang]) lang = 'tr';
    currentLang = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;
    if (dict.metaTitle) document.title = dict.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.metaDesc) metaDesc.setAttribute('content', dict.metaDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    try {
      localStorage.setItem('bug_lang', lang);
    } catch (_) {}
  }

  // Language switcher buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang') || 'tr');
    });
  });

  // Restore saved preference (default: Turkish)
  try {
    const saved = localStorage.getItem('bug_lang');
    if (saved === 'en' || saved === 'tr') {
      applyLanguage(saved);
    }
  } catch (_) {}

  // Sticky header scroll state
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile navigation drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Subtle Hero Parallax (respects reduced motion)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const collageCards = document.querySelectorAll('[data-parallax]');
  if (!prefersReduced && collageCards.length > 0) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const y = Math.min(window.scrollY, 700);
            collageCards.forEach((card) => {
              const factor = parseFloat(card.getAttribute('data-parallax') || '0');
              card.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0)`;
            });
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // IntersectionObserver Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReduced && 'IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Copy email button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('info@berkulke.com');
        const original = translations[currentLang]['contact.copy'];
        copyBtn.textContent = translations[currentLang]['contact.copied'];
        setTimeout(() => {
          copyBtn.textContent = translations[currentLang]['contact.copy'] || original;
        }, 2000);
      } catch (_) {
        window.location.href = 'mailto:info@berkulke.com';
      }
    });
  }

  // Screenshot Lightbox Modal
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      const src = btn.getAttribute('data-lightbox-src') || '';
      const key = btn.getAttribute('data-lightbox-key') || '';
      const caption = (translations[currentLang] && translations[currentLang][key]) || '';
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      lightboxCaption.textContent = caption;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      lightboxClose && lightboxClose.focus();
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }
})();
