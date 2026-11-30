# 🐾 Vet San Francisco — Sistema de Gestión y Agendamiento de Citas

Proyecto web desarrollado para la gestión de servicios veterinarios, control de recursos (profesionales) y agendamiento de citas en línea, conectado a una base de datos en tiempo real con Firebase.

---

## 🚀 Características Principales

* **Autenticación de Usuarios:** Registro e inicio de sesión seguro utilizando Firebase Authentication.
* **Control de Navegación y Sesión:** Sincronización automática de la barra de navegación según el estado del usuario (muestra opciones de perfil o el botón de salir de forma dinámica).
* **Catálogo de Servicios:** Visualización de servicios veterinarios con sus respectivos precios y duraciones en minutos.
* **Módulo de Agendamiento Inteligente (`agenda.js`):**
  * Validación estricta del horario de atención comercial (**Lunes a Sábado, de 08:00 a 21:00**).
  * Bloqueo automático de días no laborales (Domingos).
  * Prevención matemática de cruces de horarios por profesional consultando la colección de Firestore en tiempo real.
* **Gestión de Citas Personales:** Panel donde los usuarios autenticados pueden visualizar sus reservas activas y cancelarlas si lo desean.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** HTML5, CSS3, JavaScript (ES6+ Modules).
* **Backend as a Service (BaaS):** Firebase v10.8.0 (CDN):
  * **Firebase Auth** (Autenticación de usuarios).
  * **Cloud Firestore** (Base de datos NoSQL en tiempo real).
* **Arquitectura:** Diseño modular basado en componentes JavaScript separados y centralizados mediante un archivo de configuración único (`firebase-config.js`).

---

## 📁 Estructura del Proyecto

```text
proyecto-veterinaria_ups/
│
├── docs/                     # Documentación de análisis y diagramas de negocio
└── public/                   # Raíz web del proyecto (Hosting/Despliegue)
    ├── assets/
    │   ├── css/
    │   │   └── styles.css    # Estilos globales de la aplicación
    │   └── js/
    │       ├── auth.js       # Control global de sesión y barra de navegación
    │       ├── login.js      # Lógica de inicio de sesión y registro
    │       ├── agenda.js     # Lógica de agendamiento y reglas de negocio
    │       ├── mis-citas.js  # Visualización y cancelación de citas del usuario
    │       ├── servicios.js  # Carga del catálogo de servicios
    │       └── firebase-config.js # Configuración e inicialización de Firebase
    │
    ├── index.html            # Página de inicio
    ├── login.html            # Acceso y registro
    ├── agendar.html          # Formulario de reservas con validaciones
    ├── mis-citas.html        # Panel de citas del cliente
    └── servicios.html        # Vista de servicios veterinarios