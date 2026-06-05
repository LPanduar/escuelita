# Escuelita 📚

Una plataforma colaborativa de estudio que utiliza inteligencia artificial para ayudar a estudiantes a comprender mejor sus materiales de clase. Carga PDFs, haz preguntas y comparte con tus compañeros.

## Características ✨

- 📄 **Upload de PDFs**: Carga cualquier material de estudio en PDF
- 🤖 **AI Tutor**: Haz preguntas sobre tu material y obtén respuestas instantáneas basadas en IA
- 🔍 **Búsqueda Smart**: Encuentra información relevante dentro de tus documentos
- 🤝 **Compartir**: Genera links para compartir tus materiales con compañeros
- 📝 **Historial de Chat**: Mantén un registro de todas tus preguntas y respuestas
- ⚡ **Sin autenticación**: Acceso inmediato, sin necesidad de registro

## Stack Tecnológico 🛠️

- **Frontend**: Next.js 16 + React 19 + TypeScript
- **Styling**: Tailwind CSS + Shadcn UI
- **Backend**: Next.js API Routes
- **Base de Datos**: Supabase (PostgreSQL)
- **Almacenamiento**: Supabase Storage
- **AI**: OpenAI GPT-3.5 Turbo
- **PDF Processing**: PDF.js
- **Versionamiento**: Gitflow Workflow

## Requisitos Previos 📋

- Node.js 18+ 
- pnpm o npm
- Cuenta en Supabase
- API key de OpenAI
- Git configurado en tu computadora

## Setup Local 🚀

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/escuelita.git
cd escuelita
git checkout develop
```

### 2. Instalar dependencias

```bash
pnpm install
# o
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_key

# OpenAI
OPENAI_API_KEY=tu_openai_key

# Optional
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Ejecutar el servidor de desarrollo

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del Proyecto 📁

```
escuelita/
├── app/
│   ├── api/
│   │   ├── upload/       # Endpoint para subir PDFs
│   │   ├── chat/         # Endpoint para chat RAG
│   │   └── share/        # Endpoint para compartir
│   ├── study/
│   │   ├── [id]/         # Página de estudio privado
│   │   └── shared/[code] # Página de estudio compartido
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Homepage
│   └── globals.css       # Estilos globales
├── components/
│   ├── pdf-upload.tsx    # Componente de upload
│   └── rag-chat.tsx      # Componente de chat
├── lib/
│   ├── pdf-processor.ts  # Procesamiento de PDFs
│   ├── rag-service.ts    # Lógica RAG
│   ├── supabase-service.ts # Servicios de DB
│   └── supabase/         # Clientes de Supabase
├── public/               # Assets estáticos
├── GITFLOW.md           # Guía de Gitflow
├── README.md            # Este archivo
└── package.json         # Dependencias
```

## Cómo Usar 👋

### Para Estudiantes

1. **Ir a la homepage** de Escuelita
2. **Subir un PDF** del material de clase
3. **Hacer preguntas** en el chat
4. **Recibir explicaciones** del AI tutor
5. **Copiar el link de compartir** y enviárselo a compañeros

### Para Desarrolladores

Consulta [GITFLOW.md](./GITFLOW.md) para entender nuestro flujo de trabajo.

**Crear una feature:**
```bash
git checkout develop
git pull origin develop
git checkout -b feature/nombre-descriptivo
# ... hacer cambios ...
git commit -m "feat: descripción clara"
git push origin feature/nombre-descriptivo
# Abrir PR a develop
```

## API Endpoints 🔌

### POST `/api/upload`
Sube un PDF y extrae su contenido.

**Request:**
```
Form Data:
- file: File (PDF)
```

**Response:**
```json
{
  "success": true,
  "pdfId": "uuid",
  "fileName": "documento.pdf",
  "fileSize": 1024000
}
```

### POST `/api/chat`
Envía una pregunta y recibe respuesta RAG.

**Request:**
```json
{
  "pdfId": "uuid",
  "sessionToken": "token",
  "query": "¿Cuál es el ciclo del agua?"
}
```

**Response:**
```json
{
  "success": true,
  "response": "El ciclo del agua..."
}
```

### POST `/api/share`
Crea un link compartible.

**Request:**
```json
{
  "pdfId": "uuid"
}
```

**Response:**
```json
{
  "success": true,
  "shareCode": "abc12345",
  "sessionToken": "token",
  "shareUrl": "http://localhost:3000/study/abc12345"
}
```

### GET `/api/share?code=abc12345`
Obtiene información del PDF compartido.

**Response:**
```json
{
  "success": true,
  "pdf": {
    "id": "uuid",
    "fileName": "documento.pdf",
    "fileSize": 1024000
  }
}
```

## Configuración de Supabase 🔐

### Crear el Bucket de Storage

```sql
-- Crear bucket para PDFs
INSERT INTO storage.buckets (id, name) 
VALUES ('pdfs', 'pdfs');

-- Política de inserción
CREATE POLICY "Allow public uploads" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'pdfs');

-- Política de lectura
CREATE POLICY "Allow public read" ON storage.objects
  FOR SELECT USING (bucket_id = 'pdfs');
```

### Habilitar el Almacenamiento

En el dashboard de Supabase, asegúrate que Storage esté habilitado y que exista el bucket `pdfs`.

## Variables de Entorno 🔑

| Variable | Descripción | Requerida |
|----------|-------------|-----------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL de tu proyecto Supabase | ✅ |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | API key anónima de Supabase | ✅ |
| `OPENAI_API_KEY` | API key de OpenAI | ✅ |
| `NEXT_PUBLIC_APP_URL` | URL de la app (para links compartidos) | ❌ |

## Limitaciones y Consideraciones ⚠️

- **Tamaño máximo de PDF**: 50MB
- **Modelos soportados**: GPT-3.5 Turbo (configurable a GPT-4)
- **Búsqueda**: Simple texto completo (sin búsqueda vectorial)
- **Sesiones**: Se guardan en DB durante 30 días
- **Costo**: OpenAI y Supabase tienen costos por uso

## Mejoras Futuras 🚀

- [ ] Búsqueda vectorial con embeddings
- [ ] Autenticación de usuarios
- [ ] Soporte para múltiples idiomas
- [ ] Exportar chats a PDF
- [ ] Aplicación móvil
- [ ] Integración con Google Drive/OneDrive
- [ ] Análisis de progreso del estudiante
- [ ] Modo offline

## Testing 🧪

```bash
# Ejecutar tests (cuando esté configurado)
pnpm test

# Tests con cobertura
pnpm test:coverage

# Watch mode
pnpm test:watch
```

## Deployment 🌐

### Vercel (Recomendado)

1. Push a GitHub
2. Conectar repositorio a Vercel
3. Configurar variables de entorno
4. Deploy automático en cada push a `main`

```bash
# Deployar manualmente
vercel --prod
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
CMD ["pnpm", "start"]
```

```bash
docker build -t escuelita .
docker run -p 3000:3000 -e NEXT_PUBLIC_SUPABASE_URL=... escuelita
```

## Contribuir 🤝

1. Fork el proyecto
2. Crea una feature branch (`git checkout -b feature/AmazingFeature`)
3. Commitea tus cambios (`git commit -m 'feat: Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

Por favor lee [GITFLOW.md](./GITFLOW.md) para más detalles.

## Solución de Problemas 🐛

### El upload falla
- Verifica que el bucket `pdfs` existe en Supabase
- Comprueba que las variables de entorno están correctas
- Revisa el tamaño del archivo (máximo 50MB)

### El chat no responde
- Verifica que `OPENAI_API_KEY` es válida
- Comprueba que tienes saldo en OpenAI
- Revisa la consola del servidor para errores

### Las imágenes del PDF no se extraen
PDF.js solo extrae texto. Las imágenes se ignoran. Esto es normal.

## Licencia 📄

MIT License - ver [LICENSE](LICENSE) para detalles

## Autores 👥

- Equipo de Escuelita

## Contacto 📧

- Email: contacto@escuelita.edu
- GitHub Issues: [Reporta un bug](https://github.com/tu-usuario/escuelita/issues)
- Discussions: [Propón una idea](https://github.com/tu-usuario/escuelita/discussions)

## Agradecimientos 🙏

- OpenAI por la API de GPT
- Supabase por la infraestructura
- Vercel por Next.js y hosting
- PDF.js por el procesamiento de PDFs

---

Hecho con ❤️ para estudiantes que quieren aprender mejor.
