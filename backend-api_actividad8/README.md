

\# Sistema de Control de Rescate y Adopción Animal



API REST desarrollada para gestionar los casos de rescate animal mediante operaciones CRUD, utilizando Node.js, Express y PostgreSQL.



\## 1. Tecnologías utilizadas



Para el desarrollo del proyecto se utilizaron las siguientes tecnologías:



\- Node.js

\- Express

\- PostgreSQL

\- HTML5

\- CSS3

\- JavaScript

\- Postman



\## 2. Estructura del proyecto



El proyecto se encuentra organizado en tres carpetas principales:



\*\*Carpeta backend\*\*



Contiene los archivos necesarios para el funcionamiento del servidor y la API REST:



\- `src/config/`: contiene la configuración de la conexión con PostgreSQL.

\- `src/controllers/`: contiene las funciones encargadas de procesar las solicitudes.

\- `src/models/`: contiene las consultas SQL para gestionar los rescates.

\- `src/routes/`: contiene las rutas de la API REST.

\- `src/app.js`: configura la aplicación Express y sus servicios.

\- `src/server.js`: inicia el servidor.

\- `.env`: almacena las variables de conexión.

\- `.gitignore`: evita subir archivos innecesarios al repositorio.

\- `package.json`: contiene las dependencias y los comandos del proyecto.



\*\*Carpeta database\*\*



Contiene el archivo `schema.sql`, donde se encuentran las instrucciones SQL para crear la tabla `rescates`.



\*\*Carpeta frontend\*\*



Contiene las páginas que permiten utilizar el sistema desde el navegador:



\- `index.html`: muestra el panel principal y el resumen de los rescates.

\- `reportar.html`: contiene el formulario para registrar nuevos rescates.

\- `rescates.html`: muestra el listado de los casos registrados.

\- `style.css`: contiene los estilos de las páginas web.



También se incluye el archivo `README.md`, que presenta las instrucciones para configurar y ejecutar el proyecto.



\## 3. Configuración de PostgreSQL



Para utilizar el sistema, primero se debe crear una base de datos con el siguiente nombre:



```sql

CREATE DATABASE rescate\_animal\_db;

```



Después, se debe seleccionar la base de datos creada y ejecutar el contenido del archivo `database/schema.sql`.



Este archivo contiene la estructura de la tabla `rescates`, incluyendo sus campos, clave primaria y restricciones para los valores permitidos.



\## 4. Variables de entorno



Dentro de la carpeta `backend`, se debe crear un archivo llamado `.env` con la siguiente configuración:



```env

PORT=3000

DB\_HOST=localhost

DB\_PORT=5432

DB\_NAME=rescate\_animal\_db

DB\_USER=postgres

DB\_PASSWORD=TU\_CONTRASEÑA

```



Se debe reemplazar `TU\_CONTRASEÑA` por la contraseña configurada en PostgreSQL.



Estas variables permiten establecer la conexión entre el backend y la base de datos. Por seguridad, el archivo `.env` no debe subirse al repositorio de GitHub.



\## 5. Instalación de dependencias



Para instalar los paquetes necesarios para el funcionamiento del proyecto, se debe abrir una terminal dentro de la carpeta `backend` y ejecutar:



```bash

npm install

```



Este comando instala las dependencias definidas en el archivo `package.json`.



\## 6. Ejecución del servidor



Una vez instaladas las dependencias y configuradas las variables de entorno, se debe ejecutar el siguiente comando desde la carpeta `backend`:



```bash

npm start

```



El servidor estará disponible en la siguiente dirección:



http://localhost:3000



Para comprobar que la API está funcionando correctamente, se puede acceder a:



http://localhost:3000/api/estado



\## 7. Endpoints de la API REST



La API dispone de las siguientes rutas para administrar la información de los rescates:



&#x20;Método HTTP - Endpoint - Descripción -



\- GET - `/rescates` - Consulta todos los rescates registrados. 

\- GET - `/rescates/:id` - Consulta un rescate mediante su identificador.

\- POST - `/rescates` - Registra un nuevo rescate.

\- PUT - `/rescates/:id` - Actualiza la información de un rescate. 

\- DELETE - `/rescates/:id` - Elimina un rescate registrado. 



\## 8. Acceso al frontend



Con el servidor en funcionamiento, se puede acceder a las páginas del sistema desde el navegador:



\- \*\*Inicio:\*\* http://localhost:3000/

\- \*\*Reportar rescate:\*\* http://localhost:3000/reportar.html

\- \*\*Listado de rescates:\*\* http://localhost:3000/rescates.html



Estas páginas permiten consultar el resumen de los casos, registrar nuevos rescates y visualizar la información almacenada en PostgreSQL.



\## 9. Pruebas de la API



Las operaciones CRUD fueron comprobadas mediante Postman, realizando pruebas de registro, consulta, actualización y eliminación de rescates.



También se verificó el funcionamiento de las páginas web, comprobando la comunicación entre el frontend, el backend y la base de datos.



\## 10. Autor



Proyecto académico desarrollado para la asignatura Desarrollo de Sistemas Informáticos.



Universidad Técnica de Manabí (UTM).



