# Guía de Contribución para Escuelita

¡Gracias por tu interés en contribuir a Escuelita! Este documento proporciona las pautas y procedimientos para contribuir al proyecto.

## Código de Conducta

Todos los contribuidores deben adherirse a nuestro Código de Conducta:

- Sé respetuoso y abierto a diferentes opiniones
- Brinda feedback constructivo
- Enfócate en lo mejor para la comunidad
- Reporta comportamiento inapropiado a los mantenedores

## Antes de Empezar

### Requisitos

- Conocimiento básico de Git y Gitflow
- Node.js 18+
- Familiaridad con React y Next.js
- Understanding of TypeScript basics

### Configuración Inicial

```bash
# 1. Fork el repositorio en GitHub

# 2. Clonar tu fork
git clone https://github.com/tu-usuario/escuelita.git
cd escuelita

# 3. Agregar remote upstream
git remote add upstream https://github.com/original-owner/escuelita.git

# 4. Crear rama develop local
git checkout -b develop origin/develop

# 5. Instalar dependencias
pnpm install

# 6. Crear archivo .env.local (ver README.md)
# NEXT_PUBLIC_SUPABASE_URL=...
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...
# OPENAI_API_KEY=...

# 7. Verificar que funciona
pnpm dev
```

## Tipos de Contribuciones

### 🐛 Reportar Bugs

**Antes de reportar:**
1. Busca en los [Issues existentes](https://github.com/original/escuelita/issues)
2. Revisa la documentación (README.md, GITFLOW.md)
3. Intenta reproducir el problema localmente

**Al reportar un bug:**

```markdown
## Descripción
Descripción clara y concisa del bug.

## Pasos para Reproducir
1. Ir a '...'
2. Clickear en '...'
3. Ver error

## Comportamiento Esperado
Qué debería pasar

## Comportamiento Actual
Qué pasó en realidad

## Capturas de Pantalla
Si es aplicable

## Información del Sistema
- OS: [e.g., macOS, Windows, Linux]
- Navegador: [e.g., Chrome, Firefox]
- Node version: [e.g., 18.0.0]
```

### ✨ Sugerir Mejoras

```markdown
## Descripción de la Mejora
Qué quieres que mejore y por qué.

## Solución Propuesta
Cómo lo resolvería.

## Alternativas Consideradas
Otras soluciones pensadas.

## Contexto Adicional
Cualquier información relevante.
```

### 📝 Escribir Documentación

No necesitas abrir un issue para documentación. Puedes:
- Mejorar el README.md
- Agregar comentarios al código
- Mejorar GITFLOW.md
- Crear ejemplos

### 💻 Escribir Código

Sigue el proceso de Gitflow:

1. **Crear rama feature**
   ```bash
   git fetch upstream
   git checkout -b feature/descripcion-clara develop
   ```

2. **Hacer cambios**
   - Escribe código limpio y bien comentado
   - Sigue las convenciones del proyecto
   - Escribe tests si es necesario

3. **Commitear cambios**
   ```bash
   git add .
   git commit -m "feat(scope): descripción clara y concisa"
   ```

4. **Publicar y abrir PR**
   ```bash
   git push origin feature/descripcion-clara
   # Luego abre PR en GitHub hacia develop
   ```

## Estándares del Proyecto

### Estilo de Código

- **Lenguaje**: TypeScript
- **Formatter**: Prettier (automático)
- **Linter**: ESLint
- **CSS**: Tailwind CSS

```bash
# Ejecutar linter
pnpm lint

# Formatear código
pnpm format

# Fix automático
pnpm lint --fix
```

### Convenciones de Nombres

**Componentes React:**
```tsx
// PascalCase
export function PDFUpload() { }
export const RAGChat = () => { }
```

**Funciones/Variables:**
```ts
// camelCase
function extractTextFromPDF() { }
const shareCode = "abc123"
```

**Archivos:**
```
// kebab-case para utils y servicios
lib/pdf-processor.ts
lib/rag-service.ts
lib/supabase-service.ts

// PascalCase para componentes
components/PDFUpload.tsx
components/RAGChat.tsx
```

**Rutas de API:**
```
/api/upload      - POST: subir PDF
/api/chat        - POST: enviar mensaje
/api/share       - POST/GET: compartir PDF
```

### Commits

Usar [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Tipos válidos:**
- `feat`: Nueva característica
- `fix`: Arreglo de bug
- `docs`: Cambios en documentación
- `style`: Cambios de estilo (sin lógica)
- `refactor`: Reorganización de código
- `test`: Agregar o actualizar tests
- `chore`: Cambios de configuración/dependencias

**Ejemplos:**
```
feat(pdf): agregar soporte para PDFs encriptados

fix(chat): corregir bug en búsqueda full-text

docs(readme): actualizar instrucciones de instalación

refactor(api): mejorar estructura de error handling

chore(deps): actualizar Next.js a v16.2.6
```

### TypeScript

- Usa tipos explícitos donde sea posible
- Evita `any` a menos que sea absolutamente necesario
- Crea interfaces para datos complejos

```tsx
// ✅ Bueno
interface PDFUploadProps {
  onSuccess: (data: { pdfId: string; fileName: string }) => void
}

export function PDFUpload({ onSuccess }: PDFUploadProps) {
  // ...
}

// ❌ Malo
export function PDFUpload(props: any) {
  // ...
}
```

### Componentes React

- Usa componentes funcionales con hooks
- Mantén componentes pequeños y reutilizables
- Proporciona defaultProps si es necesario
- Documentar props complejas

```tsx
interface RAGChatProps {
  pdfId: string
  sessionToken: string
}

/**
 * Chat RAG para interactuar con PDFs
 * 
 * @param pdfId - ID del PDF a estudiar
 * @param sessionToken - Token de la sesión
 */
export function RAGChat({ pdfId, sessionToken }: RAGChatProps) {
  // ...
}
```

## Proceso de Pull Request

### Antes de Abrir un PR

1. **Actualizar rama con upstream**
   ```bash
   git fetch upstream
   git rebase upstream/develop
   ```

2. **Resolver conflictos** si los hay

3. **Verificar que el código funciona**
   ```bash
   pnpm dev
   # Probar manualmente
   ```

4. **Correr linter**
   ```bash
   pnpm lint
   ```

### Crear el PR

**Título:**
```
[FEATURE] Agregar soporte para PDFs encriptados
[FIX] Corregir búsqueda en chat RAG
[DOCS] Actualizar guía de contribución
```

**Descripción:**
```markdown
## Descripción
Qué hace este PR y por qué.

## Cambios
- Cambio 1
- Cambio 2
- Cambio 3

## Testing
Cómo probar estos cambios.

## Checklist
- [ ] Mi código sigue el estilo del proyecto
- [ ] He actualizado la documentación
- [ ] He agregado tests si es necesario
- [ ] Los tests pasan localmente
- [ ] No hay conflictos con develop
```

### Revisión de Código

**Espera pacientemente** - Los mantenedores revisarán tu PR.

**Responde a feedback:**
- Lee con cuidado los comentarios
- Explica tu pensamiento si no estás de acuerdo
- Haz los cambios solicitados
- Commiteaz los cambios (`git commit`) - no hagas rebase/squash
- Sube de nuevo (`git push`)

**Cambios solicitados ≠ Rechazo**
- Estamos aquí para ayudar
- El feedback mejora el código
- Los cambios son iterativos

### Merge

Una vez aprobado:

1. El mantenedor mergeará el PR
2. La rama será eliminada
3. Tu código estará en `develop`
4. En la siguiente release, llegará a `main`

## Desarrollo Local

### Estructura de Carpetas

```
escuelita/
├── app/              # Rutas y layout
├── components/       # Componentes React
├── lib/              # Utilidades y servicios
├── public/           # Assets estáticos
└── .gitignore        # Archivos ignorados
```

### Scripts Disponibles

```bash
pnpm dev          # Servidor de desarrollo
pnpm build        # Build de producción
pnpm start        # Iniciar servidor
pnpm lint         # Validar código
pnpm format       # Formatear código
```

### Debugging

```tsx
// Usa console.log con prefijo [v0]
console.log("[v0] Debug info:", data)

// En navegador
// F12 > Console tab
```

### Testing

```bash
# Cuando los tests estén configurados
pnpm test
pnpm test:watch
pnpm test:coverage
```

## Recursos Útiles

- [Gitflow Guide](./GITFLOW.md)
- [README.md](./README.md)
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Conventional Commits](https://www.conventionalcommits.org/)

## Preguntas?

- Abre un [Discussion](https://github.com/original/escuelita/discussions)
- Revisa los [Issues existentes](https://github.com/original/escuelita/issues)
- Contacta a los mantenedores en Discord/Slack

## Reconocimiento

Todos los contribuidores serán listados en:
- README.md (en la sección Contributors)
- GitHub Contributors page
- Releases notes

¡Gracias por contribuir! 🎉
