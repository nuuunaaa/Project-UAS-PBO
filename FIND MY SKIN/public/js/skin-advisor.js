// const menyimpan referensi katalog; Object.freeze mencegah data katalog diubah saat halaman berjalan.
const skinGuides = Object.freeze({
  normal: {
    title: "Kulit normal",
    description: "Dari jawabanmu, kulit tampak relatif seimbang—tidak terlalu kering atau berminyak.",
    advice: [
      "Gunakan pembersih lembut yang tidak membuat kulit terasa tertarik.",
      "Pakai pelembap ringan sesuai rasa nyaman kulit.",
      "Lindungi kulit pada pagi hari dengan tabir surya broad-spectrum."
    ]
  },
  dry: {
    title: "Kulit cenderung kering",
    description: "Rasa kencang, kasar, atau bersisik bisa menjadi tanda kulit membutuhkan kelembapan lebih.",
    advice: [
      "Pilih pembersih lembut, hindari produk yang membuat kulit terasa makin kering.",
      "Coba pelembap dengan bahan seperti gliserin atau ceramide.",
      "Gunakan air suam-suam kuku dan hindari menggosok kulit."
    ]
  },
  oily: {
    title: "Kulit cenderung berminyak",
    description: "Kilap atau rasa licin yang muncul merata dapat mengarah pada produksi minyak yang lebih aktif.",
    advice: [
      "Pilih pembersih lembut; mencuci berlebihan dapat membuat kulit tidak nyaman.",
      "Cari pelembap ringan berlabel oil-free atau non-comedogenic.",
      "Tetap gunakan tabir surya; pilih tekstur yang terasa nyaman di kulit."
    ]
  },
  combination: {
    title: "Kulit kombinasi",
    description: "Zona T yang lebih berminyak sementara pipi terasa normal atau kering adalah pola yang umum pada kulit kombinasi.",
    advice: [
      "Mulai dengan pembersih lembut untuk seluruh wajah.",
      "Gunakan pelembap ringan, lalu beri perhatian ekstra pada area yang terasa kering.",
      "Pilih produk non-comedogenic bila area T mudah terasa berminyak."
    ]
  },
  sensitive: {
    title: "Kulit cenderung sensitif",
    description: "Kemerahan, gatal, atau perih yang berulang dapat menandakan kulit mudah bereaksi. Sensitivitas juga bisa muncul bersamaan dengan tipe kulit lain.",
    advice: [
      "Utamakan pembersih lembut dan produk sederhana tanpa pewangi.",
      "Kenalkan produk baru satu per satu agar lebih mudah mengenali pemicu.",
      "Hentikan pemakaian bila muncul reaksi yang mengganggu."
    ]
  }
});

// Enkapsulasi: #skinType dan #sensitive hanya bisa dibaca melalui getter, bukan diubah dari luar.
class SkinProfile {
  #skinType;
  #sensitive;

  constructor(skinType, sensitive) {
    if (!Object.prototype.hasOwnProperty.call(skinGuides, skinType)) {
      throw new TypeError("Tipe kulit tidak dikenal.");
    }

    this.#skinType = skinType;
    this.#sensitive = Boolean(sensitive);
    Object.freeze(this);
  }

  get skinType() {
    return this.#skinType;
  }

  get sensitive() {
    return this.#sensitive;
  }
}

// Enkapsulasi: rincian daftar tipe kulit produk disimpan di properti privat.
class SkincareProduct {
  #skinTypes;

  constructor({ rank, brand, name, category, ingredients, skinTypes, note }) {
    this.rank = rank;
    this.brand = brand;
    this.name = name;
    this.category = category;
    this.ingredients = Object.freeze([...ingredients]);
    this.#skinTypes = Object.freeze([...skinTypes]);
    this.note = note;
    Object.freeze(this);
  }

  cocokUntuk(skinType) {
    return this.#skinTypes.includes(skinType);
  }
}

// ABSTRAKSI: kelas dasar mendefinisikan kontrak rekomendasi tanpa menentukan cara tiap tipe bekerja.
class RecommendationStrategy {
  #profile;

  constructor(profile) {
    if (new.target === RecommendationStrategy) {
      throw new TypeError("Gunakan strategi rekomendasi khusus tipe kulit.");
    }

    this.#profile = profile;
  }

  get skinType() {
    return this.#profile.skinType;
  }

  recommend(_products) {
    throw new Error("Strategi turunan harus mengimplementasikan recommend().");
  }
}

// PEWARISAN: setiap strategi tipe kulit mewarisi kontrak dasar RecommendationStrategy.
// POLIMORFISME: recommend() memiliki nama yang sama, tetapi dipanggil pada strategi sesuai tipe kulit.
class NormalSkinStrategy extends RecommendationStrategy {
  recommend(products) {
    return products.filter((product) => product.cocokUntuk(this.skinType));
  }
}

class DrySkinStrategy extends RecommendationStrategy {
  recommend(products) {
    return products.filter((product) => product.cocokUntuk(this.skinType));
  }
}

class OilySkinStrategy extends RecommendationStrategy {
  recommend(products) {
    return products.filter((product) => product.cocokUntuk(this.skinType));
  }
}

class CombinationSkinStrategy extends RecommendationStrategy {
  recommend(products) {
    return products.filter((product) => product.cocokUntuk(this.skinType));
  }
}

class SensitiveSkinStrategy extends RecommendationStrategy {
  recommend(products) {
    return products.filter((product) => product.cocokUntuk(this.skinType));
  }
}

// Nama produk, urutan, dan daftar bahan berikut diringkas dari tabel artikel My-best.
// Pengelompokan tipe kulit adalah panduan eksplorasi Rona, bukan klaim kecocokan medis.
const productCatalog = Object.freeze([
  new SkincareProduct({
    rank: 1,
    brand: "SKINTIFIC",
    name: "Niacinamide Brightening Cleanser",
    category: "Pembersih wajah",
    ingredients: ["Glycerin", "Ceramide", "Niacinamide", "Panthenol"],
    skinTypes: ["normal", "oily", "combination"],
    note: "Pembersih wajah yang tercantum pada urutan pertama di daftar artikel."
  }),
  new SkincareProduct({
    rank: 2,
    brand: "SKIN1004",
    name: "Madagascar Centella Tone Brightening Capsule Cream",
    category: "Moisturizer",
    ingredients: ["Niacinamide", "Squalane", "Shea butter", "Panthenol"],
    skinTypes: ["normal", "dry", "combination"],
    note: "Krim pelembap dengan beberapa bahan pelembap yang disebutkan di tabel artikel."
  }),
  new SkincareProduct({
    rank: 3,
    brand: "Hanasui",
    name: "10X Active Complex Bright Expert + Tranexamic Acid Moisturizer Gel",
    category: "Moisturizer gel",
    ingredients: ["Niacinamide", "Panthenol", "Glycerin", "Ceramide"],
    skinTypes: ["oily", "combination"],
    note: "Pelembap bertekstur gel; artikel membahas gel sebagai tekstur ringan untuk kulit berminyak."
  }),
  new SkincareProduct({
    rank: 4,
    brand: "Facetology",
    name: "Triple Care Sunscreen for Acne & Oily Skin SPF 40",
    category: "Sunscreen",
    ingredients: ["Niacinamide", "Glycerin", "Salicylic acid"],
    skinTypes: ["oily"],
    note: "Tabir surya SPF 40 yang pada nama produknya ditujukan untuk kulit acne dan oily."
  }),
  new SkincareProduct({
    rank: 5,
    brand: "Emina",
    name: "Bright Stuff Prebiotic Tranexamic Acid Brightening Facial Cleanser",
    category: "Pembersih wajah",
    ingredients: ["Glycerin", "Sodium PCA", "Panthenol", "Niacinamide"],
    skinTypes: ["normal", "oily"],
    note: "Pembersih wajah yang tercantum pada daftar skincare kulit kusam."
  }),
  new SkincareProduct({
    rank: 6,
    brand: "Anua",
    name: "10+ Niacinamide 10 + TXA 3 Serum",
    category: "Serum",
    ingredients: ["Niacinamide", "Tranexamic acid", "Hyaluronic acid", "Ceramide"],
    skinTypes: ["normal", "dry"],
    note: "Serum dengan beberapa bahan yang tercantum di tabel artikel; periksa toleransi kulit sebelum mencoba."
  }),
  new SkincareProduct({
    rank: 7,
    brand: "Avoskin",
    name: "Your Skin Bae Vitamin C 3% + Niacinamide 2% Serum",
    category: "Serum",
    ingredients: ["Vitamin C", "Niacinamide"],
    skinTypes: ["normal", "oily"],
    note: "Serum yang tercantum pada artikel sebagai pilihan dengan vitamin C."
  })
]);

const strategyTypes = Object.freeze({
  normal: NormalSkinStrategy,
  dry: DrySkinStrategy,
  oily: OilySkinStrategy,
  combination: CombinationSkinStrategy,
  sensitive: SensitiveSkinStrategy
});

function createStrategy(profile) {
  const Strategy = strategyTypes[profile.skinType];
  if (!Strategy) throw new TypeError("Strategi untuk tipe kulit belum tersedia.");
  return new Strategy(profile);
}

const quiz = document.querySelector("#skin-quiz");
const result = document.querySelector("#skin-result");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderProducts(products, list) {
  list.replaceChildren();

  for (const product of products) {
    const card = makeElement("article", "product-card");
    const top = makeElement("div", "product-card-top");
    top.append(
      makeElement("span", "product-rank", `SUMBER #${String(product.rank).padStart(2, "0")}`),
      makeElement("span", "product-category", product.category)
    );

    const brand = makeElement("p", "product-brand", product.brand);
    const name = makeElement("h5", "product-name", product.name);
    const note = makeElement("p", "product-note", product.note);
    const ingredientList = makeElement("div", "ingredient-list");

    for (const ingredient of product.ingredients) {
      ingredientList.append(makeElement("span", "", ingredient));
    }

    const source = makeElement("a", "product-source", "Lihat artikel sumber ↗");
    source.href = "https://id.my-best.com/139519";
    source.target = "_blank";
    source.rel = "noopener noreferrer";

    card.append(top, brand, name, note, ingredientList, source);
    list.append(card);
  }
}

if (quiz && result) {
  const resultTitle = result.querySelector("[data-result-title]");
  const resultDescription = result.querySelector("[data-result-description]");
  const resultAdvice = result.querySelector("[data-result-advice]");
  const sensitiveNote = result.querySelector("[data-sensitive-note]");
  const productResults = result.querySelector("#recommendation-results");
  const productCount = result.querySelector("[data-product-count]");
  const productList = result.querySelector("[data-product-list]");
  const productDisclosure = result.querySelector("[data-product-disclosure]");

  quiz.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!quiz.reportValidity()) return;

    const answers = new FormData(quiz);
    const skinType = answers.get("skinType");
    const hasSensitiveReactions = answers.get("sensitive") === "yes";
    const profile = new SkinProfile(skinType, hasSensitiveReactions);
    const guide = skinGuides[profile.skinType];
    const isSensitive = profile.sensitive || profile.skinType === "sensitive";
    const strategy = createStrategy(profile);
    const recommendations = isSensitive ? [] : strategy.recommend(productCatalog);

    resultTitle.textContent = hasSensitiveReactions && profile.skinType !== "sensitive"
      ? `${guide.title} dengan kecenderungan sensitif`
      : guide.title;
    resultDescription.textContent = guide.description;
    resultAdvice.replaceChildren(
      ...guide.advice.map((advice) => makeElement("li", "", advice))
    );

    sensitiveNote.hidden = !isSensitive;
    sensitiveNote.textContent = isSensitive
      ? "Karena kulitmu mudah bereaksi, kami tidak menandai contoh produk tertentu sebagai pasti aman. Utamakan formula sederhana, tanpa pewangi, dan kenalkan produk baru satu per satu."
      : "";

    productCount.textContent = recommendations.length
      ? `${recommendations.length} referensi`
      : "Utamakan kehati-hatian";
    productDisclosure.textContent = recommendations.length
      ? "Nama dan urutan sumber berasal dari artikel My-best tentang skincare untuk kulit kusam. Urutan di sana bukan skor kecocokan tipe kulit. Rona mengelompokkan contoh berdasarkan jenis produk dan tekstur; cek label, kandungan, dan kecocokan pribadi sebelum membeli."
      : "Kami belum mencantumkan produk bermerek sebagai rekomendasi untuk kulit sensitif, karena toleransi tiap orang berbeda. Mulai dari produk dasar tanpa pewangi dan konsultasikan ke dokter kulit bila reaksi berulang.";
    renderProducts(recommendations, productList);
    productResults.hidden = false;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.querySelector("#reset-quiz")?.addEventListener("click", () => {
    quiz.reset();
    result.hidden = true;
    productResults.hidden = true;
    quiz.querySelector('input[name="skinType"]').focus();
    quiz.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
