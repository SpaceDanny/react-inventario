import './App.css';
import { useState } from 'react';
import Axios from 'axios';

function App() {

  const [Usuario, setUsuario] = useState("")
  const [Contraseña, setContraseña] = useState("")

  const [loginUsuario, setLoginUsuario] = useState("");
  const [loginContraseña, setLoginContraseña] = useState("");

  const [mensajeLogin, setMensajeLogin] = useState("");

  //crear una cuenta
  const addUser = ()=> { 
    Axios.post("http://localhost:3001/create",{
      Usuario:Usuario,
      Contraseña: Contraseña
    }).then(()=>{
      alert("Usuario registrado");
      window.location.reload();
    }).catch((error)=>{
      console.error("Error al registrar usuario:", error);
    })
   }

  //ingresar con una cuenta
  const loginUser = () => {
    Axios.post("http://localhost:3001/login", {
      Usuario: loginUsuario,
      Contraseña: loginContraseña
    }).then((response) => {
      setMensajeLogin(response.data);
    })
    .catch((error) => {
    if (error.response) {
      setMensajeLogin(error.response.data);
    } else {
      setMensajeLogin("Error al conectar con el servidor");
    }
  });
};

  return (
    <div className="App">
      <div className='contenedor'>

        {/* --- LOGIN --- */}
        <div className='login'>
          <h2>Iniciar Sesión</h2>
          <label>
            Usuario: 
            <input 
              type="text"
              onChange={(event)=> setLoginUsuario(event.target.value)}
            />
          </label>
          <br/>
          <label>
            Contraseña: 
            <input 
              type="password"
              onChange={(event)=> setLoginContraseña(event.target.value)}
            />
          </label>
          <br/>
          <button onClick={loginUser}>Entrar</button>

          {/* Aquí aparece el mensaje */}
          <p className="mensaje">{mensajeLogin}</p>
        </div>
        

        {/* --- REGISTRO --- */}
        <div className='registro'>
          <h2>Crear Cuenta</h2>
          <label>
            Usuario: 
            <input 
              type="text"
              onChange={(event)=> setUsuario(event.target.value)}
            />
          </label>
          <br/>
          <label>
            Contraseña: 
            <input 
              type="password"
              onChange={(event)=> setContraseña(event.target.value)}
            />
          </label>
          <br/>
          <button onClick={addUser}>Crear cuenta</button>
        </div>
      </div>
    </div>
  );
}

export default App;