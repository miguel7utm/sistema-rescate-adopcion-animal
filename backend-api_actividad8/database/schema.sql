-- Base de datos: rescate_animal_db

-- Tabla para almacenar los casos de rescate
CREATE TABLE IF NOT EXISTS rescates (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descripcion TEXT NOT NULL,
    categoria VARCHAR(20) NOT NULL
        CHECK (categoria IN ('Perro', 'Gato', 'Silvestre')),
    urgencia VARCHAR(10) NOT NULL
        CHECK (urgencia IN ('Alta', 'Media', 'Baja')),
    estado VARCHAR(30) NOT NULL DEFAULT 'Rescatado'
        CHECK (estado IN (
            'Rescatado',
            'En Tratamiento',
            'En Adopción',
            'Adoptado'
        ))
);