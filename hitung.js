function hitung() {
  let nama = document.getElementById("nama").value;
  let menuSelect = document.getElementById("menu");
  let menuText = menuSelect.options[menuSelect.selectedIndex].text;
  let harga = parseInt(menuSelect.value);
  let jumlah = parseInt(document.getElementById("jumlah").value);

  if (!nama || !harga || !jumlah) {
    alert("Harap isi semua data!");
    return;
  }

  let total = harga * jumlah;

  function formatRupiah(angka) {
    return angka.toLocaleString("id-ID");
  }

  document.getElementById("output").innerHTML = `
         <p>Nama Pelanggan: ${nama}</p>
         <p>Pilihan Menu: ${menuText}</p>
         <p>Harga: ${formatRupiah(harga)}</p>
         <p>Jumlah: ${jumlah}</p>
         <p>Total Harga: ${formatRupiah(total)}</p>
      `;
}
