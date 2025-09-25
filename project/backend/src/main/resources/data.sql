-- Insert sample schools
INSERT IGNORE INTO schools (id, name, address, phone, email, director, type, is_active, created_at, updated_at) VALUES
(1, 'Institución Educativa San José', 'Calle 123 #45-67, Bogotá', '3001234567', 'contacto@sanjose.edu.co', 'María García López', 'PUBLIC', true, NOW(), NOW()),
(2, 'Colegio Santa María', 'Carrera 89 #12-34, Medellín', '3009876543', 'info@santamaria.edu.co', 'Carlos Rodríguez Pérez', 'PRIVATE', true, NOW(), NOW()),
(3, 'Escuela Rural El Progreso', 'Vereda El Progreso, Municipio Rural', '3005555555', 'progreso@rural.edu.co', 'Ana Martínez Silva', 'PUBLIC', true, NOW(), NOW());

-- Insert sample subjects
INSERT IGNORE INTO subjects (id, name, description, color, is_active, created_at, updated_at) VALUES
(1, 'Matemáticas', 'Refuerzo en operaciones básicas, fracciones y geometría', '#FF6B6B', true, NOW(), NOW()),
(2, 'Español', 'Comprensión lectora, gramática y escritura', '#4ECDC4', true, NOW(), NOW()),
(3, 'Ciencias Naturales', 'Biología, física y química básica', '#45B7D1', true, NOW(), NOW()),
(4, 'Ciencias Sociales', 'Historia, geografía y cívica', '#96CEB4', true, NOW(), NOW()),
(5, 'Inglés', 'Vocabulario básico y gramática elemental', '#FFEAA7', true, NOW(), NOW());

-- Insert sample users (password is 'password123' encoded with BCrypt)
INSERT IGNORE INTO users (id, email, password, first_name, last_name, role, school_id, phone, is_active, email_verified, created_at, updated_at) VALUES
-- Admin user
(1, 'admin@altiusacademy.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Administrador', 'Sistema', 'ADMIN', NULL, '3001111111', true, true, NOW(), NOW()),

-- Coordinators
(2, 'coord.sanjose@altiusacademy.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Coordinador', 'San José', 'COORDINATOR', 1, '3002222222', true, true, NOW(), NOW()),
(3, 'coord.santamaria@altiusacademy.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Coordinador', 'Santa María', 'COORDINATOR', 2, '3003333333', true, true, NOW(), NOW()),

-- Teachers
(4, 'prof.matematicas@sanjose.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Laura', 'Hernández', 'TEACHER', 1, '3004444444', true, true, NOW(), NOW()),
(5, 'prof.espanol@sanjose.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Miguel', 'Torres', 'TEACHER', 1, '3005555555', true, true, NOW(), NOW()),
(6, 'prof.ciencias@santamaria.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Carmen', 'López', 'TEACHER', 2, '3006666666', true, true, NOW(), NOW()),

-- Students
(7, 'estudiante1@sanjose.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Juan', 'Pérez', 'STUDENT', 1, '3007777777', true, true, NOW(), NOW()),
(8, 'estudiante2@sanjose.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'María', 'González', 'STUDENT', 1, '3008888888', true, true, NOW(), NOW()),
(9, 'estudiante3@santamaria.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Carlos', 'Ramírez', 'STUDENT', 2, '3009999999', true, true, NOW(), NOW()),
(10, 'estudiante4@santamaria.edu.co', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Ana', 'Morales', 'STUDENT', 2, '3000000000', true, true, NOW(), NOW());

-- Insert sample tasks
INSERT IGNORE INTO tasks (id, title, description, type, content, correct_answer, points, due_date, is_active, teacher_id, subject_id, created_at, updated_at) VALUES
(1, 'Suma de Fracciones', 'Resuelve las siguientes sumas de fracciones', 'MULTIPLE_CHOICE', 
'{"question": "¿Cuánto es 1/2 + 1/4?", "options": ["1/6", "2/6", "3/4", "1/8"], "correctIndex": 2}', 
'3/4', 10, DATE_ADD(NOW(), INTERVAL 7 DAY), true, 4, 1, NOW(), NOW()),

(2, 'Comprensión Lectora', 'Lee el siguiente texto y responde las preguntas', 'MULTIPLE_CHOICE',
'{"question": "¿Cuál es la idea principal del texto?", "options": ["La importancia del agua", "Los animales del bosque", "El ciclo de la vida", "La conservación"], "correctIndex": 0}',
'La importancia del agua', 15, DATE_ADD(NOW(), INTERVAL 5 DAY), true, 5, 2, NOW(), NOW()),

(3, 'Estados de la Materia', 'Identifica los estados de la materia', 'TRUE_FALSE',
'{"question": "El agua puede existir en tres estados: sólido, líquido y gaseoso", "correctAnswer": true}',
'true', 8, DATE_ADD(NOW(), INTERVAL 10 DAY), true, 6, 3, NOW(), NOW()),

(4, 'Operaciones Básicas', 'Completa la operación matemática', 'FILL_BLANK',
'{"question": "Si tengo 15 manzanas y regalo 7, me quedan ___ manzanas", "blanks": [{"position": 0, "answer": "8"}]}',
'8', 12, DATE_ADD(NOW(), INTERVAL 3 DAY), true, 4, 1, NOW(), NOW());

-- Insert sample submissions
INSERT IGNORE INTO submissions (id, task_id, student_id, answer, score, status, feedback, submitted_at, graded_at, graded_by, is_correct, created_at, updated_at) VALUES
(1, 1, 7, '3/4', 10.0, 'GRADED', '¡Excelente! Respuesta correcta.', NOW(), NOW(), 4, true, NOW(), NOW()),
(2, 1, 8, '2/6', 0.0, 'GRADED', 'Incorrecto. Recuerda encontrar el denominador común.', NOW(), NOW(), 4, false, NOW(), NOW()),
(3, 2, 9, 'La importancia del agua', 15.0, 'GRADED', 'Muy bien, identificaste correctamente la idea principal.', NOW(), NOW(), 5, true, NOW(), NOW()),
(4, 3, 10, 'true', 8.0, 'GRADED', 'Correcto. El agua efectivamente tiene tres estados.', NOW(), NOW(), 6, true, NOW(), NOW()),
(5, 4, 7, '8', 12.0, 'GRADED', 'Perfecto. Dominas las operaciones de resta.', NOW(), NOW(), 4, true, NOW(), NOW());