export default function Estudiante({estudiante, onEliminar}) {
  return (

    <li>
        <strong>{estudiante.nombre}</strong>{"--"}{estudiante.carrera}
        <button type = "button" onClick={() => onEliminar(estudiante)}>Eliminar</button> 
    </li>
    
  );
}