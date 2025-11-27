CREATE DATABASE porsche_db;

USE porsche_db;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    contrasena VARCHAR(255) NOT NULL
);

CREATE USER 'usuario_web'@'localhost' IDENTIFIED BY 'pass123';

GRANT ALL PRIVILEGES ON porsche_db.* TO 'usuario_web'@'localhost';

FLUSH PRIVILEGES;



ALTER USER 'usuario_web'@'localhost' IDENTIFIED WITH mysql_native_password BY 'pass123';
FLUSH PRIVILEGES;

SELECT * FROM usuarios;

CREATE TABLE encuestas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  modelo VARCHAR(50) NOT NULL,
  opinion TEXT NOT NULL
);

SELECT * FROM encuestas;

ALTER TABLE usuarios
ADD COLUMN apellido VARCHAR(50) NOT NULL,
ADD COLUMN usuario VARCHAR(50) NOT NULL UNIQUE;

USE porsche_db

