const tugasInput = document.getElementById("tugasInput");
const tanggalInput = document.getElementById("tanggalInput");
const tambahBtn = document.getElementById("tambahBtn");
const daftarTugas = document.getElementById("daftarTugas");
const hapusSemuaBtn = document.getElementById("hapusSemua");
const filterStatus = document.getElementById("filterStatus");

let tugas = [];

tambahBtn.addEventListener("click", tambahTugas);
hapusSemuaBtn.addEventListener("click", hapusSemua);
filterStatus.addEventListener("change", tampilkanTugas);

function tambahTugas() {
    const nama = tugasInput.value.trim();
    const tanggal = tanggalInput.value;

    if (nama === "" || tanggal === "") {
        alert("Tugas dan Tanggal tidak boleh kososng!");
        return;
    }

    tugas.push({
        nama,
        tanggal,
        status: "belum"
    });

    tugasInput.value = "";
    tanggalInput.value = "";

    tampilkanTugas();
}

function tampilkanTugas() {
    daftarTugas.innerHTML = "";

    let data = tugas;

    if (filterStatus.value !== "semua") {
        data = tugas.filter(t => t.status === filterStatus.value);
    }

    if (data.length === 0) {
        daftarTugas.innerHTML = `
            <tr>
                <td colspan="4" class="kosong">Belum ada tugas</td>
            </tr>`;
        return;
    }

    data.forEach((item, index) => {
    daftarTugas.innerHTML += `
        <tr class="${item.status === 'selesai' ? 'baris-selesai' : ''}">
            <td>${item.nama}</td>
            <td>${item.tanggal}</td>
            <td>
                <span class="status ${item.status}"
                      onclick="ubahStatus(${index})"
                      style="cursor:pointer">
                    ${item.status === "belum" ? "Belum Selesai" : "Selesai"}
                </span>
            </td>
            <td>
                <button class="hapus" onclick="hapusTugas(${index})">Hapus</button>
            </td>
        </tr>
    `;
});

}

function ubahStatus(index) {
    tugas[index].status =
        tugas[index].status === "belum" ? "selesai" : "belum";
    tampilkanTugas();
}

function hapusTugas(index) {
    tugas.splice(index, 1);
    tampilkanTugas();
}

function hapusSemua() {
    tugas = [];
    tampilkanTugas();
}
