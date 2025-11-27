const express = require('express');
const cors = require('cors');
const app = express();
const connection = require('./conn_user.js');

app.use(cors());         
app.use(express.json()); 

// registrar usuarios
app.post('/register', (req, res) => {
    const { nombre, apellido, correo, usuario, contrasena } = req.body;
    const sql = 'INSERT INTO usuarios (nombre, apellido, correo, usuario, contrasena) VALUES (?, ?, ?, ?, ?)';
    connection.query(sql, [nombre, apellido, correo, usuario, contrasena], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).send('El correo o usuario ya existe, intenta con otros datos.');
            }
            console.error('Error al insertar usuario:', err);
            return res.status(500).send('Error en base de datos');
        }
        res.send('Usuario registrado');
    });
});

// login
app.post('/login', (req, res) => {
    const { usuario, contrasena } = req.body;
    const sql = 'SELECT * FROM usuarios WHERE (usuario = ? OR correo = ?) AND contrasena = ?';
    connection.query(sql, [usuario, usuario, contrasena], (err, results) => {
        if (err) {
            console.error('Error en base de datos:', err);
            return res.status(500).send('Error en base de datos');
        }
        if (results.length > 0) {
            res.send('ok');
        } else {
            res.status(401).send('Login incorrecto');
        }
    });
});


app.post('/encuesta', (req, res) => {
  const { nombre, modelo, opinion } = req.body;
  const sql = 'INSERT INTO encuestas (nombre, modelo, opinion) VALUES (?, ?, ?)';
  connection.query(sql, [nombre, modelo, opinion], (err, result) => {
    if (err) {
      console.error('Error guardando encuesta:', err);
      return res.status(500).send('Error en base de datos');
    }
    res.send('Encuesta guardada');
  });
});


// Obtener todos los comentarios
app.get('/encuestas', (req, res) => {
  connection.query('SELECT * FROM encuestas ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).send('Error BD');
    res.json(results);
  });
});


app.delete('/encuesta/:id', (req, res) => {
  connection.query('DELETE FROM encuestas WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).send('Error BD');
    res.send('Eliminado');
  });
});


app.put('/encuesta/:id', (req, res) => {
  const { nombre, modelo, opinion } = req.body;
  connection.query('UPDATE encuestas SET nombre=?, modelo=?, opinion=? WHERE id=?', [nombre, modelo, opinion, req.params.id], (err) => {
    if (err) return res.status(500).send('Error BD');
    res.send('Editado');
  });
});


app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});
