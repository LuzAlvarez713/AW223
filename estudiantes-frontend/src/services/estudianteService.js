// Servidor Backend: http://localhost:5000
const API_URL = 'http://localhost:5000';

// Servicio 1: Petición para consultar todos los estudiantes
export const obtenerEstudiantes = async () => {
    const respuesta = await fetch(`${API_URL}/consultaTodo`);
    if (!respuesta.ok) {
        throw new Error('No se contestó la consulta');
    }
    return await respuesta.json();
};

// Servicio 2: Peticion para guardar un estudiante
export const guardarEstudiante = async (nombre, carrera) => {
   const formData = new FormData();
   formData.append('txtNombre', nombre);
   formData.append('txtCarrera', carrera);

   const respuesta = await fetch(`${API_URL}/guardarAlumno`, {
       method: 'POST',
       body: formData
   });

    if (!respuesta.ok) {
        throw new Error('No se contestó el insert');
    }
    return await respuesta.json();
};

// Servicio 3: Peticion para eliminar un estudiante
export const eliminarEstudiante = async (id) => {
    const respuesta = await fetch(`${API_URL}/eliminararAlumno/${id}`, {
        method: 'PUT'
    });
    if (!respuesta.ok) {
        throw new Error('No se contestó el delete');
    }
    return await respuesta.json();
};
