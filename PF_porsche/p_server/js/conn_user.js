const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'usuario_web',
    password: 'pass123',
    database: 'porsche_db'
});

connection.connect((err) => {
    if (err) {
        console.error('Error conectando a la base: ' + err.stack);
        return;
    }
    console.log('Conectado a MySQL como id ' + connection.threadId);
});

module.exports = connection;
