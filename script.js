/**
 * CREATIVE DEMO 1 — Centralized Configuration & Booking Platform Logic
 *
 * Panduan Konfigurasi untuk Demo Klien:
 * 1. whatsappNumber : Nomor WhatsApp Admin format internasional tanpa '+' atau spasi (contoh: '6281234567890').
 * 2. emailAddress   : Alamat email resmi bisnis (kosongkan jika belum dikonfigurasi).
 * 3. mapsEmbedUrl   : URL embed Google Maps (<iframe src="...">) untuk section Lokasi & Area Layanan.
 * 4. routes         : Daftar rute populer dan tarif awal ("Mulai dari ...").
 */
const SITE_CONFIG = {
  brandName: 'CREATIVE DEMO 1',
  whatsappNumber: '',
  emailAddress: '',
  mapsEmbedUrl: '',
  routes: [
    {
      id: 'malang-juanda',
      name: 'Malang – Juanda PP',
      origin: 'Malang',
      destination: 'Bandara Juanda',
      keywordsOrigin: ['malang', 'kota malang'],
      keywordsDest: ['juanda', 'bandara juanda', 'surabaya'],
      regularPrice: 'Rp150.000',
      privatePrice: 'Rp500.000',
    },
    {
      id: 'malang-kabupaten-juanda',
      name: 'Malang Kabupaten – Juanda PP',
      origin: 'Malang Kabupaten',
      destination: 'Bandara Juanda',
      keywordsOrigin: ['malang kabupaten', 'kabupaten malang', 'kab malang'],
      keywordsDest: ['juanda', 'bandara juanda', 'surabaya'],
      regularPrice: 'Rp170.000',
      privatePrice: 'Rp600.000',
    },
    {
      id: 'kota-batu-juanda',
      name: 'Batu Kota – Juanda PP',
      origin: 'Batu Kota',
      destination: 'Bandara Juanda',
      keywordsOrigin: ['batu kota', 'kota batu', 'batu'],
      keywordsDest: ['juanda', 'bandara juanda', 'surabaya'],
      regularPrice: 'Rp170.000',
      privatePrice: 'Rp600.000',
    },
  ],
};

const WHATSAPP_CONFIG = {
  businessNumber: SITE_CONFIG.whatsappNumber,
};

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  // Hero Search elements
  const heroSearchForm = document.getElementById('hero-search-form');
  const searchOrigin = document.getElementById('search-origin');
  const searchDestination = document.getElementById('search-destination');
  const searchDate = document.getElementById('search-date');
  const searchTime = document.getElementById('search-time');

  // Booking Form elements
  const bookingForm = document.getElementById('booking-form');
  const bookingNotice = document.getElementById('booking-notice');
  const bookingRouteSummary = document.getElementById('booking-route-summary');
  const tanggalInput = document.getElementById('tanggalPenjemputan');
  const waktuInput = document.getElementById('waktuPenjemputan');
  const paketSelect = document.getElementById('paketLayanan');
  const penumpangInput = document.getElementById('jumlahPenumpang');
  const namaInput = document.getElementById('namaLengkap');
  const waInput = document.getElementById('nomorWhatsapp');
  const asalInput = document.getElementById('asalKota');
  const tujuanInput = document.getElementById('kotaTujuan');
  const jalanSelect = document.getElementById('pilihanJalan');
  const hargaInput = document.getElementById('estimasiHarga');
  const catatanInput = document.getElementById('catatan');

  // Live Invoice elements
  const invoiceRefEl = document.getElementById('invoice-ref');
  const invoiceIssuedEl = document.getElementById('invoice-issued');
  const invoiceStatusBadge = document.getElementById('invoice-status-badge');
  const invNamaEl = document.getElementById('inv-nama');
  const invWaEl = document.getElementById('inv-wa');
  const invLayananEl = document.getElementById('inv-layanan');
  const invRuteEl = document.getElementById('inv-rute');
  const invJalanEl = document.getElementById('inv-jalan');
  const invTanggalEl = document.getElementById('inv-tanggal');
  const invWaktuEl = document.getElementById('inv-waktu');
  const invPenumpangEl = document.getElementById('inv-penumpang');
  const invHargaEl = document.getElementById('inv-harga');
  const invTotalEl = document.getElementById('inv-total');

  // Other UI elements
  const aboutContactBtn = document.getElementById('about-contact-btn');
  const floatingWaBtn = document.getElementById('floating-wa-btn');
  const finalCtaConsultBtn = document.getElementById('final-cta-consult-btn');
  const finalCtaBookBtn = document.getElementById('final-cta-book-btn');
  const footerWaPlaceholder = document.getElementById('footer-whatsapp-placeholder');
  const footerEmailPlaceholder = document.getElementById('footer-email-placeholder');
  const mapsContainer = document.getElementById('maps-container');

  // Testimonial Carousel elements
  const testimonialViewport = document.getElementById('testimonial-viewport');
  const testimonialPrev = document.getElementById('testimonial-prev');
  const testimonialNext = document.getElementById('testimonial-next');

  // Shared booking state
  const invoiceRefCode = generateInvoiceRef();
  if (invoiceRefEl) invoiceRefEl.textContent = invoiceRefCode;
  if (invoiceIssuedEl) invoiceIssuedEl.textContent = formatIndonesianDate(getTodayDateString());

  // Initialize min dates to today
  const todayStr = getTodayDateString();
  if (searchDate) searchDate.min = todayStr;
  if (tanggalInput) tanggalInput.min = todayStr;

  // Populate footer placeholders from centralized config
  const configuredNumber = getSanitizedBusinessNumber();
  if (footerWaPlaceholder && configuredNumber) {
    footerWaPlaceholder.textContent = `+${configuredNumber}`;
  }
  if (footerEmailPlaceholder && SITE_CONFIG.emailAddress.trim()) {
    footerEmailPlaceholder.textContent = SITE_CONFIG.emailAddress.trim();
  }

  // Render Maps section from centralized config
  renderMapsSection();

  // Sticky header shadow on scroll
  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Active nav highlight based on scroll position
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Mobile navigation toggle
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Hero Search Panel validation & transfer to Booking Form
  if (heroSearchForm) {
    [searchOrigin, searchDestination, searchDate, searchTime].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => clearFieldError(el, '.search-field'));
    });

    heroSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let isValid = true;
      let firstInvalid = null;

      const fields = [
        { el: searchOrigin, label: 'Penjemputan Dari' },
        { el: searchDestination, label: 'Tujuan' },
        { el: searchDate, label: 'Tanggal Penjemputan' },
        { el: searchTime, label: 'Jam Pilihan' },
      ];

      fields.forEach(({ el, label }) => {
        if (!el) return;
        if (!el.value.trim()) {
          setFieldError(el, `${label} wajib diisi.`, '.search-field');
          isValid = false;
          if (!firstInvalid) firstInvalid = el;
        }
      });

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const originVal = searchOrigin.value.trim();
      const destVal = searchDestination.value.trim();
      const dateVal = searchDate.value;
      const timeVal = searchTime.value;

      if (asalInput) {
        asalInput.value = originVal;
        clearFieldError(asalInput, '.form-field');
      }
      if (tujuanInput) {
        tujuanInput.value = destVal;
        clearFieldError(tujuanInput, '.form-field');
      }
      if (tanggalInput) {
        tanggalInput.value = dateVal;
        clearFieldError(tanggalInput, '.form-field');
      }
      if (waktuInput) {
        waktuInput.value = timeVal;
        clearFieldError(waktuInput, '.form-field');
      }
      if (paketSelect && !paketSelect.value) {
        paketSelect.value = 'Regular';
        clearFieldError(paketSelect, '.form-field');
      }

      const matchedRoute = findMatchingRoute(originVal, destVal);
      updateLiveInvoice();
      showRouteSummaryBanner(originVal, destVal, matchedRoute, timeVal);
      scrollToBooking();
    });
  }

  // Popular Route Cards: package selection + transfer to Booking Form
  const routeCards = document.querySelectorAll('.route-card');
  routeCards.forEach((card) => {
    const routeId = card.getAttribute('data-route-id');
    const pkgButtons = card.querySelectorAll('.package-option');
    const ctaBtn = card.querySelector('.route-cta-btn');
    const customBtn = card.querySelector('.route-custom-btn');

    pkgButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        pkgButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        const route = SITE_CONFIG.routes.find((r) => r.id === routeId);
        const activePkgBtn = card.querySelector('.package-option.is-active');
        const selectedPkg = activePkgBtn ? activePkgBtn.getAttribute('data-package') : 'Regular';

        if (route) {
          if (asalInput) {
            asalInput.value = route.origin;
            clearFieldError(asalInput, '.form-field');
          }
          if (tujuanInput) {
            tujuanInput.value = route.destination;
            clearFieldError(tujuanInput, '.form-field');
          }
          if (paketSelect) {
            paketSelect.value = selectedPkg;
            clearFieldError(paketSelect, '.form-field');
          }
          updateLiveInvoice();
          showRouteSummaryBanner(route.origin, route.destination, route);
          scrollToBooking(namaInput);
        }
      });
    }

    if (customBtn) {
      customBtn.addEventListener('click', () => {
        const customMessage =
          `Halo ${SITE_CONFIG.brandName}, saya ingin konsultasi mengenai layanan Custom Trip dengan rute khusus.`;
        const businessNumber = getSanitizedBusinessNumber();

        if (asalInput) asalInput.value = '';
        if (tujuanInput) tujuanInput.value = 'Custom Trip';
        if (bookingRouteSummary) bookingRouteSummary.hidden = true;
        updateLiveInvoice();

        if (!businessNumber) {
          scrollToBooking();
          showConfigNotice(customMessage);
          return;
        }
        openWhatsAppUrl(businessNumber, customMessage);
      });
    }
  });

  // Auto-format manual Rupiah price input
  if (hargaInput) {
    hargaInput.addEventListener('input', () => {
      const numericValue = parseRupiahValue(hargaInput.value);
      hargaInput.value = numericValue > 0 ? formatRupiah(numericValue) : '';
    });
  }

  // Live Invoice updates on any booking form field change
  [
    tanggalInput,
    waktuInput,
    paketSelect,
    penumpangInput,
    namaInput,
    waInput,
    asalInput,
    tujuanInput,
    jalanSelect,
    hargaInput,
    catatanInput,
  ].forEach((el) => {
    if (!el) return;
    const evt = el.tagName === 'SELECT' || el.type === 'date' || el.type === 'time' ? 'change' : 'input';
    el.addEventListener(evt, updateLiveInvoice);
    if (evt === 'change') {
      el.addEventListener('input', updateLiveInvoice);
    }
  });
  updateLiveInvoice();

  // Testimonial Carousel Controls
  if (testimonialViewport && testimonialPrev && testimonialNext) {
    const getScrollAmount = () => {
      const card = testimonialViewport.querySelector('.testimonial-card');
      return card ? card.offsetWidth + 22 : 340;
    };

    testimonialPrev.addEventListener('click', () => {
      testimonialViewport.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });

    testimonialNext.addEventListener('click', () => {
      testimonialViewport.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });
  }

  // Direct WhatsApp inquiry buttons (Tentang Kami CTA & Floating WhatsApp button)
  const handleDirectWhatsApp = () => {
    const businessNumber = getSanitizedBusinessNumber();
    const generalMessage = `Halo ${SITE_CONFIG.brandName}, saya ingin berkonsultasi mengenai layanan airport transfer dan transportasi.`;

    if (!businessNumber) {
      scrollToBooking();
      showConfigNotice(generalMessage);
      return;
    }

    openWhatsAppUrl(businessNumber, generalMessage);
  };

  if (aboutContactBtn) aboutContactBtn.addEventListener('click', handleDirectWhatsApp);
  if (floatingWaBtn) floatingWaBtn.addEventListener('click', handleDirectWhatsApp);
  if (finalCtaConsultBtn) finalCtaConsultBtn.addEventListener('click', handleDirectWhatsApp);

  if (finalCtaBookBtn) {
    finalCtaBookBtn.addEventListener('click', (event) => {
      event.preventDefault();
      finalCtaBookBtn.classList.add('is-activated');
      scrollToBooking();
      setTimeout(() => {
        finalCtaBookBtn.classList.remove('is-activated');
      }, 1600);
    });
  }

  // Booking Form validation & WhatsApp submission
  if (bookingForm) {
    const requiredFields = [
      { id: 'tanggalPenjemputan', label: 'Tanggal Penjemputan' },
      { id: 'waktuPenjemputan', label: 'Waktu Penjemputan' },
      { id: 'paketLayanan', label: 'Paket Layanan' },
      { id: 'jumlahPenumpang', label: 'Jumlah Penumpang' },
      { id: 'namaLengkap', label: 'Nama Lengkap' },
      { id: 'nomorWhatsapp', label: 'Nomor WhatsApp' },
      { id: 'asalKota', label: 'Asal Kota' },
      { id: 'kotaTujuan', label: 'Kota Tujuan' },
      { id: 'pilihanJalan', label: 'Pilihan Jalan' },
      { id: 'estimasiHarga', label: 'Pengajuan Harga Perjalanan' },
    ];

    requiredFields.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const eventName = el.tagName === 'SELECT' || el.type === 'date' || el.type === 'time' ? 'change' : 'input';
      el.addEventListener(eventName, () => clearFieldError(el, '.form-field'));
    });

    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      hideNotice();

      let isValid = true;
      let firstInvalidEl = null;

      requiredFields.forEach(({ id, label }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const val = el.value.trim();

        if (!val) {
          setFieldError(el, `${label} wajib diisi.`, '.form-field');
          isValid = false;
          if (!firstInvalidEl) firstInvalidEl = el;
          return;
        }

        if (id === 'nomorWhatsapp') {
          const digitsOnly = val.replace(/\D/g, '');
          if (digitsOnly.length < 8 || digitsOnly.length > 15) {
            setFieldError(el, 'Masukkan nomor WhatsApp yang valid (8–15 digit).', '.form-field');
            isValid = false;
            if (!firstInvalidEl) firstInvalidEl = el;
          }
        }

        if (id === 'jumlahPenumpang') {
          const count = parseInt(val, 10);
          if (Number.isNaN(count) || count < 1) {
            setFieldError(el, 'Jumlah penumpang minimal 1 orang.', '.form-field');
            isValid = false;
            if (!firstInvalidEl) firstInvalidEl = el;
          }
        }

        if (id === 'estimasiHarga') {
          const priceVal = parseRupiahValue(val);
          if (priceVal <= 0) {
            setFieldError(el, 'Masukkan nominal pengajuan harga yang valid.', '.form-field');
            isValid = false;
            if (!firstInvalidEl) firstInvalidEl = el;
          }
        }
      });

      if (!isValid) {
        if (firstInvalidEl) firstInvalidEl.focus();
        return;
      }

      const priceNumeric = parseRupiahValue(hargaInput.value);
      const formattedPrice = formatRupiah(priceNumeric);

      const bookingData = {
        invoiceRef: invoiceRefCode,
        invoiceIssued: formatIndonesianDate(getTodayDateString()),
        namaLengkap: namaInput.value.trim(),
        nomorWhatsapp: waInput.value.trim(),
        tanggalPenjemputan: tanggalInput.value,
        tanggalFormatted: formatIndonesianDate(tanggalInput.value),
        waktuPenjemputan: waktuInput ? waktuInput.value : '-',
        paketLayanan: paketSelect.value,
        jumlahPenumpang: penumpangInput ? penumpangInput.value.trim() : '-',
        asalKota: asalInput.value.trim(),
        kotaTujuan: tujuanInput.value.trim(),
        pilihanJalan: jalanSelect.value,
        hargaPerjalanan: formattedPrice,
        catatan: catatanInput && catatanInput.value.trim() ? catatanInput.value.trim() : '-',
      };

      const message = buildWhatsAppMessage(bookingData);
      const businessNumber = getSanitizedBusinessNumber();

      if (!businessNumber) {
        showConfigNotice(message);
        return;
      }

      openWhatsAppUrl(businessNumber, message);
    });
  }

  // =========================================
  // HELPER FUNCTIONS
  // =========================================
  function getTodayDateString() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function getSanitizedBusinessNumber() {
    const rawNumber =
      typeof WHATSAPP_CONFIG !== 'undefined' &&
      typeof WHATSAPP_CONFIG.businessNumber === 'string' &&
      WHATSAPP_CONFIG.businessNumber.trim()
        ? WHATSAPP_CONFIG.businessNumber
        : SITE_CONFIG && typeof SITE_CONFIG.whatsappNumber === 'string'
        ? SITE_CONFIG.whatsappNumber
        : '';
    return rawNumber.replace(/\D/g, '');
  }

  function parseRupiahValue(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    if (!digits) return 0;
    const parsed = parseInt(digits, 10);
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  function formatRupiah(amount) {
    const num = Number(amount) || 0;
    const formatted = String(Math.max(0, Math.floor(num))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `Rp ${formatted}`;
  }

  function generateInvoiceRef() {
    const today = getTodayDateString().replace(/-/g, '');
    const randomSuffix = String(Math.floor(1000 + Math.random() * 9000));
    return `INV-${today}-${randomSuffix}`;
  }

  function formatIndonesianDate(isoDate) {
    if (!isoDate) return '-';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const months = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];
    const year = parts[0];
    const monthIndex = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    if (Number.isNaN(monthIndex) || monthIndex < 0 || monthIndex > 11 || Number.isNaN(day)) {
      return isoDate;
    }
    return `${day} ${months[monthIndex]} ${year}`;
  }

  function normalizeText(value) {
    return (value || '').toLowerCase().trim().replace(/\s+/g, ' ');
  }

  function findMatchingRoute(origin, destination) {
    const o = normalizeText(origin);
    const d = normalizeText(destination);
    if (!o || !d) return null;

    // Prioritize specific matches (e.g. "malang kabupaten" before "malang")
    const orderedRoutes = [...SITE_CONFIG.routes].sort((a, b) => b.origin.length - a.origin.length);

    for (const route of orderedRoutes) {
      const matchOriginToDest =
        route.keywordsOrigin.some((k) => o.includes(k)) &&
        route.keywordsDest.some((k) => d.includes(k));
      const matchDestToOrigin =
        route.keywordsDest.some((k) => o.includes(k)) &&
        route.keywordsOrigin.some((k) => d.includes(k));

      // Handle PP (Pulang-Pergi) for Malang & Malang Kabupaten; Kota Batu -> Juanda
      if (matchOriginToDest || matchDestToOrigin) {
        return route;
      }
    }
    return null;
  }

  function updateLiveInvoice() {
    const namaVal = namaInput ? namaInput.value.trim() : '';
    const waVal = waInput ? waInput.value.trim() : '';
    const layananVal = paketSelect ? paketSelect.value : '';
    const asalVal = asalInput ? asalInput.value.trim() : '';
    const tujuanVal = tujuanInput ? tujuanInput.value.trim() : '';
    const jalanVal = jalanSelect ? jalanSelect.value : '';
    const tanggalVal = tanggalInput ? tanggalInput.value : '';
    const waktuVal = waktuInput ? waktuInput.value : '';
    const penumpangRaw = penumpangInput ? penumpangInput.value.trim() : '';
    const penumpangNum = parseInt(penumpangRaw, 10);
    const hargaNum = hargaInput ? parseRupiahValue(hargaInput.value) : 0;

    if (invNamaEl) invNamaEl.textContent = namaVal || '-';
    if (invWaEl) invWaEl.textContent = waVal || '-';
    if (invLayananEl) invLayananEl.textContent = layananVal || '-';
    if (invRuteEl) {
      if (asalVal && tujuanVal) {
        invRuteEl.textContent = `${asalVal} → ${tujuanVal}`;
      } else {
        invRuteEl.textContent = asalVal || tujuanVal || '-';
      }
    }
    if (invJalanEl) invJalanEl.textContent = jalanVal || '-';
    if (invTanggalEl) invTanggalEl.textContent = tanggalVal ? formatIndonesianDate(tanggalVal) : '-';
    if (invWaktuEl) invWaktuEl.textContent = waktuVal ? `${waktuVal} WIB` : '-';
    if (invPenumpangEl) {
      invPenumpangEl.textContent = !Number.isNaN(penumpangNum) && penumpangNum > 0 ? `${penumpangNum} Orang` : '-';
    }

    const formattedHarga = formatRupiah(hargaNum);
    if (invHargaEl) invHargaEl.textContent = formattedHarga;
    if (invTotalEl) invTotalEl.textContent = formattedHarga;

    if (invoiceStatusBadge) {
      const isComplete = Boolean(
        namaVal &&
          waVal &&
          layananVal &&
          asalVal &&
          tujuanVal &&
          jalanVal &&
          tanggalVal &&
          waktuVal &&
          !Number.isNaN(penumpangNum) &&
          penumpangNum > 0 &&
          hargaNum > 0
      );
      invoiceStatusBadge.textContent = isComplete ? 'Siap Dikirim' : 'Draft';
      invoiceStatusBadge.classList.toggle('is-ready', isComplete);
    }
  }

  function showRouteSummaryBanner(origin, destination, matchedRoute, timeVal) {
    if (!bookingRouteSummary) return;
    const timePart = timeVal ? ` • Jam ${timeVal}` : '';
    const routeLabel = matchedRoute ? matchedRoute.name : `${origin} → ${destination}`;
    bookingRouteSummary.textContent = `Rute terpilih: ${routeLabel}${timePart} — Silakan masukkan pengajuan harga perjalanan Anda di bawah ini.`;
    bookingRouteSummary.hidden = false;
  }

  function scrollToBooking(focusTarget) {
    const bookingSection = document.getElementById('booking');
    if (menuToggle && mobileNav && !mobileNav.hidden) {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    }
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    if (bookingSection) {
      const headerHeight = header ? header.offsetHeight : 82;
      const targetTop = bookingSection.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }
    if (focusTarget) {
      setTimeout(() => focusTarget.focus({ preventScroll: true }), 500);
    }
  }

  function setFieldError(inputEl, message, wrapperSelector) {
    const fieldWrapper = inputEl.closest(wrapperSelector);
    const errorEl = document.getElementById(`error-${inputEl.id}`);
    if (fieldWrapper) fieldWrapper.classList.add('has-error');
    if (errorEl) errorEl.textContent = message;
  }

  function clearFieldError(inputEl, wrapperSelector) {
    const fieldWrapper = inputEl.closest(wrapperSelector);
    const errorEl = document.getElementById(`error-${inputEl.id}`);
    if (fieldWrapper) fieldWrapper.classList.remove('has-error');
    if (errorEl) errorEl.textContent = '';
  }

  function buildWhatsAppMessage(data) {
    return [
      `Halo ${SITE_CONFIG.brandName}, saya ingin melakukan pemesanan perjalanan:`,
      '',
      `*INVOICE PENGAJUAN BOOKING*`,
      `No. Referensi: ${data.invoiceRef}`,
      `Tanggal Terbit: ${data.invoiceIssued}`,
      '',
      `*Identitas Pelanggan*`,
      `• Nama: ${data.namaLengkap}`,
      `• Nomor WhatsApp: ${data.nomorWhatsapp}`,
      '',
      `*Rincian Perjalanan*`,
      `• Layanan: ${data.paketLayanan}`,
      `• Rute: ${data.asalKota} → ${data.kotaTujuan}`,
      `• Pilihan Jalan: ${data.pilihanJalan}`,
      `• Tanggal Penjemputan: ${data.tanggalFormatted}`,
      `• Waktu Penjemputan: ${data.waktuPenjemputan} WIB`,
      `• Jumlah Penumpang: ${data.jumlahPenumpang} Orang`,
      `• Catatan: ${data.catatan}`,
      '',
      `*Rincian Invoice*`,
      `• Harga Diajukan: ${data.hargaPerjalanan}`,
      `• *Total Pengajuan Harga:* ${data.hargaPerjalanan}`,
    ].join('\n');
  }

  function openWhatsAppUrl(phoneNumber, message) {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function showConfigNotice(previewMessage) {
    if (!bookingNotice) return;
    bookingNotice.innerHTML = '';

    const title = document.createElement('p');
    title.className = 'booking-notice-title';
    title.textContent = 'Nomor WhatsApp Bisnis Belum Dikonfigurasi';

    const desc = document.createElement('p');
    desc.className = 'booking-notice-text';
    desc.textContent =
      'Formulir telah tervalidasi, namun pengiriman WhatsApp belum dapat dibuka karena WHATSAPP_CONFIG.businessNumber di script.js belum diisi. Berikut pratinjau pesan yang siap dikirim ke Admin:';

    const preview = document.createElement('pre');
    preview.className = 'booking-preview';
    preview.textContent = previewMessage;

    bookingNotice.appendChild(title);
    bookingNotice.appendChild(desc);
    bookingNotice.appendChild(preview);
    bookingNotice.hidden = false;
  }

  function hideNotice() {
    if (!bookingNotice) return;
    bookingNotice.hidden = true;
    bookingNotice.innerHTML = '';
  }

  function renderMapsSection() {
    if (!mapsContainer) return;
    const url = (SITE_CONFIG.mapsEmbedUrl || '').trim();
    mapsContainer.innerHTML = '';

    if (url) {
      const iframe = document.createElement('iframe');
      iframe.className = 'maps-iframe';
      iframe.src = url;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.title = `Peta Lokasi ${SITE_CONFIG.brandName}`;
      mapsContainer.appendChild(iframe);
      return;
    }

    const placeholder = document.createElement('div');
    placeholder.className = 'maps-placeholder';
    placeholder.innerHTML = `
      <div class="maps-placeholder-icon" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      </div>
      <h3 class="maps-placeholder-title">Peta Lokasi Belum Dikonfigurasi</h3>
      <p class="maps-placeholder-text">
        Area peta ini siap menampilkan lokasi resmi bisnis Anda melalui Google Maps.
        Silakan isi URL embed pada <code>SITE_CONFIG.mapsEmbedUrl</code> di file <code>script.js</code>.
      </p>
    `;
    mapsContainer.appendChild(placeholder);
  }
});
