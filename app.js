const express = require('express');
const mysql = require('mysql2'); // atau 'mysql'
const app = express();

// 1. BUAT KONEKSI DATABASE (ini yang hilang!)
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',        // sesuaikan dengan user MySQL kamu
  password: '',        // sesuaikan dengan password MySQL kamu
  database: 'dosen' // sesuaikan dengan nama database kamu
});

// Cek koneksi
db.connect(err => {
  if (err) {
    console.error('Koneksi database gagal:', err);
    return;
  }
  console.log('Database terhubung!');
});

app.use(express.json());

// 2. TAMBAHKAN ROUTE UNTUK ROOT (/)
app.get('/', (req, res) => {
  res.json({ message: 'API Dosen berjalan!' });
});

app.get("/dosen", (req, res) => {
  db.query('SELECT * FROM dosen', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.get('/dosen/:nidn', (req, res) => {
  db.query(
    'SELECT * FROM dosen WHERE nidn=?',
    [req.params.nidn],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

app.post('/dosen', (req, res) => {
  const data = req.body;
  db.query('INSERT INTO dosen SET ?', data, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Data dosen ditambahkan' });
  });
});

app.put('/dosen/:nidn', (req, res) => {
  db.query(
    'UPDATE dosen SET ? WHERE nidn=?',
    [req.body, req.params.nidn],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Data dosen diperbarui' });
    }
  );
});

app.delete('/dosen/:nidn', (req, res) => {
  db.query(
    'DELETE FROM dosen WHERE nidn=?',
    [req.params.nidn],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Data dosen dihapus' });
    }
  );
});

app.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
});