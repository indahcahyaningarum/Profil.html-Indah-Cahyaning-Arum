// Soal 1 - penentu grade
const nilai = 82;

if (nilai >= 85) {
    console.log("A");
} else if (nilai >= 70) {
    console.log("B");
} else if (nilai >= 55) {
    console.log("C");
} else {
    console.log("D");
}

// Soal 2 - Kalkulator Sederhana
const angka1 = 10;
const angka2 = 4;
const operator = "*";

switch (operator) {
    case "+":
        console.log(angka1 + angka2);
        break;

    case "-":
        console.log(angka1 - angka2);
        break;

    case "*":
        console.log(angka1 * angka2);
        break;

    case "/":
        console.log(angka1 / angka2);
        break;

    default:
        console.log("Operator tidak valid");
}

// Soal 3 - Deret Angka Genap
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Soal 4 - hitung mundur
let hitung = 10;

while (hitung >= 1) {
    console.log(hitung);
    hitung--;
}

console.log("Selesai!");
