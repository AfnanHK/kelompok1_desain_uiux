// Dashboard admin: data contoh, disimpan di browser (localStorage)
const o = (kode, nama, kategori, harga, stok, minimum) => ({ kode, nama, kategori, harga, stok, minimum });
const AWAL = {
  obat: [o("OBT-001","Paracetamol 500 mg","Obat bebas",8500,128,20), o("OBT-002","Vitamin C 500 mg","Vitamin & suplemen",28000,64,15),
    o("OBT-003","Oralit 200 mL","Obat bebas",6000,8,15), o("OBT-004","Antiseptik Povidone Iodine","Perawatan luka",19500,5,10),
    o("OBT-005","Plester Luka Steril","Perawatan luka",12500,36,10), o("OBT-006","Vitamin D3 1000 IU","Vitamin & suplemen",42000,24,10),
    o("OBT-007","Ibuprofen 200 mg","Obat bebas terbatas",9000,4,10), o("OBT-008","Kasa Steril 10 × 10 cm","Perawatan luka",11000,3,10)],
  kategori: ["Obat bebas","Vitamin & suplemen","Perawatan luka","Obat bebas terbatas","Perawatan pribadi","Alat kesehatan"].map((nama) => ({ nama })),
  supplier: ["PT Sehat Sentosa","PT Medika Nusantara","CV Farma Jaya","PT Prima Alkes","PT Sumber Vitamin","CV Klinik Suplai"].map((nama) => ({ nama, kontak: "" })),
  transaksi: [{ nomor: "TRX-261212-036", keterangan: "Penjualan kasir 01", total: 76000 },
    { nomor: "TRX-261212-035", keterangan: "Penjualan kasir 01", total: 28000 },
    { nomor: "TRX-261212-034", keterangan: "Penjualan kasir 02", total: 54500 }]
};
// tiap halaman: sumber data dan kolom [kunci, label, angka?]
const HAL = {
  "Data obat": ["obat", [["kode","Kode"],["nama","Nama obat"],["kategori","Kategori"],["harga","Harga (Rp)",1],["stok","Stok",1],["minimum","Stok minimum",1]]],
  "Kategori obat": ["kategori", [["nama","Nama kategori"]]],
  "Supplier": ["supplier", [["nama","Nama supplier"],["kontak","Kontak"]]],
  "Transaksi": ["transaksi", [["nomor","Nomor"],["keterangan","Keterangan"],["total","Total (Rp)",1]]],
  "Persediaan stok": ["obat", [["kode","Kode"],["nama","Nama obat"],["stok","Stok",1],["minimum","Stok minimum",1]]]
};
const PER_HALAMAN = 6;
// Label dan keterangan di bawah judul tiap halaman
const KET = {
  "Data obat": ["MASTER DATA", "Kelola data obat, harga jual, dan status produk yang tampil di katalog."],
  "Kategori obat": ["MASTER DATA", "Kelompokkan produk apotek berdasarkan kategori."],
  "Supplier": ["MASTER DATA", "Kelola daftar pemasok obat."],
  "Transaksi": ["OPERASIONAL", "Catat dan pantau transaksi penjualan."],
  "Persediaan stok": ["OPERASIONAL", "Pantau stok dan batas minimum tiap obat."]
};
const kartuAngka = (l, v, i, w = "") => `<div class="col-md-4"><div class="card stat"><div class="card-body"><div class="d-flex justify-content-between">${l}<span class="ik ${w}"><i class="fas fa-${i}"></i></span></div><b>${v}</b></div></div></div>`;
let data = structuredClone(AWAL);
try { data = JSON.parse(localStorage.getItem("pharmacare-v2")) || data; } catch {}
const simpan = () => { try { localStorage.setItem("pharmacare-v2", JSON.stringify(data)); } catch {} };
const aman = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const menipis = (d) => d.stok < d.minimum;
let hal = "Ringkasan", kata = "", status = "", halaman = 1;

const beritahu = (pesan) => $(document).Toasts("create", { title: pesan, class: "bg-success", autohide: true, delay: 2500 });

function tampil() {
  const utama = !HAL[hal];
  $("#ringkasan").prop("hidden", !utama);
  $("#kelola").prop("hidden", utama);
  $("#judul").text(utama ? "Dashboard admin" : hal);
  $("#jejak").text(hal);
  $("#label").text(utama ? "RINGKASAN OPERASIONAL" : KET[hal][0]);
  $("#ket").text(utama ? "Selamat datang, Nadia. Pantau penjualan dan persediaan apotek Anda." : KET[hal][1]);
  // Tombol di kanan judul: pintasan di dashboard, "Tambah" di halaman data
  $("#aksi").prop("hidden", hal === "Persediaan stok").removeAttr("data-hal data-ubah")
    .attr(utama ? { "data-hal": "Data obat" } : { "data-ubah": -1 })
    .html(utama ? "Kelola data obat" : '<i class="fas fa-plus mr-1"></i>Tambah');
  $(".nav-link[data-hal]").removeClass("active").filter(`[data-hal="${hal}"]`).addClass("active");
  if (utama) {
    $("#n-obat").text(data.obat.length);
    $("#n-menipis").text(data.obat.filter(menipis).length + " SKU");
    $("#menipis").html(data.obat.filter(menipis).map((d) => `<li class="list-group-item">${aman(d.nama)}<span class="badge badge-warning float-right">${d.stok} tersisa</span></li>`).join(""));
    return;
  }
  const obat = HAL[hal][0] === "obat", stok = hal === "Persediaan stok";
  const ringkas = hal === "Data obat" ? `<div class="row">${kartuAngka("Total obat aktif", data.obat.length, "pills")}${kartuAngka("Kategori obat", data.kategori.length, "tag", "biru")}${kartuAngka("Perlu restok", data.obat.filter(menipis).length + " SKU", "exclamation-triangle", "kuning")}</div>` : "";
  $("#kelola").html(ringkas + `<div class="card"><div class="card-header d-flex flex-wrap align-items-center">
      <input id="cari-data" type="search" class="form-control w-auto mr-2" placeholder="Cari ${hal.toLowerCase()}…" aria-label="Cari" value="${aman(kata)}">
      ${obat ? '<select id="status" class="form-control w-auto"><option value="">Semua status</option><option value="aktif">Aktif</option><option value="menipis">Menipis</option></select>' : ""}
    </div><div id="tabel"></div></div>`);
  $("#status").val(status);
  tabel();
}

// Tabel dirender terpisah agar kursor tetap di kolom pencarian saat mengetik.
function tabel() {
  const [kunci, kolom] = HAL[hal], obat = kunci === "obat", stok = hal === "Persediaan stok";
  const hasil = data[kunci].map((d, i) => [d, i]).filter(([d]) =>
    kolom.some(([k]) => String(d[k] ?? "").toLowerCase().includes(kata.toLowerCase())) &&
    (!status || !obat || (menipis(d) ? "menipis" : "aktif") === status));
  const jumlah = Math.max(1, Math.ceil(hasil.length / PER_HALAMAN));
  halaman = Math.min(halaman, jumlah);
  const baris = hasil.slice((halaman - 1) * PER_HALAMAN, halaman * PER_HALAMAN).map(([d, i]) => `<tr>${kolom.map(([k]) => `<td>${aman(d[k])}</td>`).join("")}
    ${obat ? `<td><span class="badge badge-${menipis(d) ? "warning" : "success"}">${menipis(d) ? "Menipis" : "Aktif"}</span></td>` : ""}
    <td class="text-right text-nowrap"><button class="btn btn-sm btn-outline-success" data-ubah="${i}" aria-label="Ubah"><i class="fas fa-pen"></i></button>
    ${stok ? "" : `<button class="btn btn-sm btn-outline-danger" data-hapus="${i}" aria-label="Hapus"><i class="fas fa-trash"></i></button>`}</td></tr>`).join("");
  $("#tabel").html(`<div class="table-responsive"><table class="table table-striped table-hover mb-0"><thead><tr>${kolom.map((k) => `<th>${k[1]}</th>`).join("")}${obat ? "<th>Status</th>" : ""}<th class="text-right">Aksi</th></tr></thead>
    <tbody>${baris || '<tr><td colspan="9" class="text-center text-muted">Data tidak ditemukan.</td></tr>'}</tbody></table></div>
    <div class="card-footer d-flex justify-content-between align-items-center"><span>${hasil.length} data</span><ul class="pagination pagination-sm mb-0">${Array.from({ length: jumlah }, (_, n) =>
      `<li class="page-item ${n + 1 === halaman ? "active" : ""}"><a class="page-link" href="#" data-no="${n + 1}">${n + 1}</a></li>`).join("")}</ul></div>`);
}

const kepala = (t) => `<div class="modal-header"><h5 class="modal-title">${t}</h5><button type="button" class="close" data-dismiss="modal">&times;</button></div>`;

function form(i) {
  const [kunci, kolom] = HAL[hal], d = data[kunci][i] || {};
  $("#isi-modal").html(`<form>${kepala(`${i < 0 ? "Tambah" : "Ubah"} ${hal.toLowerCase()}`)}<div class="modal-body">${kolom.map(([k, label, angka]) =>
    `<div class="form-group"><label>${label}</label><input class="form-control" name="${k}" ${angka ? 'type="number" min="0"' : ""} ${k === "kontak" ? "" : "required"} value="${aman(d[k])}"></div>`).join("")}</div>
    <div class="modal-footer"><button type="button" class="btn btn-default" data-dismiss="modal">Batal</button><button class="btn btn-success">Simpan</button></div></form>`);
  $("#isi-modal form").on("submit", (e) => {
    e.preventDefault();
    const baru = { ...d };
    for (const [k, , angka] of kolom) { const v = e.target.elements[k].value.trim(); baru[k] = angka ? Number(v) : v; }
    if (i < 0) data[kunci].unshift(baru); else data[kunci][i] = baru;
    simpan(); $("#modal").modal("hide"); tampil();
    beritahu(i < 0 ? "Data ditambahkan" : "Perubahan disimpan");
  });
  $("#modal").modal("show");
}

function hapus(i) {
  const kunci = HAL[hal][0], d = data[kunci][i];
  $("#isi-modal").html(`${kepala("Hapus data")}<div class="modal-body">Hapus <b>${aman(d.nama || d.nomor)}</b>?</div>
    <div class="modal-footer"><button class="btn btn-default" data-dismiss="modal">Batal</button><button class="btn btn-danger" id="ya">Hapus</button></div>`);
  $("#ya").on("click", () => { data[kunci].splice(i, 1); simpan(); $("#modal").modal("hide"); tampil(); beritahu("Data dihapus"); });
  $("#modal").modal("show");
}

$(document)
  .on("click", "[data-hal]", function (e) { e.preventDefault(); hal = $(this).attr("data-hal"); kata = status = ""; halaman = 1; tampil(); })
  .on("click", "[data-ubah]", function () { form(Number($(this).attr("data-ubah"))); })
  .on("click", "[data-hapus]", function () { hapus(Number($(this).attr("data-hapus"))); })
  .on("click", "[data-no]", function (e) { e.preventDefault(); halaman = Number($(this).data("no")); tabel(); })
  .on("input", "#cari-data", function () { kata = this.value.trim(); halaman = 1; tabel(); })
  .on("change", "#status", function () { status = this.value; halaman = 1; tabel(); });
$("#keluar").on("click", () => sessionStorage.removeItem("masuk"));

new Chart(document.getElementById("grafik"), {
  type: "line",
  data: { labels: ["6 Des","7 Des","8 Des","9 Des","10 Des","11 Des","12 Des"],
    datasets: [{ label: "Pendapatan (Rp)", data: [900000,1100000,1050000,1300000,1200000,1500000,1400000], borderColor: "#08765a", backgroundColor: "rgba(8,118,90,.12)", fill: true }] },
  options: { scales: { y: { beginAtZero: true } }, plugins: { legend: { position: "bottom" } } }
});
tampil();
