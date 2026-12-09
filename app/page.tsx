'use client'; // ¡IMPORTANTE! Esto le dice a Next.js que este archivo usa interactividad (React)

import { useState, useEffect } from 'react';

// Definimos cómo se ve una "Tarea" (igual que en la base de datos)
interface Task {
  id: number;
  title: string;
  priority: string;
}

export default function Home() {
  // 1. ESTADOS: La memoria de nuestra aplicación
  const [tasks, setTasks] = useState<Task[]>([]); // Lista de tareas
  const [loading, setLoading] = useState(true);   // ¿Está cargando?
  const [error, setError] = useState<string | null>(null); // ¿Hubo un error?
  
  // Estados para el formulario
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('media');

  // 2. EFECTO: Se ejecuta automáticamente cuando la página carga
  useEffect(() => {
    fetchTasks();
  }, []);

  // Función para traer tareas de la API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/tasks');
      if (!res.ok) throw new Error('Error al cargar');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      setError('No se pudieron cargar las tareas. ¿Está corriendo la base de datos?');
    } finally {
      setLoading(false);
    }
  };

  // Función para crear una nueva tarea
  const createTask = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita que la página se recargue
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, priority }),
      });
      if (!res.ok) throw new Error('Error al crear');
      
      setTitle(''); // Limpiar el input
      fetchTasks(); // Recargar la lista
    } catch (err) {
      setError('Error al crear la tarea');
    }
  };

  // 3. INTERFAZ (HTML/JSX): Lo que el usuario ve
  return (
    <main className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div className="w-full max-w-2xl bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">📝 TaskFlow</h1>

        {/* Formulario */}
        <form onSubmit={createTask} className="flex gap-2 mb-8">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="¿Qué tienes que hacer hoy?"
            className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2 bg-white"
          >
            <option value="alta">🔴 Alta</option>
            <option value="media">🟡 Media</option>
            <option value="baja">🟢 Baja</option>
          </select>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
            Agregar
          </button>
        </form>

        {/* Manejo de Estados (Lo que pide tu guía de práctica) */}
        {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>}
        
        {loading ? (
          <p className="text-center text-gray-500">Cargando tareas...</p>
        ) : tasks.length === 0 ? (
          <p className="text-center text-gray-400">No hay tareas. ¡Agrega la primera!</p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li key={task.id} className="flex justify-between items-center p-4 border rounded hover:bg-gray-50">
                <span className="font-medium text-gray-700">{task.title}</span>
                <span className={`text-xs px-2 py-1 rounded ${
                  task.priority === 'alta' ? 'bg-red-100 text-red-800' :
                  task.priority === 'media' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {task.priority.toUpperCase()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}