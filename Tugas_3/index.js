//memanggil library express
const express = require('express');

// Membuat aplikasi express 
const app = express();

// Menentukan port server 
const port = 3000;

// Middleware untuk membaca data JSON dari request body 
app.use(express.json());

// Midleware agar file HTML bisa diakses lewat browser
app.use(express.static(__dirname));

// Menyimpan data sementara dalam array
let data = [];

// Variabel untuk membuat id otomatis
let id = 1;

//Read
// Mengambil dan menampilkan seluruh data
app.get('/data', (req, res) => {
    // req querry digunakan jika ada parameter tambahan di URL
    console.log(req.query);

    // Mengirim data dalam bentuk JSON ke frontend
    res.json(data);
});

// Create 
// Menambahkan data baru
app.post('/data', (req, res) => {
    // Membuat object baru dari data yang dikirim frontend
    const item = {
        id: id++,   //id bertambah otomatis
        nama: req.body.nama // mengambil nama dari body request
    };

    //Menyimpan data ke array
    data.push(item);

    // Mengirim data yang baru ditambahkan ke frontend
    res.json(item);
});

// Update
// Mengubah data berdasarkan id
app.put('/data/:id', (req, res) => {
    // Mencari data verdasarkan isi dari parameter URL
    const item = data.find(d => d.id == req.params.id);

    // Jika data ditemukan, ubah namanya
    if (item) {
        item.nama = req.body.nama;

        // Mengirim data yang sudah diubah
        res.json(item);
    }
});

// Delete 
// Menghapus data berdasarkan id
app.delete('/data/:id', (req, res) => {
    // Menghapus data dengan id tertentu
    data = data.filter(d => d.id != req.params.id);

    // Mengirim pesan ke frontend
    res.json({ pesan: 'data dihapus '});
});

// Menjalankan server
app.listen(port, () => {
    console.log(`Server jalan di http://localhost:${port}`);
});

