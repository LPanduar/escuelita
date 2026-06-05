# Estructura del Proyecto Escuelita

## Descripción General

Escuelita es una plataforma de estudio colaborativo que permite a estudiantes:
1. Subir documentos PDF
2. Hacer preguntas sobre el contenido usando un tutor IA
3. Compartir materiales de estudio con compañeros

## Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                    Frontend (React)                  │
│  - Homepage: Upload y navegación                     │
│  - Study Page: Interfaz de chat RAG                  │
│  - Shared Page: Acceso a materiales compartidos      │
└────────────────┬────────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────────┐
│           Next.js API Routes (Backend)               │
│  - /api/upload: Procesar y guardar PDFs              │
│  - /api/chat: Generar respuestas RAG                 │
│  - /api/share: Crear y recuperar links compartibles  │
└────────────────┬────────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────────┐
│         External Services & Databases                │
│  - Supabase: PostgreSQL + Storage                    │
│  - OpenAI: Procesamiento de lenguaje natural         │
│  - PDF.js: Extracción de texto de PDFs               │
└─────────────────────────────────────────────────────┘
```

## Directorio de Carpetas

### `/app` - Rutas y Páginas

```
app/
├── api/                    # API Routes
│   ├── upload/            # POST: Subir PDF
│   ├── chat/              # POST: Enviar mensaje al RAG
│   └── share/             # POST/GET: Compartir PDF
│
├── study/                  # Páginas de estudio
│   ├── [id]/              # Estudio privado de PDF
│   └── shared/[code]/     # Estudio de PDF compartido
│
├── layout.tsx             # Root layout (HTML setup)
├── page.tsx               # Homepage
└── globals.css            # Estilos globales
```

### `/components` - Componentes React

```
components/
├── pdf-upload.tsx         # Componente de upload con drag-drop
├── rag-chat.tsx           # Componente de chat RAG
└── ui/                    # Componentes de UI (shadcn)
    └── button.tsx
```

### `/lib` - Utilidades y Servicios

```
lib/
├── pdf-processor.ts       # Extracción de texto de PDFs
├── rag-service.ts         # Lógica de generación RAG
├── supabase-service.ts    # Operaciones de base de datos
│
└── supabase/              # Clientes de Supabase
    ├── client.ts          # Cliente para navegador
    ├── server.ts          # Cliente para servidor
    └── proxy.ts           # Proxy para refresh de sesión
```

### `/public` - Assets Estáticos

Imágenes, íconos, etc.

### `/.github` - Configuración de GitHub

```
.github/
├── workflows/
│   └── ci.yml            # GitHub Actions para CI/CD
└── branch-protection.md  # Guía de protección de ramas
```

## Documentación del Proyecto

- **README.md** - Guía general y setup
- **GITFLOW.md** - Flujo de trabajo Gitflow
- **CONTRIBUTING.md** - Guía para contribuidores
- **PROJECT_STRUCTURE.md** - Este archivo
- **.env.example** - Variables de entorno de ejemplo

## Flujo de Datos

### 1. Upload de PDF

```
Usuario
  ↓
[Homepage - PDFUpload Component]
  ↓
POST /api/upload
  ├─→ Extract text using PDF.js
  ├─→ Upload to Supabase Storage
  └─→ Save metadata to PostgreSQL
  ↓
Redirect to /study/[pdfId]
```

### 2. Chat RAG

```
Usuario escribe pregunta
  ↓
[Study Page - RAGChat Component]
  ↓
POST /api/chat
  ├─→ Get PDF content from DB
  ├─→ Search relevant snippets
  ├─→ Call OpenAI API
  ├─→ Save messages to DB
  └─→ Return response
  ↓
Display response in chat
```

### 3. Compartir Material

```
Usuario clickea "Share"
  ↓
POST /api/share
  ├─→ Generate unique code
  ├─→ Create session token
  ├─→ Save to DB
  └─→ Return share URL
  ↓
Copy link: /study/shared/[code]
Send to compañero
```

### 4. Acceso Compartido

```
Compañero abre link
  ↓
[Shared Study Page]
  ↓
GET /api/share?code=abc123
  ├─→ Validate share code
  ├─→ Get PDF content
  └─→ Create new session
  ↓
Load RAG Chat with PDF
```

## Base de Datos (PostgreSQL/Supabase)

### Tabla: `pdfs`
```sql
id (UUID)              -- Identificador único
file_name (TEXT)       -- Nombre del archivo
file_size (INTEGER)    -- Tamaño en bytes
file_path (TEXT)       -- Ruta en storage
raw_text (TEXT)        -- Contenido extraído
created_at (TIMESTAMP) -- Fecha de creación
updated_at (TIMESTAMP) -- Última actualización
```

### Tabla: `shares`
```sql
id (UUID)              -- Identificador único
pdf_id (UUID)          -- FK a pdfs
share_code (TEXT)      -- Código único para compartir
created_at (TIMESTAMP) -- Fecha de creación
expires_at (TIMESTAMP) -- Expiración (opcional)
```

### Tabla: `rag_sessions`
```sql
id (UUID)              -- Identificador único
pdf_id (UUID)          -- FK a pdfs
session_token (TEXT)   -- Token de sesión
created_at (TIMESTAMP) -- Fecha de creación
```

### Tabla: `rag_messages`
```sql
id (UUID)              -- Identificador único
session_id (UUID)      -- FK a rag_sessions
role (TEXT)            -- 'user' o 'assistant'
content (TEXT)         -- Contenido del mensaje
created_at (TIMESTAMP) -- Fecha de creación
```

## Servicios Externos

### OpenAI API
- **Modelo**: GPT-3.5 Turbo (configurable)
- **Uso**: Generar respuestas a preguntas sobre el PDF
- **Costo**: Por tokens usados

### Supabase
- **Base de Datos**: PostgreSQL
- **Storage**: Almacenamiento de PDFs
- **Auth**: (No usado actualmente)

### PDF.js
- **Función**: Extraer texto de PDFs
- **Ejecutado**: En el navegador (client-side)

## Flujo de Desarrollo (Gitflow)

```
main (producción)
  ↑
  └─── release/x.x.x
  ↑       ↓
develop ←─┘
  ↑
  └─── feature/* (nuevas características)
  └─── hotfix/* (arreglos urgentes)
```

## Variables de Entorno

| Variable | Requerida | Descripción |
|----------|-----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | URL de Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | API Key anónima de Supabase |
| `OPENAI_API_KEY` | ✅ | API Key de OpenAI |
| `NEXT_PUBLIC_APP_URL` | ❌ | URL de la app (para share links) |

## Stack Tecnológico

| Categoría | Tecnología | Versión |
|-----------|-----------|---------|
| Framework | Next.js | 16.2.6 |
| Runtime | Node.js | 18+ |
| Frontend | React | 19.2.4 |
| Lenguaje | TypeScript | 5.7.3 |
| Styling | Tailwind CSS | 4.2.0 |
| Base de Datos | PostgreSQL (Supabase) | 15 |
| AI | OpenAI | GPT-3.5 Turbo |
| PDF | PDF.js | 6.0.227 |

## Performance

### Optimizaciones Implementadas

- ✅ Code splitting automático de Next.js
- ✅ Lazy loading de componentes
- ✅ Caché de respuestas RAG en DB
- ✅ Indexación en PostgreSQL para búsquedas rápidas
- ✅ Compresión de assets

### Próximas Mejoras

- [ ] Implementar caché en Redis (Upstash)
- [ ] Búsqueda vectorial con embeddings
- [ ] Optimización de tamaño de PDFs
- [ ] Implementar Web Workers para procesamiento

## Seguridad

- ✅ Variables de entorno no incluidas en el repo
- ✅ API keys solo en variables privadas
- ✅ Validación de tipos con TypeScript
- ✅ Rate limiting recomendado (a implementar)
- ✅ CORS configurado correctamente

### Recomendaciones de Seguridad

- [ ] Agregar autenticación de usuarios
- [ ] Implementar rate limiting
- [ ] Validar tamaño de archivos en servidor
- [ ] Encriptar PDFs en storage
- [ ] Agregar logging y monitoring

## Testing

Estructura recomendada para tests:

```
__tests__/
├── api/
│   ├── upload.test.ts
│   ├── chat.test.ts
│   └── share.test.ts
│
├── lib/
│   ├── pdf-processor.test.ts
│   ├── rag-service.test.ts
│   └── supabase-service.test.ts
│
└── components/
    ├── pdf-upload.test.tsx
    └── rag-chat.test.tsx
```

## CI/CD

GitHub Actions ejecuta:

1. ✅ Linting (ESLint)
2. ✅ Type checking (TypeScript)
3. ✅ Build
4. ✅ Tests (cuando estén configurados)
5. ✅ Security checks (Snyk)

Triggers:
- En cada push a `main`, `develop`, o `feature/*`
- En cada Pull Request

## Deployments

### Development
```bash
pnpm dev
# http://localhost:3000
```

### Production
```bash
pnpm build
pnpm start
# Optimizado y listo para producción
```

### Vercel
- Auto-deploy en push a `main`
- Preview deployments en PRs

## Roadmap

### v1.0 (Base)
- ✅ Upload de PDFs
- ✅ Chat RAG simple
- ✅ Compartir materiales
- ✅ Búsqueda full-text

### v1.1 (Planeado)
- [ ] Historial de sesiones
- [ ] Exportar chats
- [ ] Búsqueda vectorial
- [ ] Filtros avanzados

### v2.0 (Futuro)
- [ ] Autenticación de usuarios
- [ ] Perfiles de estudiantes
- [ ] Salas de estudio colaborativas
- [ ] Análisis de progreso

## Recursos Útiles

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [PDF.js Docs](https://mozilla.github.io/pdf.js/)
- [Tailwind CSS](https://tailwindcss.com/docs)
