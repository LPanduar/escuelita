# Quick Start Guide - Escuelita

¿Listo para empezar? Aquí está el camino más rápido.

## 1. Clonar y Configurar (5 minutos)

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/escuelita.git
cd escuelita

# Cambiar a rama develop
git checkout develop

# Instalar dependencias
pnpm install

# Copiar variables de entorno
cp .env.example .env.local
```

## 2. Configurar Supabase (10 minutos)

1. Ir a [supabase.com](https://supabase.com)
2. Crear nuevo proyecto
3. Copiar en `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
   ```
4. Crear bucket `pdfs`:
   - Storage → New bucket → Name: `pdfs` → Public

## 3. Configurar OpenAI (5 minutos)

1. Ir a [platform.openai.com](https://platform.openai.com)
2. Crear API key
3. Copiar en `.env.local`:
   ```env
   OPENAI_API_KEY=sk-xxx...
   ```

## 4. Ejecutar Localmente (2 minutos)

```bash
# Iniciar servidor de desarrollo
pnpm dev

# Abrir navegador en http://localhost:3000
```

## 5. Probar la Plataforma (5 minutos)

1. **Crear un PDF de prueba**
   ```bash
   # Crear un archivo de prueba
   echo "Este es un documento de prueba sobre Python.
   Python es un lenguaje de programación de alto nivel.
   Es muy popular para ciencia de datos." > test.txt
   # Convertir a PDF (o usar un PDF existente)
   ```

2. **Upload en homepage**
   - Click en "Select PDF"
   - Seleccionar archivo
   - Esperar a que suba

3. **Hacer una pregunta**
   - Escribir: "¿Qué es Python?"
   - Click Send
   - Ver respuesta de IA

4. **Compartir**
   - Click "Share Link"
   - Copiar URL
   - Compartir con alguien

## Estructura Importante

```
.
├── app/               # Páginas y rutas
├── components/        # Componentes React
├── lib/              # Servicios y utilidades
└── .env.local        # Tus variables (crear localmente)
```

## Comandos Útiles

```bash
# Desarrollo
pnpm dev              # Iniciar servidor

# Producción
pnpm build            # Compilar
pnpm start            # Ejecutar compilado

# Calidad
pnpm lint             # Validar código
pnpm format           # Formatear código

# Git Flow
git checkout -b feature/mi-feature develop  # Nueva feature
git commit -m "feat: descripción"           # Commitear
git push origin feature/mi-feature          # Subir
# Luego abrir PR en GitHub
```

## Troubleshooting

### Error: "supabaseUrl is required"
- Verifica que `.env.local` existe
- Verifica que tienes `NEXT_PUBLIC_SUPABASE_URL`

### Error: "OPENAI_API_KEY is required"
- Verifica tu API key en `.env.local`
- Verifica que es válida en platform.openai.com

### El upload no funciona
- Verifica que el bucket `pdfs` existe en Supabase Storage
- Verifica que el bucket es público

### El chat no responde
- Verifica que tienes crédito en OpenAI
- Verifica que la API key es válida
- Revisa la consola del servidor para errores

## Próximos Pasos

1. **Explorar el código**
   - Ver `app/page.tsx` - Homepage
   - Ver `components/pdf-upload.tsx` - Upload
   - Ver `lib/rag-service.ts` - Lógica RAG

2. **Hacer cambios**
   - Crear rama feature: `git checkout -b feature/mi-cambio develop`
   - Hacer cambios y commitear
   - Abrir PR a `develop`

3. **Entender Gitflow**
   - Leer [GITFLOW.md](./GITFLOW.md)
   - Leer [CONTRIBUTING.md](./CONTRIBUTING.md)

4. **Documentación completa**
   - [README.md](./README.md) - Guía general
   - [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Arquitectura
   - [API docs](./README.md#api-endpoints) - Endpoints

## Recursos Rápidos

- **Next.js**: https://nextjs.org/docs
- **Supabase**: https://supabase.com/docs
- **OpenAI**: https://platform.openai.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs/
- **React**: https://react.dev

## Soporte

¿Problemas?
1. Revisa el [README.md](./README.md)
2. Busca en [Issues](https://github.com/original/escuelita/issues)
3. Abre un [Discussion](https://github.com/original/escuelita/discussions)

---

**¡Listo para hackearlo?** 🚀 ¡Que disfrutes codificando!
