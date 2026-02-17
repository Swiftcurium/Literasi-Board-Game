// Original decks
const powerUpOriginal = [
  "Maju 2 langkah",
  "Pilih satu orang lalu orang itu harus mundur ke petak pertanyaan terdekat dan harus menjawab pertanyaan pada gilirannya",
  "Loncati giliran orang berikutnya",
  "Dapat mengocok dadu 1x lagi",
  "Maju ke petak kekuatan terdekat",
  "Orang selanjutnya harus mengambil 2 kartu pertanyaan jika mendarat di petak pertanyaan",
  "Pilih satu orang dan orang itu harus mundur 8 petak"
];

const debuffOriginal = [
  "denmark termasuk di benua mana?",
  "ibu kota Denmark adalah?",
  "Apa nama semenanjung yang merupakan bagian dari Denmark?",
  "Apa bentuk pemerintahan Denmark?",
  "Apa nama fisikawan Denmark yang memenangkan Hadiah Nobel Fisika pada tahun 1922?",
  "Apa nama bahasa resmi yang digunakan di Denmark?",
  "Pulau apa yang menjadi lokasi ibu kota Denmark?",
  "Apa nama jembatan terkenal yang menghubungkan Denmark dan Swedia?",
  "Apa nama bendera nasional Denmark?",
  "Apa nama perusahaan mainan Denmark terkenal yang didirikan pada 1932 oleh Ole Kirk?",
  "siapa raja denmark yang sedang memerintah saat ini?",
  "Apa nama tarian tradisional Denmark yang dimana penarinya terdiri dari 4 orang tersusun dalam formasi persegi?"
];

// Working decks (shuffled copies)
let powerUpDeck = [];
let debuffDeck = [];

// DOM
const powerupBtn = document.getElementById("powerupBtn");
const debuffBtn = document.getElementById("QuestionBtn");
const shuffleBtn = document.getElementById("RandomBtn");
const cardDisplay = document.getElementById("cardDisplay");
const cardType = document.getElementById("cardType");
const cardText = document.getElementById("cardText");

// Fisher-Yates shuffle
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Reset and shuffle both decks
function shuffleDecks() {
  powerUpDeck = [...powerUpOriginal];
  debuffDeck = [...debuffOriginal];
  shuffle(powerUpDeck);
  shuffle(debuffDeck);
}

// Draw card (no repeats)
function drawCard(deck, typeName) {
  if (deck.length === 0) {
    cardType.textContent = typeName;
    cardText.textContent = "Dek telah habis. Tolong Acak Dek Kartu Kembali";
    cardDisplay.classList.remove("hidden");
    return;
  }

  const card = deck.pop();
  cardType.textContent = typeName;
  cardText.textContent = card;
  cardDisplay.classList.remove("hidden");
}

// Event listeners
powerupBtn.addEventListener("click", () => {
  drawCard(powerUpDeck, "Kartu Kekuatan");
});

debuffBtn.addEventListener("click", () => {
  drawCard(debuffDeck, "Kartu Pertanyaan");
});

shuffleBtn.addEventListener("click", () => {
  shuffleDecks();
  cardType.textContent = "Dek Diacak";
  cardText.textContent = "Kedua dek kartu sudah diacak";
  cardDisplay.classList.remove("hidden");
});

// Initial shuffle on load
shuffleDecks();
