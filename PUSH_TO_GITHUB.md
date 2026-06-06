# Subir Escuelita a GitHub

## Resumen Rápido

Tu proyecto está listo para subir a GitHub con toda la estructura Gitflow implementada.

## Pasos para Subir

### 1. Crea un Repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre del repositorio: `escuelita`
3. Descripción: `Plataforma colaborativa de estudio con RAG e IA. 100% en español con Gitflow.`
4. Selecciona "Public" o "Private" según prefieras
5. **NO** inicialices con README, .gitignore o license (ya los tenemos)
6. Click en "Create repository"

### 2. Conecta tu Repositorio Local a GitHub

Copia y pega estos comandos en tu terminal:

```bash
# Reemplaza TU_USUARIO con tu nombre de usuario de GitHub
git remote set-url origin https://github.com/TU_USUARIO/escuelita.git

# Verifica que esté correcto
git remote -v
```

### 3. Sube las Ramas

```bash
# Sube la rama master
git push -u origin master

# Sube la rama develop
git push -u origin develop
```

## Configurar Branch Protection (Opcional pero Recomendado)

Para proteger tus ramas de cambios sin revisión:

1. Ve a tu repositorio en GitHub
2. Settings → Branches
3. Agrega rules para `main` y `develop`:
   - Require pull request reviews before merging
   - Require status checks to pass before merging
   - Require branches to be up to date before merging

## Workflow después de subir

### Crear una nueva característica:

```bash
# 1. Asegúrate de estar en develop
git checkout develop
git pull origin develop

# 2. Crea una rama feature
git checkout -b feature/nombre-descriptivo

# 3. Haz tus cambios y commits
git add .
git commit -m "feat: descripción del cambio"

# 4. Sube la rama
git push -u origin feature/nombre-descriptivo

# 5. Crea un Pull Request en GitHub
# (de feature/nombre-descriptivo hacia develop)

# 6. Después de mergear, elimina la rama local
git checkout develop
git branch -d feature/nombre-descriptivo
git push origin --delete feature/nombre-descriptivo
```

### Crear un release:

```bash
git checkout develop
git pull origin develop
git checkout -b release/1.0.0
# Actualiza versión en package.json
git add .
git commit -m "release: v1.0.0"
git push -u origin release/1.0.0
# Crea PR hacia main
# Después de mergear a main, mergea también a develop
```

### Hacer un hotfix (arreglo urgente):

```bash
git checkout main
git pull origin main
git checkout -b hotfix/nombre-del-bug
# Haz el arreglo
git add .
git commit -m "hotfix: descripción del arreglo"
git push -u origin hotfix/nombre-del-bug
# Crea PR hacia main
# Después de mergear a main, mergea también a develop
```

## Ver la Documentación Completa

Para entender mejor Gitflow, lee estos archivos:

- **GITFLOW.md** - Explicación detallada del flujo
- **CONTRIBUTING.md** - Cómo contribuir al proyecto
- **README.md** - Guía general del proyecto

## Verificar que todo está bien

Después de subir, en GitHub deberías ver:

- ✅ Rama `master` con tus commits
- ✅ Rama `develop` para nuevas features
- ✅ Archivo README.md visible
- ✅ Carpeta `.github/` con configuración
- ✅ Archivo GITFLOW.md con instrucciones

## Solución de Problemas

### Error: "fatal: The current branch has no upstream branch"

Usa `-u` al hacer push:
```bash
git push -u origin nombre-rama
```

### Error: "Permission denied (publickey)"

Configura SSH o usa HTTPS:
```bash
# Si usaste SSH, necesitas configurar las claves SSH
# Si prefieres HTTPS, usa:
git remote set-url origin https://github.com/TU_USUARIO/escuelita.git
```

### Las ramas no aparecen en GitHub

Verifica que subiste ambas ramas:
```bash
git push -u origin master
git push -u origin develop
```

## Después de Subir

1. Configura branch protection (opcional pero recomendado)
2. Invita colaboradores si es un proyecto en equipo
3. Habilita Discussions si quieres comunidad
4. Configura Issues y Projects para organizar el trabajo
5. Monitorea los GitHub Actions para CI/CD

## Comandos Útiles

```bash
# Ver todas las ramas remotas
git branch -a

# Actualizar tu rama local desde GitHub
git pull origin develop

# Ver el historial de commits
git log --oneline

# Ver cambios sin subir aún
git status

# Ver qué cambios están por subirse
git log origin/develop..develop
```

## Contacto y Soporte

Si tienes problemas:

1. Revisa los archivos de documentación en el proyecto
2. Consulta la documentación de GitHub
3. Abre un issue en tu repositorio
4. Usa GitHub Discussions para preguntas

---

**¡Listo! Tu proyecto Escuelita está en GitHub y listo para colaborar.** 🚀
