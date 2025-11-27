INSERT INTO encuestas (nombre, modelo, opinion)
VALUES ('Juan', 'Porsche 911', 'Me encanta por su historia y diseño.');



SELECT * FROM encuestas;


UPDATE encuestas 
SET opinion = 'Ahora me gusta más el Taycan.'
WHERE id = 1;


DELETE FROM encuestas WHERE id = 6;




INSERT INTO encuestas (nombre, modelo, opinion) VALUES (?, ?, ?);