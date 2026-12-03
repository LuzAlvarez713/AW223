import  Estudiantes from "./components/Estudiante";
import "./App.css";
import {useState, useEffect} from "react";
import { obtenerEstudiantes, guardarEstudiante, eliminarEstudiante } from "../src/services/estudianteService";

export default function App() {

  const [estudiantes, setEstudiantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [carrera, setCarrera] = useState("");

  const cargaEstudiantes = async () => {
    try {
      const datos = await obtenerEstudiantes();
      setEstudiantes(datos);
    } catch (error) {
      console.error("Error al obtener estudiantes:", error);
    }
  };

  useEffect(() => {cargaEstudiantes();}, []);

  //Manejo de envio del formulario
  const handleAgregar = async (e) => {
  e.preventDefault();

  if (nombre.trim() === "" || carrera.trim() === "") {
    alert("Completa nombre y carrera");
    return;
  }

  try {
    await guardarEstudiante(nombre, carrera);
    setNombre("");
    setCarrera("");
    cargaEstudiantes();

  } catch (error) {
    console.error("Error al guardar:", error);
  }
};


  //Manejador para eliminar
  const handleEliminar = async (estudiante) => {
    const confirmar = window.confirm(`¿Estás seguro que deseas eliminar a ${estudiante.nombre}?`);
    if (!confirmar) return
      try {
        await eliminarEstudiante(estudiante.id);
        cargaEstudiantes();
      } catch (error) {
        console.error("Error al eliminar estudiante:", error);
      }
  };


  return (
    <main className="contenedor">
      <h1>Lista de Estudiantes</h1>
    
      <form onSubmit={handleAgregar}>
        <input type="text" placeholder=" Escribe nombre" 
        value={nombre} 
        onChange={(e) => setNombre(e.target.value)} 
        />
        <input type="text" placeholder="Escribe carrera" 
        value={carrera} 
        onChange={(e) => setCarrera(e.target.value)} />
        <button type="submit">Agregar</button>
      </form>

      <h2> Estudiantes Registrados</h2>

      <ul>
        { estudiantes.map((estudiante) => (
           <Estudiantes 
           key={estudiante.id} 
           estudiante={estudiante}
           onEliminar={handleEliminar}  
           />
          ))
        }
      </ul>

      <p> Total de estudiantes: {estudiantes.length} </p>
    </main>
  );
}

