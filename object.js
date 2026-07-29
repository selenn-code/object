//deklarasi object
const orang = {
    nama: "selen",
    umur: 10,
    hobi: "tuturuu",
};

//output
console.log(orang);
//dot notation
console.log(orang.nama);

//bracket notation
console.log(orang["umur"]);

//template literal
console.log(`Nama saya ${orang.nama}`);
console.log(`Umur saya ${orang.umur}`);
console.log(`Hobi saya ${orang.hobi}`);

//ubah nilai properti
orang.hobi = "makan";
console.log(orang);