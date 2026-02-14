import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

function CrearNota({ onGuardar, notaEditando, cancelarEdicion }) {

  const [form, setForm] = useState({
    nombreEstudiante: '',
    codigoEstudiante: '',
    emailEstudiante: '',
    nombreMateria: '',
    tipoExamen: '',
    nota: ''
  });

  /* ===============================
     PRECARGAR DATOS SI SE EDITA
  ================================ */
  useEffect(() => {
    if (notaEditando) {
      setForm({
        nombreEstudiante: notaEditando.nombreEstudiante || '',
        codigoEstudiante: notaEditando.codigoEstudiante || '',
        emailEstudiante: notaEditando.emailEstudiante || '',
        nombreMateria: notaEditando.nombreMateria || '',
        tipoExamen: notaEditando.tipoExamen || '',
        nota: notaEditando.nota || ''
      });
    }
  }, [notaEditando]);

  /* ===============================
     HANDLE CHANGE
  ================================ */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ===============================
     GUARDAR NOTA
  ================================ */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.nombreEstudiante ||
      !form.codigoEstudiante ||
      !form.emailEstudiante ||
      !form.nombreMateria ||
      !form.tipoExamen ||
      form.nota === ''
    ) {
      toast.error('Completa todos los campos');
      return;
    }

    if (Number(form.nota) > 5) {
      toast.error('La nota no puede ser mayor a 5');
      return;
    }

    if (Number(form.nota) < 0) {
      toast.error('La nota no puede ser negativa');
      return;
    }


    onGuardar({
      ...form,
      nota: Number(form.nota),
      fechaExamen: new Date().toISOString().split('T')[0]
    });

    setForm({
      nombreEstudiante: '',
      codigoEstudiante: '',
      emailEstudiante: '',
      nombreMateria: '',
      tipoExamen: '',
      nota: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <h3>{notaEditando ? 'Editar nota' : 'Asignar nota'}</h3>

      {/* NOMBRE ESTUDIANTE */}
      <input
        type="text"
        name="nombreEstudiante"
        placeholder="Nombre del estudiante"
        value={form.nombreEstudiante}
        onChange={handleChange}
      />

      {/* CÓDIGO ESTUDIANTE */}
      <input
        type="text"
        name="codigoEstudiante"
        placeholder="Código del estudiante"
        value={form.codigoEstudiante}
        onChange={handleChange}
      />

      {/* EMAIL ESTUDIANTE */}
      <input
        type="email"
        name="emailEstudiante"
        placeholder="Email del estudiante"
        value={form.emailEstudiante}
        onChange={handleChange}
      />

      {/* MATERIA */}
      <input
        type="text"
        name="nombreMateria"
        placeholder="Nombre de la materia"
        value={form.nombreMateria}
        onChange={handleChange}
      />

      {/* TIPO DE EXAMEN */}
      <select
        name="tipoExamen"
        value={form.tipoExamen}
        onChange={handleChange}
      >
        <option value="">Tipo de evaluación</option>
        <option value="Quiz">Quiz</option>
        <option value="Taller">Taller</option>
        <option value="Parcial">Parcial</option>
        <option value="Examen final">Examen final</option>
      </select>

      {/* NOTA */}
      <input
        type="number"
        name="nota"
        placeholder="Nota"
        step="0.1"
        min="0"
        value={form.nota}
        onChange={handleChange}
      />

      <button type="submit">
        {notaEditando ? 'Actualizar nota' : 'Guardar nota'}
      </button>

      {notaEditando && (
        <button
          type="button"
          className="btn btn-outline"
          onClick={cancelarEdicion}
        >
          Cancelar
        </button>
      )}
    </form>
  );
}

export default CrearNota;