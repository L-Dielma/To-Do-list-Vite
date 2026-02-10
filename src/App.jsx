import './App.css'
import { useState, useEffect } from 'react';

function App() {
    const [tareas, setTareas] = useState(() => {
  const tareasGuardadas = localStorage.getItem("tareas");
  return tareasGuardadas ? JSON.parse(tareasGuardadas) : [];
});
    const [texto, setTexto] = useState("");
    useEffect(() => {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}, [tareas]);

function agregarTarea() {
  if (texto.trim() === "") return;

  setTareas([
    ...tareas,
    { id: Date.now(), texto, completada: false }
  ]);

  setTexto("");
}
function toggleCompletada(id) {
  setTareas(
    tareas.map(tarea =>
      tarea.id === id
        ? { ...tarea, completada: !tarea.completada }
        : tarea
    )
  );
}
  function borrarTarea(id) {
  setTareas(tareas.filter(tarea => tarea.id !== id));
}

return (
  <>
    <h1>Todo List</h1>

    <input
  value={texto}
  onChange={e => setTexto(e.target.value)}
  onKeyDown={e => {
    if (e.key === "Enter") {
      agregarTarea();
    }
  }}
  placeholder="Nueva tarea..."
/>

    <button onClick={agregarTarea}>
      Agregar
    </button>

{tareas.length === 0 ? (
  <p style={{ color: "#666", marginTop: "1rem" }}>
    No hay tareas todavía 
  </p>
) : (
  <ul>
    {tareas.map(tarea => (
      <li
        key={tarea.id}
        style={{
          textDecoration: tarea.completada ? "line-through" : "none"
        }}
      >
        <span
          onClick={() => toggleCompletada(tarea.id)}
          style={{ cursor: "pointer" }}
        >
          {tarea.texto}
        </span>

        <button onClick={() => borrarTarea(tarea.id)}>
          ❌
        </button>
      </li>
    ))}
  </ul>
)}
  </>
);
}
export default App
