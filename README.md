<div align="center">
  <h1>📝 Simulador Prueba Senescyt</h1>
  <p><strong>Simulador completo de 40 preguntas para la prueba Senescyt con autenticación Google, dashboard por estudiante y panel general</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react" alt="React 19" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat&logo=tailwind-css" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=flat&logo=postgresql" alt="Neon PostgreSQL" />
    <img src="https://img.shields.io/badge/NextAuth-v4-000000?style=flat" alt="NextAuth v4" />
    <img src="https://img.shields.io/badge/Prisma-6-2D3748?style=flat&logo=prisma" alt="Prisma 6" />
    <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=flat&logo=vercel" alt="Vercel" />
  </p>

  <p>
    <a href="https://simulador-senescyt.vercel.app">🌐 Ver en producción</a>
  </p>
</div>

---

## ✨ Características

- 🔐 **Autenticación con Google** — Inicio de sesión seguro mediante Google OAuth
- 📝 **Simulador de 40 preguntas** — Preguntas aleatorias de Razonamiento Verbal, Lógico y Abstracto
- ⏱ **Temporizador de 60 minutos** — Cuenta regresiva con alerta visual cuando quedan menos de 5 minutos
- 📊 **Dashboard personal** — Historial completo de intentos por estudiante con puntajes y retroalimentación
- 👥 **Panel General** — Vista administrativa de todos los usuarios registrados y sus intentos
- 📈 **Puntaje sobre 1000** — Escala de puntuación tipo Senescyt
- 🔍 **Revisión detallada** — Cada intento se puede revisar pregunta por pregunta con explicaciones
- 💾 **Persistencia en BD** — Todos los intentos se guardan automáticamente en PostgreSQL

## 🛠️ Stack Tecnológico

| Tecnología | Propósito |
|-----------|-----------|
| [Next.js 15](https://nextjs.org/) | Framework full-stack con App Router |
| [React 19](https://react.dev/) | UI library |
| [Tailwind CSS 4](https://tailwindcss.com/) | Estilos utilitarios |
| [NextAuth v4](https://next-auth.js.org/) | Autenticación con Google OAuth |
| [Prisma 6](https://www.prisma.io/) | ORM para base de datos |
| [Neon PostgreSQL](https://neon.tech/) | Base de datos serverless |
| [Vercel](https://vercel.com/) | Deploy y hosting |

## 🚀 Instalación y desarrollo local

```bash
# Clonar repositorio
git clone https://github.com/ElMichi08/simualdor-senecyt.git
cd simualdor-senecyt

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.local.example .env.local
# Editar .env.local con tus credenciales (ver sección Configuración)

# Generar Prisma Client y sincronizar BD
npx prisma generate
npx prisma db push

# Iniciar servidor de desarrollo
npm run dev
```

## ⚙️ Configuración

### Google OAuth

1. Ve a [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Crea un proyecto → **OAuth consent screen** → **Credentials** → **OAuth 2.0 Client ID**
3. Agrega estas URIs de redirección:
   - `https://simulador-senescyt.vercel.app/api/auth/callback/google`
   - `http://localhost:3000/api/auth/callback/google`
4. Copia el **Client ID** y **Client Secret** a tu `.env.local`:

```env
GOOGLE_CLIENT_ID=tu-client-id
GOOGLE_CLIENT_SECRET=tu-client-secret
NEXTAUTH_SECRET=un-secreto-aleatorio
NEXTAUTH_URL=http://localhost:3000
```

### Base de datos

El proyecto usa Neon PostgreSQL (serverless). Prisma lee la conexión desde `POSTGRES_PRISMA_URL` (ver `prisma/schema.prisma`) — agrégala a tu `.env.local` con la connection string pooled de tu proyecto Neon.

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── admin/           # Panel general (todos los usuarios)
│   ├── api/
│   │   ├── auth/        # Ruta NextAuth [...nextauth]
│   │   └── attempts/    # API para guardar/leer intentos
│   ├── dashboard/
│   │   ├── [id]/        # Detalle de intento individual
│   │   └── page.js      # Dashboard del estudiante
│   ├── simulador/       # Página del simulador
│   ├── globals.css      # Estilos globales (Tailwind)
│   ├── layout.js        # Layout raíz con Navbar
│   └── page.js          # Landing page
├── components/
│   ├── Navbar.js        # Barra de navegación global
│   ├── SenescytSimulator.jsx  # Componente del simulador
│   └── SessionProvider.js     # Provider de NextAuth
├── data/
│   └── questions.js     # Banco de 40+ preguntas
└── lib/
    ├── auth.js          # Configuración de NextAuth
    └── prisma.js        # Cliente Prisma singleton
prisma/
└── schema.prisma        # Modelos de base de datos
```

## 🧪 Banco de preguntas

El simulador cuenta con **44 preguntas** distribuidas en:

- **Razonamiento Verbal** (14) — Sinónimos, antónimos, analogías, comprensión lectora
- **Razonamiento Lógico** (13) — Secuencias numéricas, problemas matemáticos, lógica
- **Razonamiento Abstracto** (14) — Rotación de figuras, patrones, simetría

Cada intento selecciona **40 preguntas aleatorias** del banco.

## 🚢 Deploy

El proyecto está desplegado en Vercel y conectado a este repositorio de GitHub: cada push a `main` dispara un deploy automático a producción. No hace falta usar la CLI de Vercel para desplegar cambios.

---

<div align="center">
  <p>
    <a href="https://simulador-senescyt.vercel.app">🌐 App en producción</a> &nbsp;|&nbsp;
    <a href="https://github.com/ElMichi08/simualdor-senecyt">📦 Repositorio</a>
  </p>
  <p><sub>Built with ❤️ using Next.js</sub></p>
</div>
