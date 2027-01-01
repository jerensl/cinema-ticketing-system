const ROWS = ["A", "B", "C", "D", "E", "F"];
const SEATS_PER_ROW = 8;
const SERVICE_FEE = 5000;
const STORAGE_KEY = "pangeran-cinema-bookings-v2";
const LANGUAGE_KEY = "pangeran-cinema-language";
const CURRENCY_KEY = "pangeran-cinema-currency";
const USD_TO_IDR = 16000;

const translations = {
  en: {
    language: "Language", currency: "Currency", bookTicket: "Book a ticket",
    introEyebrow: "YOUR NIGHT, YOUR STORY", introHeading1: "Find your next", introHeading2: "favorite.",
    introCopy: "Good films. Great seats. The best part of your day starts here.",
    introNote: "Made for the love of movies.", moviesEyebrow: "ON THE BIG SCREEN",
    nowShowing: "Now showing", chooseFilm: "Choose a film to get started", sortBy: "Sort by",
    sortFeatured: "Featured", sortTitle: "Title A–Z", sortRuntime: "Runtime",
    noMovies: "No films match your search. Try another title or genre.",
    bookingEyebrow: "MAKE IT A MOVIE NIGHT", pickSeats: "Pick your seats",
    chooseDate: "Choose a date", chooseShowtime: "Choose a showtime", chooseSeats: "Choose your seats",
    seatHelp: "Tap a seat to add or remove it from your booking.", available: "Available", yours: "Yours", taken: "Taken",
    premiumRows: "Premium rows A–B", standardRows: "Standard rows C–F",
    yourEvening: "YOUR EVENING", bookingSummary: "Booking summary", chooseMovie: "Choose a movie",
    nightStarts: "Your film night starts here", date: "Date", showtime: "Showtime", seats: "Seats", chooseSeatsShort: "Choose seats",
    tickets: "Tickets", serviceFee: "Service fee", total: "Total", continueDetails: "Continue to details",
    noPayment: "No payment is collected in this demo", storageNote: "Bookings are saved only in this browser.",
    almostThere: "ALMOST THERE", whosJoining: "Who’s joining us?", ticketNameCopy: "Add a name for your ticket. No payment details needed.",
    nameOnTicket: "Name on ticket", confirmBooking: "Confirm booking", movieNight: "IT’S A MOVIE NIGHT",
    youreBooked: "You’re booked.", dateTime: "Date & time", yourSeats: "Your seats", bookingReference: "Booking reference",
    bookingTotal: "Booking total", printTicket: "Print ticket", done: "Done",
    ticketSaved: "Your ticket is saved in this browser. Enjoy the show!", footerMagic: "A little more magic on the big screen.",
    today: "Today", tomorrow: "Tmrw", seatsAvailable: "seats", min: "min",
    selectMovie: "Select a movie above to see showtimes.", savedReadError: "Saved bookings could not be read in this browser.",
    saveError: "This browser could not save your booking. Check your storage settings and try again.",
    seatUnavailable: "just became unavailable. Please choose again.", seatBooked: "was booked in another tab.",
    thanks: "Thanks", seatsWaiting: "Your seats are waiting.", seat: "Seat", seatsLabel: "Seats",
    searchPlaceholder: "Find a movie or genre", searchAria: "Search movies", guestPlaceholder: "Your name",
    closeDetails: "Close booking details", closeTicket: "Close ticket", seatTaken: "taken", seatSelected: "selected", seatAvailable: "available", row: "Row",
    location: "Downtown", screenNumber: "Screen 1", screen: "SCREEN",
    technicalEyebrow: "A LITTLE TECHNICAL DIFFICULTY", loadTitle: "We couldn’t load the showtimes.",
    loadCopy: "Refresh the page to try again. If you opened this page as a file, build and serve the site over HTTP instead.",
  },
  id: {
    language: "Bahasa", currency: "Mata uang", bookTicket: "Pesan tiket",
    introEyebrow: "MALAMMU, CERITAMU", introHeading1: "Temukan film", introHeading2: "favoritmu.",
    introCopy: "Film bagus. Kursi nyaman. Bagian terbaik harimu dimulai di sini.",
    introNote: "Diciptakan untuk pecinta film.", moviesEyebrow: "DI BIOSKOP",
    nowShowing: "Sedang tayang", chooseFilm: "Pilih film untuk memulai", sortBy: "Urutkan",
    sortFeatured: "Unggulan", sortTitle: "Judul A–Z", sortRuntime: "Durasi",
    noMovies: "Tidak ada film yang cocok. Coba judul atau genre lain.",
    bookingEyebrow: "JADIKAN MALAM FILM", pickSeats: "Pilih kursimu",
    chooseDate: "Pilih tanggal", chooseShowtime: "Pilih jadwal", chooseSeats: "Pilih kursimu",
    seatHelp: "Ketuk kursi untuk menambah atau menghapus pilihan.", available: "Tersedia", yours: "Milikmu", taken: "Dipesan",
    premiumRows: "Baris premium A–B", standardRows: "Baris standar C–F",
    yourEvening: "MALAMMU", bookingSummary: "Ringkasan pemesanan", chooseMovie: "Pilih film",
    nightStarts: "Malam menontonmu dimulai di sini", date: "Tanggal", showtime: "Jadwal", seats: "Kursi", chooseSeatsShort: "Pilih kursi",
    tickets: "Tiket", serviceFee: "Biaya layanan", total: "Total", continueDetails: "Lanjut ke detail",
    noPayment: "Tidak ada pembayaran dalam demo ini", storageNote: "Pemesanan hanya disimpan di browser ini.",
    almostThere: "HAMPIR SELESAI", whosJoining: "Siapa yang ikut?", ticketNameCopy: "Tambahkan nama untuk tiketmu. Tidak perlu detail pembayaran.",
    nameOnTicket: "Nama pada tiket", confirmBooking: "Konfirmasi pemesanan", movieNight: "INILAH MALAM FILM",
    youreBooked: "Pemesanan berhasil.", dateTime: "Tanggal & waktu", yourSeats: "Kursimu", bookingReference: "Kode pemesanan",
    bookingTotal: "Total pemesanan", printTicket: "Cetak tiket", done: "Selesai",
    ticketSaved: "Tiketmu tersimpan di browser ini. Selamat menonton!", footerMagic: "Sedikit lebih ajaib di layar lebar.",
    today: "Hari ini", tomorrow: "Bsk", seatsAvailable: "kursi", min: "mnt",
    selectMovie: "Pilih film di atas untuk melihat jadwal.", savedReadError: "Pemesanan tersimpan tidak dapat dibaca di browser ini.",
    saveError: "Browser tidak dapat menyimpan pemesananmu. Periksa pengaturan penyimpanan.",
    seatUnavailable: "baru saja tidak tersedia. Silakan pilih kembali.", seatBooked: "baru dipesan di tab lain.",
    thanks: "Terima kasih", seatsWaiting: "Kursimu sudah menunggu.", seat: "Kursi", seatsLabel: "Kursi",
    searchPlaceholder: "Cari film atau genre", searchAria: "Cari film", guestPlaceholder: "Nama kamu",
    closeDetails: "Tutup detail pemesanan", closeTicket: "Tutup tiket", seatTaken: "dipesan", seatSelected: "dipilih", seatAvailable: "tersedia", row: "Baris",
    location: "Pusat kota", screenNumber: "Layar 1", screen: "LAYAR",
    technicalEyebrow: "SEDIKIT KENDALA TEKNIS", loadTitle: "Kami tidak dapat memuat jadwal tayang.",
    loadCopy: "Segarkan halaman untuk mencoba lagi. Jika Anda membuka halaman ini sebagai file, jalankan build dan layani situs melalui HTTP.",
  },
};

let language = localStorage.getItem(LANGUAGE_KEY) === "id" ? "id" : "en";
let currency = localStorage.getItem(CURRENCY_KEY) === "USD" ? "USD" : "IDR";
const t = (key) => translations[language][key] || translations.en[key] || key;

const $ = (selector) => document.querySelector(selector);
const elements = {
  movieList: $("#movie-list"),
  movieSearch: $("#movie-search"),
  movieSort: $("#movie-sort"),
  emptyMovies: $("#empty-movies"),
  dateList: $("#date-list"),
  showtimeList: $("#showtime-list"),
  seatMap: $("#seat-map"),
  movieSummary: $("#selected-movie-summary"),
  orderPoster: $("#order-poster"),
  orderTitle: $("#order-title"),
  orderDetails: $("#order-details"),
  orderDate: $("#order-date"),
  orderTime: $("#order-time"),
  orderSeats: $("#order-seats"),
  ticketCount: $("#ticket-count"),
  ticketSubtotal: $("#ticket-subtotal"),
  serviceFee: $("#service-fee"),
  totalPrice: $("#total-price"),
  checkoutButton: $("#checkout-button"),
  checkoutDialog: $("#checkout-dialog"),
  checkoutForm: $("#checkout-form"),
  guestName: $("#guest-name"),
  receiptDialog: $("#receipt-dialog"),
  toast: $("#toast"),
  languageSelect: $("#language-select"),
  currencySelect: $("#currency-select"),
};

let catalog;
let state = { movieId: null, date: null, showtime: null, selectedSeats: [] };
let toastTimeout;
let savedBookings = readBookings();

function readBookings() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    showToast(t("savedReadError"));
    return [];
  }
}

function saveBookings(bookings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    savedBookings = bookings;
    return true;
  } catch {
    showToast(t("saveError"));
    return false;
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => elements.toast.classList.remove("visible"), 3600);
}

function money(amount) {
  if (currency === "USD") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount / USD_TO_IDR);
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getMovie() {
  return catalog.movies.find((movie) => movie.id === state.movieId);
}

function getShowtime() {
  return getMovie()?.showtimes.find((showtime) => showtime.time === state.showtime);
}

function formatDate(dateString, options = { weekday: "short", month: "short", day: "numeric" }) {
  return new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-US", options).format(new Date(`${dateString}T12:00:00`));
}

function getDates() {
  const dates = [];
  const today = new Date();
  for (let offset = 0; offset < 6; offset += 1) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    dates.push({
      value: `${year}-${month}-${day}`,
      day: offset === 0 ? t("today") : offset === 1 ? t("tomorrow") : new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-US", { weekday: "short" }).format(date),
      number: date.getDate(),
    });
  }
  return dates;
}

function renderMovies() {
  elements.movieList.replaceChildren();
  const query = elements.movieSearch.value.trim().toLocaleLowerCase();
  const movies = catalog.movies.filter((movie) =>
    `${movie.title} ${movie.genre} ${movie.description}`.toLocaleLowerCase().includes(query),
  );
  if (elements.movieSort.value === "title") {
    movies.sort((first, second) => first.title.localeCompare(second.title));
  } else if (elements.movieSort.value === "runtime") {
    movies.sort((first, second) => first.runtime - second.runtime);
  } else {
    movies.sort((first, second) => catalog.movies.indexOf(first) - catalog.movies.indexOf(second));
  }
  elements.emptyMovies.hidden = movies.length > 0;
  for (const movie of movies) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "movie-card";
    button.setAttribute("aria-pressed", String(movie.id === state.movieId));
    button.style.setProperty("--poster-light", movie.palette[0]);
    button.style.setProperty("--poster-dark", movie.palette[1]);
    button.innerHTML = `
      <span class="poster-art" aria-hidden="true"><span class="poster-horizon"></span><span class="poster-title"></span></span>
      <span class="movie-copy">
        <h3></h3>
        <span class="movie-meta"></span>
        <span class="movie-rating"></span>
      </span>`;
    button.querySelector(".poster-title").textContent = movie.title;
    button.querySelector("h3").textContent = movie.title;
    button.querySelector(".movie-meta").textContent = `${movie.genre} · ${movie.runtime} ${t("min")}`;
    button.querySelector(".movie-rating").textContent = movie.rating;
    button.addEventListener("click", () => {
      state = { ...state, movieId: movie.id, showtime: movie.showtimes[0].time, selectedSeats: [] };
      render();
      $("#booking").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    elements.movieList.append(button);
  }
}

function renderDates() {
  elements.dateList.replaceChildren();
  for (const date of getDates()) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "date-button";
    button.setAttribute("aria-pressed", String(state.date === date.value));
    button.innerHTML = '<span class="date-day"></span><span class="date-number"></span>';
    button.querySelector(".date-day").textContent = date.day;
    button.querySelector(".date-number").textContent = date.number;
    button.setAttribute("aria-label", formatDate(date.value, { weekday: "long", month: "long", day: "numeric" }));
    button.addEventListener("click", () => {
      state = { ...state, date: date.value, selectedSeats: [] };
      render();
    });
    elements.dateList.append(button);
  }
}

function reservedForSelection() {
  const showtime = getShowtime();
  if (!showtime) return new Set();
  const sameShow = savedBookings.filter(
    (booking) => booking.movieId === state.movieId && booking.date === state.date && booking.showtime === state.showtime,
  );
  return new Set([...showtime.sold, ...sameShow.flatMap((booking) => booking.seats)]);
}

function renderShowtimes() {
  elements.showtimeList.replaceChildren();
  const movie = getMovie();
  if (!movie) return;
  for (const showtime of movie.showtimes) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "showtime-button";
    button.setAttribute("aria-pressed", String(showtime.time === state.showtime));
    button.innerHTML = "<span></span>";
    button.firstChild.textContent = showtime.time;
    const format = document.createElement("span");
    format.textContent = `${showtime.format} · ${8 * ROWS.length - reservedForTime(showtime).size} ${t("seatsAvailable")}`;
    button.append(format);
    button.addEventListener("click", () => {
      state = { ...state, showtime: showtime.time, selectedSeats: [] };
      render();
    });
    elements.showtimeList.append(button);
  }
}

function reservedForTime(showtime) {
  const sameShow = savedBookings.filter(
    (booking) => booking.movieId === state.movieId && booking.date === state.date && booking.showtime === showtime.time,
  );
  return new Set([...showtime.sold, ...sameShow.flatMap((booking) => booking.seats)]);
}

function renderSeats() {
  elements.seatMap.replaceChildren();
  const reserved = reservedForSelection();
  for (const [rowIndex, row] of ROWS.entries()) {
    const rowElement = document.createElement("div");
    rowElement.className = `seat-row${rowIndex === 2 ? " aisle" : ""}`;
    rowElement.setAttribute("aria-label", `Row ${row}`);
    for (const position of [0, ...Array.from({ length: SEATS_PER_ROW }, (_, index) => index + 1), 9]) {
      if (position === 0 || position === 9) {
        const label = document.createElement("span");
        label.className = "row-label";
        label.textContent = row;
        rowElement.append(label);
        continue;
      }
      const seatId = `${row}${position}`;
      const unavailable = reserved.has(seatId);
      const button = document.createElement("button");
      button.type = "button";
      button.className = `seat${rowIndex < 2 ? " premium" : ""}${state.selectedSeats.includes(seatId) ? " selected" : ""}`;
      button.textContent = position;
      button.disabled = unavailable;
      button.setAttribute("aria-label", `${t("row")} ${row}, ${t("seat")} ${position}${unavailable ? `, ${t("seatTaken")}` : state.selectedSeats.includes(seatId) ? `, ${t("seatSelected")}` : `, ${t("seatAvailable")}`}`);
      button.setAttribute("aria-pressed", String(state.selectedSeats.includes(seatId)));
      button.addEventListener("click", () => {
        const selectedSeats = state.selectedSeats.includes(seatId)
          ? state.selectedSeats.filter((seat) => seat !== seatId)
          : [...state.selectedSeats, seatId];
        state = { ...state, selectedSeats };
        render();
      });
      rowElement.append(button);
    }
    elements.seatMap.append(rowElement);
  }
}

function seatPrice(seat) {
  return catalog.pricing[seat.startsWith("A") || seat.startsWith("B") ? "premium" : "standard"];
}

function bookingTotal(seats) {
  return seats.reduce((total, seat) => total + seatPrice(seat), 0);
}

function renderSummary() {
  const movie = getMovie();
  const showtime = getShowtime();
  elements.movieSummary.textContent = movie
    ? `${movie.genre} · ${movie.runtime} ${t("min")} · ${movie.rating}`
    : t("selectMovie");
  elements.orderTitle.textContent = movie?.title || t("chooseMovie");
  elements.orderDetails.textContent = movie ? `${movie.genre} · ${movie.runtime} ${t("min")}` : t("nightStarts");
  elements.orderPoster.textContent = movie?.title.slice(0, 1) || "F";
  if (movie) {
    elements.orderPoster.style.background = `linear-gradient(145deg, ${movie.palette[0]}, ${movie.palette[1]})`;
  }
  elements.orderDate.textContent = state.date ? formatDate(state.date) : "—";
  elements.orderTime.textContent = showtime?.time || "—";
  elements.orderSeats.textContent = state.selectedSeats.length
    ? [...state.selectedSeats].sort().join(", ")
    : t("chooseSeatsShort");
  const subtotal = bookingTotal(state.selectedSeats);
  const fee = state.selectedSeats.length ? SERVICE_FEE : 0;
  $("#premium-price").textContent = money(catalog.pricing.premium);
  $("#standard-price").textContent = money(catalog.pricing.standard);
  elements.ticketCount.textContent = `${t("tickets")} (${state.selectedSeats.length})`;
  elements.ticketSubtotal.textContent = money(subtotal);
  elements.serviceFee.textContent = money(fee);
  elements.totalPrice.textContent = money(subtotal + fee);
  elements.checkoutButton.disabled = !movie || !showtime || !state.selectedSeats.length;
}

function render() {
  renderMovies();
  renderDates();
  renderShowtimes();
  renderSeats();
  renderSummary();
}

function applyTranslations() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  elements.movieSearch.placeholder = t("searchPlaceholder");
  elements.movieSearch.setAttribute("aria-label", t("searchAria"));
  elements.guestName.placeholder = t("guestPlaceholder");
  $("#dialog-close").setAttribute("aria-label", t("closeDetails"));
  $("#receipt-close").setAttribute("aria-label", t("closeTicket"));
  document.title = language === "id"
    ? "PangeranCinema — Temukan film favoritmu"
    : "PangeranCinema — Find your next favorite";
}

function makeReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const values = new Uint8Array(8);
  crypto.getRandomValues(values);
  return Array.from(values, (value) => chars[value % chars.length]).join("");
}

function handleCheckout(event) {
  event.preventDefault();
  const guestName = elements.guestName.value.trim();
  if (!guestName || !state.selectedSeats.length) return;
  savedBookings = readBookings();
  const unavailable = reservedForSelection();
  const conflict = state.selectedSeats.filter((seat) => unavailable.has(seat));
  if (conflict.length) {
    state = { ...state, selectedSeats: state.selectedSeats.filter((seat) => !conflict.includes(seat)) };
    render();
    showToast(`${t(conflict.length > 1 ? "seatsLabel" : "seat")} ${conflict.join(", ")} ${t("seatUnavailable")}`);
    elements.checkoutDialog.close();
    return;
  }
  const movie = getMovie();
  const booking = {
    reference: makeReference(),
    guestName,
    movieId: movie.id,
    title: movie.title,
    date: state.date,
    showtime: state.showtime,
    seats: [...state.selectedSeats].sort(),
    total: bookingTotal(state.selectedSeats) + SERVICE_FEE,
  };
  if (!saveBookings([...savedBookings, booking])) return;
  showReceipt(booking);
  state = { ...state, selectedSeats: [] };
  elements.checkoutForm.reset();
  elements.checkoutDialog.close();
  render();
}

function showReceipt(booking) {
  $("#receipt-greeting").textContent = `${t("thanks")}, ${booking.guestName}. ${t("seatsWaiting")}`;
  $("#ticket-film").textContent = booking.title;
  $("#ticket-datetime").textContent = `${formatDate(booking.date)} · ${booking.showtime}`;
  $("#ticket-seat-list").textContent = booking.seats.join(", ");
  $("#ticket-reference").textContent = booking.reference;
  $("#ticket-total").textContent = money(booking.total);
  elements.receiptDialog.showModal();
}

function initialize() {
  elements.languageSelect.value = language;
  elements.currencySelect.value = currency;
  applyTranslations();
  elements.languageSelect.addEventListener("change", () => {
    language = elements.languageSelect.value === "id" ? "id" : "en";
    localStorage.setItem(LANGUAGE_KEY, language);
    document.documentElement.lang = language;
    applyTranslations();
    render();
  });
  elements.currencySelect.addEventListener("change", () => {
    currency = elements.currencySelect.value === "USD" ? "USD" : "IDR";
    localStorage.setItem(CURRENCY_KEY, currency);
    applyTranslations();
    render();
  });
  elements.movieSearch.addEventListener("input", renderMovies);
  elements.movieSort.addEventListener("change", renderMovies);
  elements.checkoutButton.addEventListener("click", () => {
    elements.checkoutDialog.showModal();
    elements.guestName.focus();
  });
  elements.checkoutForm.addEventListener("submit", handleCheckout);
  $("#dialog-close").addEventListener("click", () => elements.checkoutDialog.close());
  $("#receipt-close").addEventListener("click", () => elements.receiptDialog.close());
  $("#done-button").addEventListener("click", () => elements.receiptDialog.close());
  $("#print-ticket").addEventListener("click", () => window.print());
  state.movieId = catalog.movies[0]?.id || null;
  state.date = getDates()[0]?.value || null;
  state.showtime = getMovie()?.showtimes[0]?.time || null;
  render();
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    savedBookings = readBookings();
    const nowUnavailable = reservedForSelection();
    const conflict = state.selectedSeats.filter((seat) => nowUnavailable.has(seat));
    if (conflict.length) {
      state = { ...state, selectedSeats: state.selectedSeats.filter((seat) => !conflict.includes(seat)) };
      showToast(`${t(conflict.length > 1 ? "seatsLabel" : "seat")} ${conflict.join(", ")} ${t("seatBooked")}`);
    }
    render();
  });
}

fetch("catalog.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
    return response.json();
  })
  .then((data) => {
    if (!Array.isArray(data.movies) || !data.movies.length || !data.pricing) {
      throw new Error("The movie catalog is incomplete.");
    }
    catalog = data;
    initialize();
  })
  .catch((error) => {
    document.querySelector("main").innerHTML = `
      <section class="load-error">
        <p class="eyebrow">${t("technicalEyebrow")}</p>
        <h1>${t("loadTitle")}</h1>
        <p>${t("loadCopy")}</p>
      </section>`;
    console.error(error);
  });
