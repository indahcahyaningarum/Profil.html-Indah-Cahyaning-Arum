// Validasi form kontak — Tugas Minggu 11
// Menggunakan document.querySelector() dan addEventListener()

const form = document.querySelector("#form-kontak");
const inputNama = document.querySelector("#nama");
const inputEmail = document.querySelector("#email");
const inputPesan = document.querySelector("#pesan");
const statusForm = document.querySelector("#status-form");

const errorNama = document.querySelector("#error-nama");
const errorEmail = document.querySelector("#error-email");
const errorPesan = document.querySelector("#error-pesan");

const MIN_PESAN = 10;

// Menampilkan / menghapus pesan error di halaman (bukan lewat alert)
function tampilkanError(input, elemenError, pesan) {
    elemenError.textContent = pesan;
    input.classList.add("tidak-valid");
    input.classList.remove("valid");
    input.setAttribute("aria-invalid", "true");
}

function hapusError(input, elemenError) {
    elemenError.textContent = "";
    input.classList.remove("tidak-valid");
    input.classList.add("valid");
    input.removeAttribute("aria-invalid");
}

function resetTampilan(input, elemenError) {
    elemenError.textContent = "";
    input.classList.remove("tidak-valid", "valid");
    input.removeAttribute("aria-invalid");
}

// Fungsi validasi per field: mengembalikan true jika valid
function validasiNama() {
    const nilai = inputNama.value.trim();
    if (nilai === "") {
        tampilkanError(inputNama, errorNama, "Nama tidak boleh kosong.");
        return false;
    }
    hapusError(inputNama, errorNama);
    return true;
}

function validasiEmail() {
    const nilai = inputEmail.value.trim();
    if (nilai === "") {
        tampilkanError(inputEmail, errorEmail, "Email tidak boleh kosong.");
        return false;
    }
    if (!nilai.includes("@")) {
        tampilkanError(inputEmail, errorEmail, "Email harus mengandung karakter @.");
        return false;
    }
    hapusError(inputEmail, errorEmail);
    return true;
}

function validasiPesan() {
    const nilai = inputPesan.value.trim();
    if (nilai === "") {
        tampilkanError(inputPesan, errorPesan, "Pesan tidak boleh kosong.");
        return false;
    }
    if (nilai.length < MIN_PESAN) {
        tampilkanError(
            inputPesan,
            errorPesan,
            "Pesan minimal " + MIN_PESAN + " karakter (saat ini " + nilai.length + ")."
        );
        return false;
    }
    hapusError(inputPesan, errorPesan);
    return true;
}

// 1. Event SUBMIT — preventDefault() di awal handler agar halaman tidak reload
form.addEventListener("submit", function (event) {
    event.preventDefault();

    statusForm.hidden = true;
    statusForm.textContent = "";

    // Semua validasi dijalankan (bukan berhenti di error pertama)
    // supaya semua pesan error tampil sekaligus.
    const namaValid = validasiNama();
    const emailValid = validasiEmail();
    const pesanValid = validasiPesan();

    if (namaValid && emailValid && pesanValid) {
        // Semua valid: pastikan tidak ada error tersisa, lalu tampilkan sukses
        resetTampilan(inputNama, errorNama);
        resetTampilan(inputEmail, errorEmail);
        resetTampilan(inputPesan, errorPesan);

        form.reset();

        statusForm.textContent = "Pesan berhasil dikirim!";
        statusForm.hidden = false;
        alert("Pesan berhasil dikirim!"); // alert hanya untuk notifikasi sukses
    } else {
        // Fokus ke field pertama yang bermasalah
        if (!namaValid) inputNama.focus();
        else if (!emailValid) inputEmail.focus();
        else inputPesan.focus();
    }
});

// 2. Event TAMBAHAN — validasi langsung saat pengguna pindah field (blur/change)
//    dan saat mengetik ulang pada field yang sedang bermasalah (input).
const daftarField = [
    { input: inputNama, validasi: validasiNama },
    { input: inputEmail, validasi: validasiEmail },
    { input: inputPesan, validasi: validasiPesan },
];

daftarField.forEach(function (field) {
    field.input.addEventListener("blur", function () {
        // Jangan menegur field yang belum disentuh sama sekali
        if (field.input.value.trim() !== "" || field.input.classList.contains("tidak-valid")) {
            field.validasi();
        }
    });

    field.input.addEventListener("change", field.validasi);

    field.input.addEventListener("input", function () {
        statusForm.hidden = true;
        if (field.input.classList.contains("tidak-valid")) {
            field.validasi(); // error hilang langsung ketika sudah diperbaiki
        }
    });
});
