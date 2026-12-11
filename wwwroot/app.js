(function () {
  "use strict";

  const STORAGE_KEY = "hvoja_ples_samara_bookings_v1";
  const DAY_USE_SLOTS = ["10:00 — 14:00", "15:00 — 19:00", "19:30 — 23:30"];
  const OVERNIGHT_ARRIVAL_SLOTS = [
    "15:00 (стандартный)",
    "18:00 (вечерний)",
    "20:30 (поздний заезд)"
  ];

  const STATIC_CABINS = [
    {
      id: "aframe-pine",
      code: "ДОМ 01",
      category: "couples",
      categoryLabel: "Для двоих",
      badge: "Уют с камином",
      title: "А-фрейм «Хвоя» в сосновом бору",
      description:
        "Двухуровневый треугольный дом с панорамным фасадом в вековые сосны, живым дровяным камином, спальней на антресоли и приватной террасой.",
      zone: "Тихий сосновый квартал",
      capacity: 2,
      maxGuests: 3,
      areaSqm: 48,
      priceRub: 7500,
      isDayUse: false,
      features: ["Дровяной камин", "Второй свет", "Терраса в соснах", "Полноценная кухня"]
    },
    {
      id: "sphere-volga",
      code: "СФЕРА 02",
      category: "couples",
      categoryLabel: "Для двоих",
      badge: "1-я линия воды",
      title: "Панорамная гео-сфера «Плёс»",
      description:
        "Утеплённая всесезонная сфера у самой кромки Волги с обзором 180° на Жигулёвские ворота, кинопроектором и деревянной палубой с шезлонгами.",
      zone: "Береговая линия Волги",
      capacity: 2,
      maxGuests: 2,
      areaSqm: 38,
      priceRub: 6800,
      isDayUse: false,
      features: ["Панорама на Волгу", "Кинопроектор", "Тёплый пол", "Приватная палуба"]
    },
    {
      id: "barnhouse-zhiguli",
      code: "БАРН 03",
      category: "family",
      categoryLabel: "Семейные коттеджи",
      badge: "Хит сезона",
      title: "Барнхаус «Жигули» с сауной",
      description:
        "Просторный скандинавский дом с двумя отдельными спальнями, собственной финской сауной из ольхи, гриль-зоной и видом на горы.",
      zone: "1-я линия · Вид на Жигули",
      capacity: 4,
      maxGuests: 5,
      areaSqm: 68,
      priceRub: 10900,
      isDayUse: false,
      features: ["2 спальни", "Финская сауна", "Гриль Weber", "Вид на горы"]
    },
    {
      id: "chalet-furako",
      code: "ШАЛЕ 04",
      category: "family",
      categoryLabel: "Семейные коттеджи",
      badge: "Своя купель 40°C",
      title: "Шале «Кедр» с горячей купелью фурако",
      description:
        "Уединённое лесное шале из клееного бруса с индивидуальной подогреваемой купелью под открытым небом, камином и просторной гостиной.",
      zone: "Хвойная поляна",
      capacity: 4,
      maxGuests: 6,
      areaSqm: 76,
      priceRub: 13800,
      isDayUse: false,
      features: ["Частная купель 40°C", "Камин на дровах", "2 спальни", "Видовая веранда"]
    },
    {
      id: "residence-volga",
      code: "ВИЛЛА 05",
      category: "company",
      categoryLabel: "Для компании",
      badge: "До 8 гостей",
      title: "Резиденция «Волжский мыс»",
      description:
        "Большой авторский коттедж на приватном участке у воды: три спальни, шестиметровые окна, парная, костровая чаша и выход к пирсу.",
      zone: "Приватный мыс у пирса",
      capacity: 6,
      maxGuests: 8,
      areaSqm: 118,
      priceRub: 18500,
      isDayUse: false,
      features: ["3 спальни", "Сауна с панорамой", "Костровая зона", "Свой спуск к воде"]
    },
    {
      id: "banya-chan-retreat",
      code: "СПА 06",
      category: "spa",
      categoryLabel: "Баня и чан",
      badge: "Без ночёвки · 4 часа",
      title: "Банный дом на дровах + сибирский чан",
      description:
        "Четырёхчасовой банный ритуал на берегу Волги: парная из кедра и липы, горячий чан с пихтовыми ветвями и грейпфрутом, травяной чай из самовара.",
      zone: "Берег у пирса",
      capacity: 6,
      maxGuests: 6,
      areaSqm: 56,
      priceRub: 8400,
      isDayUse: true,
      features: ["Парная на берёзовых дровах", "Чан с пихтой", "Самовар и мёд", "Купель на пирсе"]
    }
  ];

  const STATIC_ADDONS = [
    {
      id: "hot-tub-fir",
      title: "Растопка сибирского чана с пихтой и цитрусами",
      subtitle: "К назначенному вечеру · единовременно",
      priceRub: 3500,
      perNight: false
    },
    {
      id: "farm-breakfast",
      title: "Фермерские завтраки в корзине к дверям домика",
      subtitle: "На всех гостей · за каждые сутки",
      priceRub: 1800,
      perNight: true
    },
    {
      id: "bbq-firewood",
      title: "Гриль-сет: угли, розжиг, решётка и вязанка берёзовых дров",
      subtitle: "Готовый набор на террасе · единовременно",
      priceRub: 1400,
      perNight: false
    },
    {
      id: "pet-stay",
      title: "Проживание с питомцем (лежанка и миски в домике)",
      subtitle: "Dog-friendly сервис · единовременно",
      priceRub: 1000,
      perNight: false
    }
  ];

  const state = {
    staticMode: false,
    cabins: [],
    addons: [],
    dates: [],
    showcaseCategory: "all",
    selectedCabinId: "",
    selectedCheckIn: "",
    nights: 2,
    selectedSlot: "",
    guestsCount: 2,
    selectedAddonIds: [],
    availabilityDays: [],
    myBookings: [],
    isSubmitting: false
  };

  const els = {
    cabinFilterBar: document.getElementById("cabinFilterBar"),
    cabinsShowcaseGrid: document.getElementById("cabinsShowcaseGrid"),
    bookingCabinsGrid: document.getElementById("bookingCabinsGrid"),
    bookingDatesStrip: document.getElementById("bookingDatesStrip"),
    nightsParamBlock: document.getElementById("nightsParamBlock"),
    nightsPillsRow: document.getElementById("nightsPillsRow"),
    slotParamLabel: document.getElementById("slotParamLabel"),
    arrivalSlotsRow: document.getElementById("arrivalSlotsRow"),
    guestsParamLabel: document.getElementById("guestsParamLabel"),
    guestsPillsRow: document.getElementById("guestsPillsRow"),
    rangeConflictNotice: document.getElementById("rangeConflictNotice"),
    bookingAddonsGrid: document.getElementById("bookingAddonsGrid"),
    bookingForm: document.getElementById("bookingForm"),
    clientNameInput: document.getElementById("clientNameInput"),
    clientPhoneInput: document.getElementById("clientPhoneInput"),
    clientCommentInput: document.getElementById("clientCommentInput"),
    bookingErrorBox: document.getElementById("bookingErrorBox"),
    submitBookingBtn: document.getElementById("submitBookingBtn"),
    sumCabinTitle: document.getElementById("sumCabinTitle"),
    sumCabinZone: document.getElementById("sumCabinZone"),
    sumInTitle: document.getElementById("sumInTitle"),
    sumCheckIn: document.getElementById("sumCheckIn"),
    sumSlotTime: document.getElementById("sumSlotTime"),
    sumOutTitle: document.getElementById("sumOutTitle"),
    sumCheckOut: document.getElementById("sumCheckOut"),
    sumOutTime: document.getElementById("sumOutTime"),
    sumGuestsAndNights: document.getElementById("sumGuestsAndNights"),
    sumBasePrice: document.getElementById("sumBasePrice"),
    sumAddonsPrice: document.getElementById("sumAddonsPrice"),
    sumAddonsTags: document.getElementById("sumAddonsTags"),
    sumTotalPrice: document.getElementById("sumTotalPrice"),
    bookingConfigurator: document.getElementById("bookingConfigurator"),
    bookingSuccessPanel: document.getElementById("bookingSuccessPanel"),
    confirmedCode: document.getElementById("confirmedCode"),
    confirmedDetailsGrid: document.getElementById("confirmedDetailsGrid"),
    newBookingResetBtn: document.getElementById("newBookingResetBtn"),
    viewAllBookingsFromTicketBtn: document.getElementById("viewAllBookingsFromTicketBtn"),
    openBookingsDrawerBtn: document.getElementById("openBookingsDrawerBtn"),
    closeBookingsDrawerBtn: document.getElementById("closeBookingsDrawerBtn"),
    bookingsDrawerBackdrop: document.getElementById("bookingsDrawerBackdrop"),
    bookingsDrawer: document.getElementById("bookingsDrawer"),
    bookingsDrawerList: document.getElementById("bookingsDrawerList"),
    drawerGoBookBtn: document.getElementById("drawerGoBookBtn"),
    myBookingsCount: document.getElementById("myBookingsCount")
  };

  function formatRub(amount) {
    return Number(amount || 0).toLocaleString("ru-RU") + " ₽";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNightsWord(n) {
    if (n === 1) return "1 ночь";
    if (n >= 2 && n <= 4) return n + " ночи";
    return n + " ночей";
  }

  function formatGuestsWord(g) {
    if (g === 1) return "1 гость";
    if (g >= 2 && g <= 4) return g + " гостя";
    return g + " гостей";
  }

  function getRussianMonthGenitive(m1) {
    const months = [
      "",
      "января",
      "февраля",
      "марта",
      "апреля",
      "мая",
      "июня",
      "июля",
      "августа",
      "сентября",
      "октября",
      "ноября",
      "декабря"
    ];
    return months[m1] || "";
  }

  function formatRussianDate(dateObj) {
    const days = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
    return (
      dateObj.getDate() +
      " " +
      getRussianMonthGenitive(dateObj.getMonth() + 1) +
      " (" +
      days[dateObj.getDay()] +
      ")"
    );
  }

  function toIsoDate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function parseIsoDate(iso) {
    const parts = String(iso || "").split("-");
    if (parts.length !== 3) return null;
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    const d = parseInt(parts[2], 10);
    if (isNaN(y) || isNaN(m) || isNaN(d)) return null;
    return new Date(y, m - 1, d);
  }

  function addDaysIso(iso, daysToAdd) {
    const d = parseIsoDate(iso);
    if (!d) return "";
    const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + daysToAdd);
    return toIsoDate(next);
  }

  // Векторные архитектурные мини-иллюстрации типов домов
  function getCabinSilhouetteSvg(cabinId) {
    if (cabinId === "aframe-pine") {
      return (
        '<svg viewBox="0 0 96 68" class="cabin-icon-svg" fill="none">' +
        '<path d="M48 10L20 56H76L48 10Z" stroke="#E9F2EC" stroke-width="2"/>' +
        '<path d="M48 22L31 52H65L48 22Z" fill="#E3934F" opacity="0.85"/>' +
        '<line x1="12" y1="56" x2="84" y2="56" stroke="#9AB8A6" stroke-width="1.5"/>' +
        "</svg>"
      );
    }
    if (cabinId === "sphere-volga") {
      return (
        '<svg viewBox="0 0 96 68" class="cabin-icon-svg" fill="none">' +
        '<path d="M22 52A26 26 0 0 1 74 52Z" stroke="#E9F2EC" stroke-width="2"/>' +
        '<path d="M32 52A16 18 0 0 1 64 52Z" fill="#E3934F" opacity="0.82"/>' +
        '<line x1="14" y1="52" x2="82" y2="52" stroke="#9AB8A6" stroke-width="1.5"/>' +
        '<line x1="24" y1="58" x2="72" y2="58" stroke="#6E9480" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        "</svg>"
      );
    }
    if (cabinId === "barnhouse-zhiguli") {
      return (
        '<svg viewBox="0 0 96 68" class="cabin-icon-svg" fill="none">' +
        '<path d="M20 32L48 14L76 32V56H20V32Z" stroke="#E9F2EC" stroke-width="2"/>' +
        '<rect x="30" y="32" width="16" height="20" fill="#E3934F" opacity="0.85"/>' +
        '<rect x="52" y="36" width="14" height="12" stroke="#E9F2EC" stroke-width="1.5"/>' +
        "</svg>"
      );
    }
    if (cabinId === "chalet-furako") {
      return (
        '<svg viewBox="0 0 96 68" class="cabin-icon-svg" fill="none">' +
        '<path d="M12 34L42 16L72 34" stroke="#E9F2EC" stroke-width="2"/>' +
        '<rect x="18" y="32" width="48" height="24" stroke="#E9F2EC" stroke-width="1.8"/>' +
        '<rect x="26" y="38" width="16" height="14" fill="#E3934F" opacity="0.85"/>' +
        '<rect x="72" y="44" width="16" height="12" rx="2" fill="#E3934F" opacity="0.75"/>' +
        '<path d="M77 40C77 36 80 36 80 32M83 40C83 36 86 36 86 32" stroke="#E9F2EC" stroke-width="1.3"/>' +
        "</svg>"
      );
    }
    if (cabinId === "banya-chan-retreat") {
      return (
        '<svg viewBox="0 0 96 68" class="cabin-icon-svg" fill="none">' +
        '<path d="M26 42C26 52 36 56 48 56C60 56 70 52 70 42H26Z" fill="#E3934F" opacity="0.88"/>' +
        '<line x1="20" y1="42" x2="76" y2="42" stroke="#E9F2EC" stroke-width="2"/>' +
        '<path d="M38 34C38 28 42 28 42 22M48 34C48 28 52 28 52 22M58 34C58 28 62 28 62 22" stroke="#E9F2EC" stroke-width="1.6" stroke-linecap="round"/>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 96 68" class="cabin-icon-svg" fill="none">' +
      '<path d="M14 34L36 16L58 34V56H14V34Z" stroke="#E9F2EC" stroke-width="2"/>' +
      '<path d="M52 38L68 24L84 38V56H52" stroke="#E9F2EC" stroke-width="1.8"/>' +
      '<rect x="24" y="36" width="22" height="16" fill="#E3934F" opacity="0.85"/>' +
      "</svg>"
    );
  }

  // ---- Автономный локальный движок (для бесплатного статического хостинга и file://) ----
  function buildLocalCalendar(daysCount) {
    const shortDays = ["ВС", "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const list = [];
    for (let i = 0; i < daysCount; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      const dow = d.getDay();
      list.push({
        date: toIsoDate(d),
        dayShort: shortDays[dow],
        dayNumber: String(d.getDate()).padStart(2, "0"),
        monthLabel: getRussianMonthGenitive(d.getMonth() + 1),
        fullLabel: formatRussianDate(d),
        isToday: i === 0,
        isTomorrow: i === 1,
        isWeekend: dow === 0 || dow === 5 || dow === 6,
        dayOfWeek: dow
      });
    }
    return list;
  }

  function loadLocalBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      // ignore storage error
    }

    const seeded = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    function seedStay(cabinId, offsetDays, nights, guest) {
      const cabin = STATIC_CABINS.find(function (c) {
        return c.id === cabinId;
      });
      if (!cabin) return;
      const inD = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offsetDays);
      const outD = new Date(inD.getFullYear(), inD.getMonth(), inD.getDate() + nights);
      seeded.push({
        id: "PL-" + Math.floor(1100 + Math.random() * 8800),
        cabinId: cabin.id,
        cabinTitle: cabin.title,
        zone: cabin.zone,
        isDayUse: false,
        checkInDate: toIsoDate(inD),
        checkOutDate: toIsoDate(outD),
        checkInLabel: formatRussianDate(inD),
        checkOutLabel: formatRussianDate(outD),
        nights: nights,
        arrivalSlot: "15:00 (стандартный)",
        guestsCount: cabin.capacity,
        addonTitles: [],
        totalRub: cabin.priceRub * nights,
        clientName: guest,
        clientPhone: "+7 (846) 255-00-00",
        comment: "",
        createdAt: "",
        isSeed: true
      });
    }

    seedStay("aframe-pine", 2, 2, "Максим и Алина");
    seedStay("barnhouse-zhiguli", 1, 2, "Семья Ковалёвых");
    seedStay("chalet-furako", 4, 2, "Дмитрий Н.");
    seedStay("sphere-volga", 3, 1, "Екатерина Л.");

    const banya = STATIC_CABINS.find(function (c) {
      return c.id === "banya-chan-retreat";
    });
    if (banya) {
      seeded.push({
        id: "PL-" + Math.floor(1100 + Math.random() * 8800),
        cabinId: banya.id,
        cabinTitle: banya.title,
        zone: banya.zone,
        isDayUse: true,
        checkInDate: toIsoDate(today),
        checkOutDate: toIsoDate(today),
        checkInLabel: formatRussianDate(today),
        checkOutLabel: formatRussianDate(today),
        nights: 1,
        arrivalSlot: "15:00 — 19:00",
        guestsCount: 4,
        addonTitles: [],
        totalRub: banya.priceRub,
        clientName: "Игорь С.",
        clientPhone: "+7 (846) 241-90-15",
        comment: "",
        createdAt: "",
        isSeed: true
      });
    }

    saveLocalBookings(seeded);
    return seeded;
  }

  function saveLocalBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      // ignore write error
    }
  }

  function isLocalCabinRangeFree(bookings, cabinId, reqStartIso, reqEndIso) {
    return !bookings.some(function (b) {
      if (b.cabinId !== cabinId || b.isDayUse) return false;
      return reqStartIso < b.checkOutDate && reqEndIso > b.checkInDate;
    });
  }

  function localGetCatalog() {
    return {
      ok: true,
      cabins: STATIC_CABINS,
      addons: STATIC_ADDONS,
      dates: buildLocalCalendar(14),
      dayUseSlots: DAY_USE_SLOTS
    };
  }

  function localGetAvailability(cabinId) {
    const cabin =
      STATIC_CABINS.find(function (c) {
        return c.id === cabinId;
      }) || STATIC_CABINS[0];
    const cal = buildLocalCalendar(14);
    const bookings = loadLocalBookings();

    const days = cal.map(function (day) {
      if (cabin.isDayUse) {
        const freeSlots = DAY_USE_SLOTS.filter(function (slot) {
          return !bookings.some(function (b) {
            return (
              b.cabinId === cabin.id &&
              b.isDayUse &&
              b.checkInDate === day.date &&
              b.arrivalSlot === slot
            );
          });
        });
        return {
          date: day.date,
          available: freeSlots.length > 0,
          freeSlots: freeSlots
        };
      }
      const nextDayIso = addDaysIso(day.date, 1);
      const freeNight = isLocalCabinRangeFree(bookings, cabin.id, day.date, nextDayIso);
      return {
        date: day.date,
        available: freeNight,
        freeSlots: freeNight ? OVERNIGHT_ARRIVAL_SLOTS.slice() : []
      };
    });

    return {
      ok: true,
      cabinId: cabin.id,
      isDayUse: cabin.isDayUse,
      days: days
    };
  }

  function localGetMyBookings() {
    const all = loadLocalBookings();
    const mine = all
      .filter(function (b) {
        return !b.isSeed;
      })
      .sort(function (a, b) {
        return a.checkInDate < b.checkInDate ? -1 : a.checkInDate > b.checkInDate ? 1 : 0;
      });
    return { ok: true, bookings: mine };
  }

  function localCreateBooking(payload) {
    const cabin = STATIC_CABINS.find(function (c) {
      return c.id === payload.cabinId;
    });
    if (!cabin) return { ok: false, error: "Выберите домик или банный комплекс." };

    const inD = parseIsoDate(payload.checkInDate);
    if (!inD) return { ok: false, error: "Выберите дату заезда." };

    const nights = cabin.isDayUse ? 1 : Math.max(1, Math.min(7, Number(payload.nights) || 1));
    const outD = cabin.isDayUse
      ? inD
      : new Date(inD.getFullYear(), inD.getMonth(), inD.getDate() + nights);

    const guests = Math.max(1, Number(payload.guestsCount) || 1);
    if (guests > cabin.maxGuests) {
      return { ok: false, error: "Превышена максимальная вместимость выбранного домика." };
    }

    const clientName = String(payload.clientName || "").trim();
    const clientPhone = String(payload.clientPhone || "").trim();
    if (clientName.length < 2) return { ok: false, error: "Укажите ваше имя (минимум 2 символа)." };
    if (clientPhone.replace(/\D/g, "").length < 10) {
      return { ok: false, error: "Укажите корректный контактный номер телефона." };
    }

    const bookings = loadLocalBookings();
    const checkInStr = toIsoDate(inD);
    const checkOutStr = toIsoDate(outD);
    const slot =
      String(payload.arrivalSlot || "").trim() ||
      (cabin.isDayUse ? DAY_USE_SLOTS[0] : OVERNIGHT_ARRIVAL_SLOTS[0]);

    if (cabin.isDayUse) {
      const busy = bookings.some(function (b) {
        return b.cabinId === cabin.id && b.isDayUse && b.checkInDate === checkInStr && b.arrivalSlot === slot;
      });
      if (busy) {
        return { ok: false, error: "Этот сеанс банного комплекса уже занят. Выберите другое время." };
      }
    } else if (!isLocalCabinRangeFree(bookings, cabin.id, checkInStr, checkOutStr)) {
      return {
        ok: false,
        error: "На выбранный период домик уже занят. Уменьшите количество ночей или выберите другие даты."
      };
    }

    const chosenAddonTitles = [];
    let addonsCost = 0;
    (payload.addonIds || []).forEach(function (aId) {
      const addon = STATIC_ADDONS.find(function (a) {
        return a.id === aId;
      });
      if (addon) {
        chosenAddonTitles.push(addon.title);
        addonsCost += addon.perNight ? addon.priceRub * nights : addon.priceRub;
      }
    });

    let newId = "";
    do {
      newId = "PL-" + Math.floor(1000 + Math.random() * 9000);
    } while (
      bookings.some(function (b) {
        return b.id === newId;
      })
    );

    const baseCost = cabin.isDayUse ? cabin.priceRub : cabin.priceRub * nights;
    const record = {
      id: newId,
      cabinId: cabin.id,
      cabinTitle: cabin.title,
      zone: cabin.zone,
      isDayUse: cabin.isDayUse,
      checkInDate: checkInStr,
      checkOutDate: checkOutStr,
      checkInLabel: formatRussianDate(inD),
      checkOutLabel: formatRussianDate(outD),
      nights: nights,
      arrivalSlot: slot,
      guestsCount: guests,
      addonTitles: chosenAddonTitles,
      totalRub: baseCost + addonsCost,
      clientName: clientName,
      clientPhone: clientPhone,
      comment: String(payload.comment || "").trim().slice(0, 300),
      createdAt: new Date().toLocaleString("ru-RU"),
      isSeed: false
    };

    bookings.push(record);
    saveLocalBookings(bookings);
    return { ok: true, booking: record };
  }

  function localDeleteBooking(id) {
    const bookings = loadLocalBookings();
    const idx = bookings.findIndex(function (b) {
      return String(b.id).toUpperCase() === String(id).trim().toUpperCase();
    });
    if (idx === -1) return { ok: false, error: "Бронь не найдена." };
    bookings.splice(idx, 1);
    saveLocalBookings(bookings);
    return { ok: true, cancelledId: id };
  }

  // ---- Инициализация и связь с HTTP API / автономным режимом ----
  async function fetchCatalogWithFallback() {
    if (window.location.protocol === "file:") {
      state.staticMode = true;
      return localGetCatalog();
    }
    try {
      const res = await fetch("./api/catalog");
      const ct = res.headers.get("content-type") || "";
      if (!res.ok || ct.indexOf("application/json") === -1) {
        state.staticMode = true;
        return localGetCatalog();
      }
      const data = await res.json();
      if (data && data.ok) {
        state.staticMode = false;
        return data;
      }
    } catch (err) {
      // Статический хостинг — включаем автономный режим
    }
    state.staticMode = true;
    return localGetCatalog();
  }

  function getSelectedCabin() {
    return (
      state.cabins.find(function (c) {
        return c.id === state.selectedCabinId;
      }) || state.cabins[0]
    );
  }

  async function init() {
    bindStaticEvents();
    const data = await fetchCatalogWithFallback();

    state.cabins = data.cabins || [];
    state.addons = data.addons || [];
    state.dates = data.dates || [];

    if (state.cabins.length > 0) {
      state.selectedCabinId = state.cabins[0].id;
      state.guestsCount = Math.min(2, state.cabins[0].capacity);
    }
    if (state.dates.length > 0) {
      state.selectedCheckIn = state.dates[0].date;
    }

    renderCabinsShowcase();
    renderBookingCabins();
    renderBookingAddons();

    await Promise.all([loadAvailability(), loadMyBookings()]);
  }

  function bindStaticEvents() {
    els.cabinFilterBar.addEventListener("click", function (e) {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.showcaseCategory = btn.getAttribute("data-category") || "all";
      Array.from(els.cabinFilterBar.querySelectorAll(".filter-pill")).forEach(function (p) {
        p.classList.toggle("is-active", p === btn);
      });
      renderCabinsShowcase();
    });

    els.nightsPillsRow.addEventListener("click", function (e) {
      const pill = e.target.closest(".choice-pill");
      if (!pill || pill.disabled) return;
      state.nights = parseInt(pill.getAttribute("data-nights"), 10) || 1;
      hideError();
      renderCalendarAndParams();
      updateReceipt();
    });

    els.clientPhoneInput.addEventListener("input", handlePhoneInput);
    els.clientPhoneInput.addEventListener("focus", function () {
      if (!els.clientPhoneInput.value.trim()) {
        els.clientPhoneInput.value = "+7 (";
      }
    });

    els.bookingForm.addEventListener("submit", handleBookingSubmit);

    els.newBookingResetBtn.addEventListener("click", function () {
      els.bookingSuccessPanel.classList.add("is-hidden");
      els.bookingConfigurator.classList.remove("is-hidden");
      els.clientCommentInput.value = "";
      state.selectedAddonIds = [];
      renderBookingAddons();
      loadAvailability();
    });

    els.viewAllBookingsFromTicketBtn.addEventListener("click", openDrawer);
    els.openBookingsDrawerBtn.addEventListener("click", openDrawer);
    els.closeBookingsDrawerBtn.addEventListener("click", closeDrawer);
    els.bookingsDrawerBackdrop.addEventListener("click", closeDrawer);
    els.drawerGoBookBtn.addEventListener("click", function () {
      closeDrawer();
      const target = document.getElementById("booking");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDrawer();
    });
  }

  function handlePhoneInput(e) {
    let digits = e.target.value.replace(/\D/g, "");
    if (!digits) {
      e.target.value = "";
      return;
    }
    if (digits[0] === "8") digits = "7" + digits.slice(1);
    else if (digits[0] !== "7") digits = "7" + digits;
    digits = digits.slice(0, 11);

    let formatted = "+7";
    if (digits.length > 1) formatted += " (" + digits.slice(1, 4);
    if (digits.length >= 5) formatted += ") " + digits.slice(4, 7);
    if (digits.length >= 8) formatted += "-" + digits.slice(7, 9);
    if (digits.length >= 10) formatted += "-" + digits.slice(9, 11);
    e.target.value = formatted;
  }

  // Витрина домиков
  function renderCabinsShowcase() {
    const filtered = state.cabins.filter(function (c) {
      return state.showcaseCategory === "all" || c.category === state.showcaseCategory;
    });

    els.cabinsShowcaseGrid.innerHTML = filtered
      .map(function (c) {
        const unitLabel = c.isDayUse ? "за сеанс 4 часа" : "за сутки проживания";
        const guestsLabel =
          c.maxGuests > c.capacity
            ? "до " + c.capacity + " (макс. " + c.maxGuests + ") гостей"
            : "до " + c.capacity + " гостей";

        const featHtml = (c.features || [])
          .map(function (f) {
            return '<span class="feat-tag">' + escapeHtml(f) + "</span>";
          })
          .join("");

        return (
          '<article class="cabin-card">' +
          "<div>" +
          '<div class="cabin-visual-top">' +
          '<span class="cabin-badge-pill">' + escapeHtml(c.badge) + "</span>" +
          '<span class="cabin-code-pill">' + escapeHtml(c.code) + "</span>" +
          '<span class="cabin-zone-caption">' + escapeHtml(c.zone) + "</span>" +
          getCabinSilhouetteSvg(c.id) +
          "</div>" +
          '<div class="cabin-body">' +
          '<div class="cabin-specs-row">' +
          '<span class="spec-chip">' + escapeHtml(guestsLabel) + "</span>" +
          '<span class="spec-chip">' + c.areaSqm + " м²</span>" +
          "</div>" +
          '<h3 class="cabin-title">' + escapeHtml(c.title) + "</h3>" +
          '<p class="cabin-desc">' + escapeHtml(c.description) + "</p>" +
          '<div class="cabin-features">' + featHtml + "</div>" +
          "</div>" +
          "</div>" +
          '<div class="cabin-foot">' +
          '<div class="cabin-price-block">' +
          '<span class="cabin-price-val">' + formatRub(c.priceRub) + "</span>" +
          '<span class="cabin-price-unit">' + unitLabel + "</span>" +
          "</div>" +
          '<button type="button" class="btn btn-forest btn-sm js-choose-cabin" data-cabin-id="' +
          escapeHtml(c.id) +
          '">Выбрать даты →</button>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    Array.from(els.cabinsShowcaseGrid.querySelectorAll(".js-choose-cabin")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectCabin(btn.getAttribute("data-cabin-id"), true);
      });
    });
  }

  // Шаг 1: Выбор дома в форме бронирования
  function renderBookingCabins() {
    els.bookingCabinsGrid.innerHTML = state.cabins
      .map(function (c) {
        const selected = c.id === state.selectedCabinId;
        const unit = c.isDayUse ? " / 4 ч" : " / сут.";
        return (
          '<button type="button" class="cabin-pick-btn' +
          (selected ? " is-selected" : "") +
          '" data-cabin-id="' +
          escapeHtml(c.id) +
          '">' +
          '<div class="cpb-top">' +
          '<span class="cpb-code">' + escapeHtml(c.code) + " · " + escapeHtml(c.categoryLabel) + "</span>" +
          '<span class="cpb-check">' + (selected ? "● Выбрано" : "○") + "</span>" +
          "</div>" +
          '<div class="cpb-title">' + escapeHtml(c.title) + "</div>" +
          '<div class="cpb-meta">' +
          "<span>до " + c.maxGuests + " гостей · " + c.areaSqm + " м²</span>" +
          '<span class="cpb-price">' + formatRub(c.priceRub) + unit + "</span>" +
          "</div>" +
          "</button>"
        );
      })
      .join("");

    Array.from(els.bookingCabinsGrid.querySelectorAll(".cabin-pick-btn")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectCabin(btn.getAttribute("data-cabin-id"), false);
      });
    });
  }

  function selectCabin(cabinId, scrollToBooking) {
    if (!cabinId) return;
    const cabin = state.cabins.find(function (c) {
      return c.id === cabinId;
    });
    if (!cabin) return;

    state.selectedCabinId = cabin.id;
    if (state.guestsCount > cabin.maxGuests) {
      state.guestsCount = cabin.capacity;
    }
    els.bookingSuccessPanel.classList.add("is-hidden");
    els.bookingConfigurator.classList.remove("is-hidden");

    renderBookingCabins();
    loadAvailability();

    if (scrollToBooking) {
      const target = document.getElementById("booking");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  }

  // Шаг 3: Дополнения
  function renderBookingAddons() {
    els.bookingAddonsGrid.innerHTML = state.addons
      .map(function (a) {
        const selected = state.selectedAddonIds.indexOf(a.id) !== -1;
        return (
          '<button type="button" class="addon-card' +
          (selected ? " is-selected" : "") +
          '" data-addon-id="' +
          escapeHtml(a.id) +
          '">' +
          '<div class="addon-title">' + (selected ? "✓ " : "+ ") + escapeHtml(a.title) + "</div>" +
          '<div class="addon-bottom">' +
          "<span>" + escapeHtml(a.subtitle) + "</span>" +
          '<span class="addon-price">+' + formatRub(a.priceRub) + (a.perNight ? "/сут" : "") + "</span>" +
          "</div>" +
          "</button>"
        );
      })
      .join("");

    Array.from(els.bookingAddonsGrid.querySelectorAll(".addon-card")).forEach(function (card) {
      card.addEventListener("click", function () {
        const id = card.getAttribute("data-addon-id");
        const idx = state.selectedAddonIds.indexOf(id);
        if (idx === -1) state.selectedAddonIds.push(id);
        else state.selectedAddonIds.splice(idx, 1);
        renderBookingAddons();
        updateReceipt();
      });
    });
  }

  async function loadAvailability() {
    const cabin = getSelectedCabin();
    if (!cabin) return;
    hideError();

    let data;
    if (state.staticMode) {
      data = localGetAvailability(cabin.id);
    } else {
      try {
        const res = await fetch("./api/availability?cabinId=" + encodeURIComponent(cabin.id));
        data = await res.json();
      } catch (err) {
        state.staticMode = true;
        data = localGetAvailability(cabin.id);
      }
    }

    state.availabilityDays = (data && data.days) || [];

    // Если текущая выбранная дата занята — выбираем ближайшую свободную дату
    const curAvail = getDayAvailability(state.selectedCheckIn);
    if (!curAvail || !curAvail.available) {
      const firstFree = state.availabilityDays.find(function (d) {
        return d.available;
      });
      state.selectedCheckIn = firstFree ? firstFree.date : "";
    }

    renderCalendarAndParams();
    updateReceipt();
  }

  function getDayAvailability(dateStr) {
    return state.availabilityDays.find(function (d) {
      return d.date === dateStr;
    });
  }

  function getMaxContiguousNights(startDateStr) {
    if (!startDateStr) return 0;
    let maxN = 0;
    for (let i = 0; i < 5; i++) {
      const checkIso = addDaysIso(startDateStr, i);
      const dayInfo = getDayAvailability(checkIso);
      // Если день выходит за пределы 14-дневной сетки, считаем его свободным для завершения брони
      if (dayInfo && !dayInfo.available) {
        break;
      }
      maxN++;
    }
    return maxN;
  }

  function renderCalendarAndParams() {
    const cabin = getSelectedCabin();
    if (!cabin) return;

    let maxNightsFromCheckIn = 5;
    if (!cabin.isDayUse && state.selectedCheckIn) {
      maxNightsFromCheckIn = getMaxContiguousNights(state.selectedCheckIn);
      if (maxNightsFromCheckIn > 0 && state.nights > maxNightsFromCheckIn) {
        state.nights = maxNightsFromCheckIn;
        els.rangeConflictNotice.textContent =
          "Длительность скорректирована до " +
          formatNightsWord(state.nights) +
          ", так как следующие сутки уже забронированы.";
        els.rangeConflictNotice.classList.remove("is-hidden");
      } else {
        els.rangeConflictNotice.classList.add("is-hidden");
      }
    } else {
      els.rangeConflictNotice.classList.add("is-hidden");
    }

    // Подсветка выбранного периода на календаре
    const stayDates = [];
    if (state.selectedCheckIn) {
      const count = cabin.isDayUse ? 1 : state.nights;
      for (let i = 1; i < count; i++) {
        stayDates.push(addDaysIso(state.selectedCheckIn, i));
      }
    }

    els.bookingDatesStrip.innerHTML = state.dates
      .map(function (d) {
        const availObj = getDayAvailability(d.date);
        const isFree = availObj ? availObj.available : false;
        const isCheckIn = isFree && d.date === state.selectedCheckIn;
        const isInStay = !cabin.isDayUse && stayDates.indexOf(d.date) !== -1;
        const subTag = !isFree
          ? "занято"
          : isCheckIn
          ? "заезд"
          : isInStay
          ? "отдых"
          : d.isToday
          ? "сегодня"
          : d.monthLabel;

        return (
          '<button type="button" class="cal-day-btn' +
          (d.isWeekend ? " is-weekend" : "") +
          (isCheckIn ? " is-checkin" : "") +
          (isInStay ? " is-in-stay" : "") +
          '" data-date="' +
          escapeHtml(d.date) +
          '" ' +
          (isFree ? "" : "disabled") +
          ">" +
          '<span class="cal-dow">' + escapeHtml(d.dayShort) + "</span>" +
          '<span class="cal-num">' + escapeHtml(d.dayNumber) + "</span>" +
          '<span class="cal-sub">' + escapeHtml(subTag) + "</span>" +
          "</button>"
        );
      })
      .join("");

    Array.from(els.bookingDatesStrip.querySelectorAll(".cal-day-btn")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        state.selectedCheckIn = btn.getAttribute("data-date") || "";
        hideError();
        renderCalendarAndParams();
        updateReceipt();
      });
    });

    // Переключатель ночей
    if (cabin.isDayUse) {
      els.nightsParamBlock.classList.add("is-hidden");
      els.slotParamLabel.textContent = "СЕАНС БАННОГО КОМПЛЕКСА (4 ЧАСА)";
    } else {
      els.nightsParamBlock.classList.remove("is-hidden");
      els.slotParamLabel.textContent = "ВРЕМЯ ЗАЕЗДА (SAMT, UTC+4)";
      Array.from(els.nightsPillsRow.querySelectorAll(".choice-pill")).forEach(function (pill) {
        const n = parseInt(pill.getAttribute("data-nights"), 10);
        pill.disabled = n > maxNightsFromCheckIn;
        pill.classList.toggle("is-active", n === state.nights);
      });
    }

    // Слоты времени заезда / банного сеанса
    const curDayAvail = getDayAvailability(state.selectedCheckIn);
    const possibleSlots = cabin.isDayUse ? DAY_USE_SLOTS : OVERNIGHT_ARRIVAL_SLOTS;
    const freeSlots = (curDayAvail && curDayAvail.freeSlots) || [];

    if (freeSlots.indexOf(state.selectedSlot) === -1) {
      state.selectedSlot = freeSlots[0] || "";
    }

    els.arrivalSlotsRow.innerHTML = possibleSlots
      .map(function (slot) {
        const isFreeSlot = freeSlots.indexOf(slot) !== -1;
        const isSelected = isFreeSlot && slot === state.selectedSlot;
        return (
          '<button type="button" class="choice-pill' +
          (isSelected ? " is-active" : "") +
          '" data-slot="' +
          escapeHtml(slot) +
          '" ' +
          (isFreeSlot ? "" : "disabled") +
          ">" +
          escapeHtml(slot) +
          "</button>"
        );
      })
      .join("");

    Array.from(els.arrivalSlotsRow.querySelectorAll(".choice-pill")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        state.selectedSlot = btn.getAttribute("data-slot") || "";
        renderCalendarAndParams();
        updateReceipt();
      });
    });

    // Количество гостей
    els.guestsParamLabel.textContent =
      "КОЛИЧЕСТВО ГОСТЕЙ (МАКСИМУМ " + cabin.maxGuests + ")";
    let guestsHtml = "";
    for (let g = 1; g <= cabin.maxGuests; g++) {
      guestsHtml +=
        '<button type="button" class="choice-pill' +
        (g === state.guestsCount ? " is-active" : "") +
        '" data-guests="' +
        g +
        '">' +
        formatGuestsWord(g) +
        "</button>";
    }
    els.guestsPillsRow.innerHTML = guestsHtml;

    Array.from(els.guestsPillsRow.querySelectorAll(".choice-pill")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.guestsCount = parseInt(btn.getAttribute("data-guests"), 10) || 1;
        renderCalendarAndParams();
        updateReceipt();
      });
    });
  }

  function updateReceipt() {
    const cabin = getSelectedCabin();
    if (!cabin) return;

    els.sumCabinTitle.textContent = cabin.title;
    els.sumCabinZone.textContent = cabin.zone + " · " + cabin.areaSqm + " м²";

    const inD = parseIsoDate(state.selectedCheckIn);
    const effectiveNights = cabin.isDayUse ? 1 : state.nights;

    if (cabin.isDayUse) {
      els.sumInTitle.textContent = "ДАТА СЕАНСА";
      els.sumOutTitle.textContent = "ФОРМАТ";
      els.sumCheckIn.textContent = inD ? formatRussianDate(inD) : "—";
      els.sumSlotTime.textContent = state.selectedSlot || "Выберите сеанс";
      els.sumCheckOut.textContent = "4 часа отдыха";
      els.sumOutTime.textContent = "Баня + сибирский чан";
      els.sumGuestsAndNights.textContent = "Дневной ретрит · " + formatGuestsWord(state.guestsCount);
    } else {
      els.sumInTitle.textContent = "ЗАЕЗД";
      els.sumOutTitle.textContent = "ВЫЕЗД";
      els.sumCheckIn.textContent = inD ? formatRussianDate(inD) : "—";
      els.sumSlotTime.textContent = state.selectedSlot ? "с " + state.selectedSlot.split(" ")[0] : "с 15:00";

      if (inD) {
        const outD = new Date(inD.getFullYear(), inD.getMonth(), inD.getDate() + effectiveNights);
        els.sumCheckOut.textContent = formatRussianDate(outD);
      } else {
        els.sumCheckOut.textContent = "—";
      }
      els.sumOutTime.textContent = "до 12:00";
      els.sumGuestsAndNights.textContent =
        formatNightsWord(effectiveNights) + " · " + formatGuestsWord(state.guestsCount);
    }

    const baseCost = cabin.isDayUse ? cabin.priceRub : cabin.priceRub * effectiveNights;
    els.sumBasePrice.textContent = formatRub(baseCost);

    let addonsCost = 0;
    const addonTagsHtml = [];
    state.selectedAddonIds.forEach(function (aId) {
      const addon = state.addons.find(function (a) {
        return a.id === aId;
      });
      if (addon) {
        const cost = addon.perNight ? addon.priceRub * effectiveNights : addon.priceRub;
        addonsCost += cost;
        addonTagsHtml.push('<span class="r-addon-pill">' + escapeHtml(addon.title) + "</span>");
      }
    });

    els.sumAddonsPrice.textContent = addonsCost > 0 ? "+" + formatRub(addonsCost) : "Без дополнений";
    if (addonTagsHtml.length > 0) {
      els.sumAddonsTags.innerHTML = addonTagsHtml.join("");
      els.sumAddonsTags.classList.remove("is-hidden");
    } else {
      els.sumAddonsTags.innerHTML = "";
      els.sumAddonsTags.classList.add("is-hidden");
    }

    els.sumTotalPrice.textContent = formatRub(baseCost + addonsCost);
    els.submitBookingBtn.textContent = cabin.isDayUse ? "Забронировать банный дом" : "Забронировать домик";
    els.submitBookingBtn.disabled = !state.selectedCheckIn || !state.selectedSlot || state.isSubmitting;
  }

  function showError(msg) {
    els.bookingErrorBox.textContent = msg;
    els.bookingErrorBox.classList.remove("is-hidden");
  }

  function hideError() {
    els.bookingErrorBox.textContent = "";
    els.bookingErrorBox.classList.add("is-hidden");
  }

  async function handleBookingSubmit(e) {
    e.preventDefault();
    hideError();

    const cabin = getSelectedCabin();
    if (!cabin) return;

    if (!state.selectedCheckIn || !state.selectedSlot) {
      showError("Пожалуйста, выберите свободную дату заезда.");
      return;
    }

    const clientName = els.clientNameInput.value.trim();
    const clientPhone = els.clientPhoneInput.value.trim();
    if (clientName.length < 2) {
      showError("Укажите ваше имя (минимум 2 символа).");
      els.clientNameInput.focus();
      return;
    }
    if (clientPhone.replace(/\D/g, "").length < 11) {
      showError("Укажите полный номер телефона в формате +7 (___) ___-__-__.");
      els.clientPhoneInput.focus();
      return;
    }

    state.isSubmitting = true;
    els.submitBookingBtn.disabled = true;
    els.submitBookingBtn.textContent = "Бронируем...";

    try {
      const payload = {
        cabinId: cabin.id,
        checkInDate: state.selectedCheckIn,
        nights: cabin.isDayUse ? 1 : state.nights,
        arrivalSlot: state.selectedSlot,
        guestsCount: state.guestsCount,
        addonIds: state.selectedAddonIds.slice(),
        clientName: clientName,
        clientPhone: clientPhone,
        comment: els.clientCommentInput.value.trim()
      };

      let data;
      let okStatus = true;

      if (state.staticMode) {
        data = localCreateBooking(payload);
        okStatus = Boolean(data && data.ok);
      } else {
        const res = await fetch("./api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json; charset=utf-8" },
          body: JSON.stringify(payload)
        });
        data = await res.json();
        okStatus = res.ok && Boolean(data && data.ok);
      }

      if (!okStatus) {
        showError((data && data.error) || "Не удалось оформить бронь. Проверьте выбранные даты.");
        await loadAvailability();
        return;
      }

      renderConfirmedVoucher(data.booking);
      await Promise.all([loadMyBookings(), loadAvailability()]);
    } catch (err) {
      showError("Ошибка соединения при сохранении брони.");
    } finally {
      state.isSubmitting = false;
      updateReceipt();
    }
  }

  function renderConfirmedVoucher(b) {
    els.confirmedCode.textContent = b.id;
    const periodText = b.isDayUse
      ? b.checkInLabel + " · сеанс " + b.arrivalSlot
      : b.checkInLabel + " → " + b.checkOutLabel + " (" + formatNightsWord(b.nights) + ")";

    const addonsText =
      b.addonTitles && b.addonTitles.length > 0 ? b.addonTitles.join("; ") : "Стандартное оснащение дома";

    els.confirmedDetailsGrid.innerHTML =
      '<div><span class="v-cell-lbl">ГОСТЬ</span><span class="v-cell-val">' +
      escapeHtml(b.clientName) +
      " · " +
      escapeHtml(b.clientPhone) +
      "</span></div>" +
      '<div><span class="v-cell-lbl">ОБЪЕКТ РАЗМЕЩЕНИЯ</span><span class="v-cell-val">' +
      escapeHtml(b.cabinTitle) +
      "</span></div>" +
      '<div><span class="v-cell-lbl">ПЕРИОД ОТДЫХА</span><span class="v-cell-val">' +
      escapeHtml(periodText) +
      "</span></div>" +
      '<div><span class="v-cell-lbl">ЧИСЛО ГОСТЕЙ И ЛОКАЦИЯ</span><span class="v-cell-val">' +
      formatGuestsWord(b.guestsCount) +
      " · " +
      escapeHtml(b.zone) +
      "</span></div>" +
      '<div><span class="v-cell-lbl">ДОПОЛНЕНИЯ К ЗАЕЗДУ</span><span class="v-cell-val">' +
      escapeHtml(addonsText) +
      "</span></div>" +
      '<div><span class="v-cell-lbl">ИТОГОВАЯ СТОИМОСТЬ</span><span class="v-cell-val">' +
      formatRub(b.totalRub) +
      "</span></div>";

    els.bookingConfigurator.classList.add("is-hidden");
    els.bookingSuccessPanel.classList.remove("is-hidden");
    els.bookingSuccessPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function loadMyBookings() {
    try {
      let data;
      if (state.staticMode) {
        data = localGetMyBookings();
      } else {
        const res = await fetch("./api/bookings");
        data = await res.json();
      }
      if (data && data.ok) {
        state.myBookings = data.bookings || [];
        els.myBookingsCount.textContent = String(state.myBookings.length);
        renderDrawerList();
      }
    } catch (err) {
      // ignore non-critical error
    }
  }

  function renderDrawerList() {
    if (!state.myBookings.length) {
      els.bookingsDrawerList.innerHTML =
        '<div class="drawer-empty">У вас пока нет активных бронирований.<br/><br/>Выберите понравившийся домик и даты заезда в форме бронирования.</div>';
      return;
    }

    els.bookingsDrawerList.innerHTML = state.myBookings
      .map(function (b) {
        const stayLine = b.isDayUse
          ? b.checkInLabel + " · сеанс " + b.arrivalSlot
          : b.checkInLabel + " — " + b.checkOutLabel + " (" + formatNightsWord(b.nights) + ")";

        return (
          '<div class="drawer-item">' +
          '<div class="drawer-item-top">' +
          '<span class="drawer-code">' + escapeHtml(b.id) + "</span>" +
          '<span class="drawer-price">' + formatRub(b.totalRub) + "</span>" +
          "</div>" +
          '<div class="drawer-cabin">' + escapeHtml(b.cabinTitle) + "</div>" +
          '<div class="drawer-meta">' +
          "<span>Даты: " + escapeHtml(stayLine) + "</span>" +
          "<span>Гости: " + formatGuestsWord(b.guestsCount) + " · " + escapeHtml(b.zone) + "</span>" +
          "<span>Контакт: " + escapeHtml(b.clientName) + " · " + escapeHtml(b.clientPhone) + "</span>" +
          (b.addonTitles && b.addonTitles.length
            ? "<span>Дополнения: " + escapeHtml(b.addonTitles.join(", ")) + "</span>"
            : "") +
          "</div>" +
          '<button type="button" class="btn btn-soft btn-sm js-cancel-booking" data-id="' +
          escapeHtml(b.id) +
          '">Отменить бронь</button>' +
          "</div>"
        );
      })
      .join("");

    Array.from(els.bookingsDrawerList.querySelectorAll(".js-cancel-booking")).forEach(function (btn) {
      btn.addEventListener("click", async function () {
        const id = btn.getAttribute("data-id");
        if (!id) return;
        btn.disabled = true;
        btn.textContent = "Отмена...";
        try {
          if (state.staticMode) {
            localDeleteBooking(id);
            await Promise.all([loadMyBookings(), loadAvailability()]);
          } else {
            const res = await fetch("./api/bookings?id=" + encodeURIComponent(id), {
              method: "DELETE"
            });
            if (res.ok) {
              await Promise.all([loadMyBookings(), loadAvailability()]);
            }
          }
        } finally {
          btn.disabled = false;
        }
      });
    });
  }

  function openDrawer() {
    loadMyBookings();
    els.bookingsDrawerBackdrop.classList.remove("is-hidden");
    els.bookingsDrawer.classList.remove("is-hidden");
  }

  function closeDrawer() {
    els.bookingsDrawerBackdrop.classList.add("is-hidden");
    els.bookingsDrawer.classList.add("is-hidden");
  }

  init();
})();
