import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';

// 1. Conexión a la base de datos
// Usamos los datos que configuramos en el docker-compose.yml
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// 2. Método GET: Para LISTAR tareas
export async function GET() {
  try {
    // Le pedimos a la BD que nos traiga todas las tareas
    const result = await pool.query('SELECT * FROM tasks ORDER BY created_at DESC');
    // Devolvemos las tareas en formato JSON
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Error al obtener tareas' }, { status: 500 });
  }
}

// 3. Método POST: Para CREAR una tarea
export async function POST(request: NextRequest) {
  try {
    // Leemos los datos que nos envía el formulario
    const body = await request.json();
    const { title, priority } = body;

    // Validación simple
    if (!title) {
      return NextResponse.json({ error: 'El título es obligatorio' }, { status: 400 });
    }

    // Insertamos en la base de datos
    const result = await pool.query(
      'INSERT INTO tasks (title, priority) VALUES ($1, $2) RETURNING *',
      [title, priority || 'media']
    );

    // Devolvemos la tarea recién creada
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Error al crear tarea' }, { status: 500 });
  }
}