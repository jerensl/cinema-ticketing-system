const ROWS = ["A", "B", "C", "D", "E", "F"];
const SEATS_PER_ROW = 8;
const SERVICE_FEE = 5000;
const STORAGE_KEY = "pangeran-cinema-bookings-v2";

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
    showToast("Saved bookings could not be read in this browser.");
    return [];
  }
}

function saveBookings(bookings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    savedBookings = bookings;
    return true;
  } catch {
    showToast("This browser could not save your booking. Check your storage settings and try again.");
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
  return new Intl.DateTimeFormat("en-US", options).format(new Date(`${dateString}T12:00:00`));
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
      day: offset === 0 ? "Today" : offset === 1 ? "Tmrw" : new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date),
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
    button.querySelector(".movie-meta").textContent = `${movie.genre} · ${movie.runtime} min`;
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
    format.textContent = `${showtime.format} · ${8 * ROWS.length - reservedForTime(showtime).size} seats`;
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
      button.setAttribute("aria-label", `Row ${row}, seat ${position}${unavailable ? ", taken" : state.selectedSeats.includes(seatId) ? ", selected" : ", available"}`);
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
    ? `${movie.genre} · ${movie.runtime} min · ${movie.rating}`
    : "Select a movie above to see showtimes.";
  elements.orderTitle.textContent = movie?.title || "Choose a movie";
  elements.orderDetails.textContent = movie ? `${movie.genre} · ${movie.runtime} min` : "Your film night starts here";
  elements.orderPoster.textContent = movie?.title.slice(0, 1) || "F";
  if (movie) {
    elements.orderPoster.style.background = `linear-gradient(145deg, ${movie.palette[0]}, ${movie.palette[1]})`;
  }
  elements.orderDate.textContent = state.date ? formatDate(state.date) : "—";
  elements.orderTime.textContent = showtime?.time || "—";
  elements.orderSeats.textContent = state.selectedSeats.length
    ? [...state.selectedSeats].sort().join(", ")
    : "Choose seats";
  const subtotal = bookingTotal(state.selectedSeats);
  const fee = state.selectedSeats.length ? SERVICE_FEE : 0;
  elements.ticketCount.textContent = `Tickets (${state.selectedSeats.length})`;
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
    showToast(`Seat${conflict.length > 1 ? "s" : ""} ${conflict.join(", ")} just became unavailable. Please choose again.`);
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
  $("#receipt-greeting").textContent = `Thanks, ${booking.guestName}. Your seats are waiting.`;
  $("#ticket-film").textContent = booking.title;
  $("#ticket-datetime").textContent = `${formatDate(booking.date)} · ${booking.showtime}`;
  $("#ticket-seat-list").textContent = booking.seats.join(", ");
  $("#ticket-reference").textContent = booking.reference;
  $("#ticket-total").textContent = money(booking.total);
  elements.receiptDialog.showModal();
}

function initialize() {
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
  $("#premium-price").textContent = money(catalog.pricing.premium);
  $("#standard-price").textContent = money(catalog.pricing.standard);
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
      showToast(`Seat${conflict.length > 1 ? "s" : ""} ${conflict.join(", ")} was booked in another tab.`);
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
        <p class="eyebrow">A LITTLE TECHNICAL DIFFICULTY</p>
        <h1>We couldn’t load the showtimes.</h1>
        <p>Refresh the page to try again. If you opened this page as a file, build and serve the site over HTTP instead.</p>
      </section>`;
    console.error(error);
  });
