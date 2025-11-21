const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

const mysql = require("mysql2");
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "inventario"
});

app.post("/create", (req, res)=>{
    const Usuario = req.body.Usuario
    const Contraseña = req.body.Contraseña

    db.query('INSERT INTO usuarios(Usuario, Contraseña) VALUES(?,?)', [Usuario, Contraseña],
        (err, result)=>{
            if (err) {
                console.log(err);
                res.status(500).send("Error al registrar el usuario")
            }
            else{
                res.send("Usuario registrado correctamente")
            }}
    )
})

app.post("/login", (req, res) => {
  const Usuario = req.body.Usuario;
  const Contraseña = req.body.Contraseña;

  console.log("Usuario recibido:", Usuario);
  console.log("Contraseña recibida:", Contraseña);

  db.query("SELECT * FROM usuarios WHERE Usuario = ? AND Contraseña = ?", [Usuario, Contraseña], 
    (err, result) => {
      console.log("Resultado de MySQL:", result);

    if (err) {
      console.log(err);
      res.status(500).send("Error en el servidor");
    } else if (result.length === 0) {
      res.status(401).send("Usuario o contraseña incorrectos");
    } else {
      res.send("Inicio de sesión exitoso");
    }
  });
});

app.listen(3001,()=>{
    console.log("corriendo en el puerto 3001")
})