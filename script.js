const PRODUK = [
  { img: "para", kat: "Obat bebas", nama: "Paracetamol 500 mg", harga: "Rp8.500", satuan: "strip", stok: 128 },
  { img: "vitc", kat: "Vitamin & suplemen", nama: "Vitamin C 500 mg", harga: "Rp28.000", satuan: "botol", stok: 64, promo: "PROMO · HEMAT Rp5.000" },
  { img: "oral", kat: "Obat bebas", nama: "Oralit 200 mL", harga: "Rp6.000", satuan: "sachet", stok: 8 },
  { img: "iod", kat: "Perawatan luka", nama: "Antiseptik Povidone Iodine", harga: "Rp19.500", satuan: "botol", stok: 5 },
  { img: "plester", kat: "Perawatan luka", nama: "Plester Luka Steril", harga: "Rp12.500", satuan: "kotak", stok: 36 },
  { img: "vitd", kat: "Vitamin & suplemen", nama: "Vitamin D3 1000 IU", harga: "Rp42.000", satuan: "botol", stok: 24 }
];

// Setiap angka menunjuk ke produk yang ditampilkan pada satu halaman carousel.
const SLIDE = [[0, 1, 2, 3], [4, 5, 0, 2]];
let aktif = 0;

const $ = (s) => document.querySelector(s);
const grid = $("#produk-grid");
const dialog = $("#dialog");

// Satu renderer dipakai untuk kartu ringkas beranda dan kartu lengkap katalog.
const kartu = (i, lengkap) => {
  const p = PRODUK[i];
  const promo = p.promo && !lengkap ? `<span class="absolute left-3 top-3 rounded bg-orange-800 px-2 py-1 text-xs font-bold text-white">${p.promo}</span>` : "";
  const tombolKeranjang = lengkap ? `<button class="tombol-utama h-8 text-xs" data-tambah="${i}">+ Keranjang</button>` : "";

  return `<article class="rounded-xl border border-garis bg-white p-3">
    <div class="relative"><img class="h-36 w-full rounded-lg object-cover" src="assets/${p.img}.png" alt="${p.nama}">${promo}</div>
    <small class="mt-2 block font-semibold text-hijau">${p.kat}</small>
    <h3 class="font-bold text-gelap">${p.nama}</h3>
    <div class="mt-2 flex flex-wrap items-center justify-between gap-2">
      <span class="text-sm"><b class="text-gelap">${p.harga}</b>${lengkap ? ` per ${p.satuan}` : ""}</span>
      <span class="flex gap-1">${tombolKeranjang}<button class="tombol h-8 text-xs" data-detail="${i}">Detail</button></span>
    </div>
  </article>`;
};

function tampilkan() {
  grid.innerHTML = SLIDE[aktif].map((i) => kartu(i)).join("");
  $("#halaman").textContent = `0${aktif + 1} / 0${SLIDE.length}`;
}

function geser(arah) {
  aktif = (aktif + arah + SLIDE.length) % SLIDE.length;
  tampilkan();
}

const angka = (p) => Number(p.harga.replace(/\D/g, ""));

function saring() {
  const kata = $("#kata").value.trim().toLowerCase();
  const kat = $("#kategori").value;
  const urut = $("#urut").value;
  const hasil = PRODUK.map((p, i) => i).filter((i) =>
    PRODUK[i].nama.toLowerCase().includes(kata) && (!kat || PRODUK[i].kat === kat));
  if (urut === "murah") hasil.sort((a, b) => angka(PRODUK[a]) - angka(PRODUK[b]));
  if (urut === "mahal") hasil.sort((a, b) => angka(PRODUK[b]) - angka(PRODUK[a]));
  if (urut === "nama") hasil.sort((a, b) => PRODUK[a].nama.localeCompare(PRODUK[b].nama));
  grid.innerHTML = hasil.map((i) => kartu(i, true)).join("") || "<p>Produk tidak ditemukan.</p>";
  $("#jumlah").textContent = `Menampilkan ${hasil.length} produk`;
}

function bukaDialog(judul, isi) {
  $("#dialog-judul").textContent = judul;
  $("#dialog-isi").innerHTML = isi.map((t) => `<p>${t}</p>`).join("");
  dialog.showModal();
}

// Tombol carousel beranda menampilkan kelompok produk sebelumnya atau berikutnya.
$('[aria-label="Sebelumnya"]')?.addEventListener("click", () => {
  geser(-1);
});
$('[aria-label="Berikutnya"]')?.addEventListener("click", () => {
  geser(1);
});

// Katalog
$("#cari")?.addEventListener("submit", (e) => { e.preventDefault(); saring(); });
$("#kata")?.addEventListener("input", saring);
$("#kategori")?.addEventListener("change", saring);
$("#urut")?.addEventListener("change", saring);

// Validasi login demo di sisi browser; produksi memerlukan autentikasi backend.
$("#form-masuk")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const username = form.elements.username.value.trim();
  const password = form.elements.password.value;

  if (username !== "Kelompok1" || password !== "Desainuiux") {
    $("#pesan").textContent = "Username atau kata sandi salah. Silakan coba lagi.";
    return;
  }

  sessionStorage.setItem("masuk", "ya");
  location.href = "dashboard.html";
});
$("#lupa")?.addEventListener("click", () => {
  $("#pesan").textContent = "Pemulihan kata sandi belum tersedia di prototipe ini.";
});

document.addEventListener("click", (e) => {
  const detail = e.target.closest("[data-detail]");
  if (detail) {
    const p = PRODUK[detail.dataset.detail];
    bukaDialog(p.nama, [p.kat, `<b>${p.harga} / ${p.satuan}</b>`, `${p.stok} ${p.satuan} tersedia`,
      "Periksa label kemasan dan tanyakan kepada apoteker untuk informasi penggunaan produk."]);
  }
  if (e.target.closest("[data-layanan]")) {
    e.preventDefault();
    bukaDialog("Layanan PharmaCare", [
      "<b>Informasi obat</b><br>Tanyakan penggunaan dan ketersediaan obat kepada apoteker.",
      "<b>Jam layanan</b><br>Senin–Sabtu · 08.00–21.00 WIB",
      "<b>Kontak apotek</b><br>halo@pharmacare.id · (021) 555 0182"]);
  }
});

if ($("#cari")) saring();
else if (grid) tampilkan();

// Keranjang dan pemesanan
const NOMOR_WA = "6283122036966"; // GANTI dengan nomor WhatsApp apotek
const keranjang = {};
const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const total = () => Object.entries(keranjang).reduce((t, [i, n]) => t + angka(PRODUK[i]) * n, 0);

function ubah(i, d) {
  const n = Math.min(PRODUK[i].stok, (keranjang[i] || 0) + d);
  if (n > 0) keranjang[i] = n; else delete keranjang[i];
  $("#buka-keranjang").textContent = `Keranjang (${Object.values(keranjang).reduce((a, b) => a + b, 0)})`;
  const baris = Object.entries(keranjang).map(([k, q]) => `<div class="flex items-center justify-between"><span>${PRODUK[k].nama}<br><b>${PRODUK[k].harga}</b></span>
    <span><button type="button" class="tombol h-8" data-ubah="${k}" data-d="-1" aria-label="Kurangi">−</button> ${q} <button type="button" class="tombol h-8" data-ubah="${k}" data-d="1" aria-label="Tambah">+</button></span></div>`);
  $("#isi-keranjang").innerHTML = baris.length ? baris.join("") + `<p><b>Total: ${rupiah(total())}</b></p>` : "<p>Keranjang masih kosong.</p>";
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-tambah]");
  if (t) ubah(t.dataset.tambah, 1);
  const u = e.target.closest("[data-ubah]");
  if (u) ubah(u.dataset.ubah, Number(u.dataset.d));
});
$("#buka-keranjang")?.addEventListener("click", () => { ubah(0, 0); $("#keranjang").showModal(); });
$("#tutup-keranjang")?.addEventListener("click", () => $("#keranjang").close());
$("#form-pesan")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!total()) return alert("Keranjang masih kosong.");
  const f = new FormData(e.target);
  if (f.get("cara") === "Diantar" && !f.get("alamat").trim()) return alert("Isi alamat pengantaran.");
  const daftar = Object.entries(keranjang).map(([i, n]) => `- ${PRODUK[i].nama} x${n} = ${rupiah(angka(PRODUK[i]) * n)}`).join("\n");
  const teks = `Halo PharmaCare, saya ingin memesan:\n${daftar}\nTotal: ${rupiah(total())}\nNama: ${f.get("nama")}\nHP: ${f.get("hp")}\n${f.get("cara")} ${f.get("alamat")}`;
  window.open(`https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`, "_blank", "noopener");
});
