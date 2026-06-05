# Gitflow Workflow para Escuelita

Este proyecto utiliza **Gitflow** como modelo de versionamiento. A continuación se describe cómo contribuir al proyecto.

## Estructura de Ramas

```
main (production)
  ↑
develop (staging)
  ↑
feature/* (features)
release/* (pre-release)
hotfix/* (emergency fixes)
```

## Ramas Principales

### `main`
- **Propósito**: Rama de producción
- **Características**: Solo código estable y testeado
- **Protección**: Requiere Pull Request y revisión
- **Versionado**: Cada commit debe tener un tag de versión (v1.0.0, v1.1.0, etc.)

### `develop`
- **Propósito**: Rama de integración y staging
- **Características**: Código con features completadas y testeadas
- **Protección**: Requiere Pull Request y revisión
- **Destino**: Punto de partida para nuevas features y releases

## Ramas de Soporte

### Ramas de Feature (`feature/*`)
Para desarrollar nuevas características:

```bash
# Crear feature desde develop
git checkout develop
git pull origin develop
git checkout -b feature/nombre-descriptivo

# Trabajar en la feature
git add .
git commit -m "feat: descripción clara del cambio"

# Enviar cambios
git push origin feature/nombre-descriptivo

# Crear Pull Request a develop
# - Título: [FEATURE] Nombre descriptivo
# - Descripción: Qué se agregó y por qué
# - Reviewers: Al menos 1 reviewer
```

**Convención de nombres**: `feature/upload-pdf`, `feature/rag-chat`, `feature/share-links`

### Ramas de Release (`release/*`)
Para preparar una nueva versión:

```bash
# Crear release desde develop
git checkout develop
git pull origin develop
git checkout -b release/1.1.0

# Ajustes finales, bumping de versión
# Actualizar package.json y CHANGELOG.md
git commit -m "chore: release v1.1.0"

# Mergear a main
git checkout main
git pull origin main
git merge --no-ff release/1.1.0
git tag -a v1.1.0 -m "Release v1.1.0"
git push origin main --tags

# Mergear de vuelta a develop
git checkout develop
git merge --no-ff release/1.1.0
git push origin develop

# Eliminar rama de release
git branch -d release/1.1.0
git push origin --delete release/1.1.0
```

### Ramas de Hotfix (`hotfix/*`)
Para arreglos urgentes en producción:

```bash
# Crear hotfix desde main
git checkout main
git pull origin main
git checkout -b hotfix/1.1.1

# Arreglar el bug
git commit -m "fix: descripción del bug arreglado"

# Mergear a main
git checkout main
git merge --no-ff hotfix/1.1.1
git tag -a v1.1.1 -m "Hotfix v1.1.1"
git push origin main --tags

# Mergear de vuelta a develop
git checkout develop
git merge --no-ff hotfix/1.1.1
git push origin develop

# Eliminar rama de hotfix
git branch -d hotfix/1.1.1
git push origin --delete hotfix/1.1.1
```

## Convenciones de Commits

Usamos **Conventional Commits** para mensajes claros:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Tipos de Commits
- `feat`: Nueva característica
- `fix`: Arreglo de bug
- `docs`: Cambios en documentación
- `style`: Cambios de formato (sin lógica)
- `refactor`: Reorganización de código
- `test`: Agregar o actualizar tests
- `chore`: Cambios de configuración

### Ejemplos
```
feat(pdf): agregar extracción de texto desde PDFs
fix(rag): corregir búsqueda full-text
docs(readme): actualizar instrucciones de setup
chore: actualizar dependencias
```

## Flujo de Trabajo Típico

### 1. Comenzar una Feature
```bash
git checkout develop
git pull origin develop
git checkout -b feature/mi-feature
```

### 2. Desarrollar y Commitear
```bash
git add .
git commit -m "feat: descripción clara"
git push origin feature/mi-feature
```

### 3. Pull Request
- Abrir PR a `develop`
- Esperar aprobación
- Mergear con `Squash and Merge` (opcional)

### 4. Eliminar rama local
```bash
git checkout develop
git pull origin develop
git branch -d feature/mi-feature
```

## Checklist para Pull Requests

Antes de hacer un PR, asegurate de:

- [ ] La rama está actualizada con `develop`
- [ ] El código sigue las convenciones del proyecto
- [ ] Los tests pasan (`npm run test` o `pnpm test`)
- [ ] No hay conflictos de merge
- [ ] La descripción del PR es clara
- [ ] El mensaje de commit es descriptivo

## Reglas de Protección

### `main`
- ✅ Requiere PR reviews
- ✅ Requiere pasar todas las checks
- ✅ Debe tener un tag de versión
- ❌ No se puede hacer push directo

### `develop`
- ✅ Requiere PR reviews
- ✅ Requiere pasar todas las checks
- ❌ No se puede hacer push directo

### Otras ramas
- ✅ Push directo permitido durante desarrollo
- ❌ No se pueden hacer merges sin PR

## Versionado Semántico

Seguimos [Semantic Versioning](https://semver.org/):

- **MAJOR**: Cambios incompatibles (v1.0.0 → v2.0.0)
- **MINOR**: Nuevas features compatibles (v1.0.0 → v1.1.0)
- **PATCH**: Bugfixes (v1.0.0 → v1.0.1)

## Herramientas Recomendadas

### Git Flow Extension
```bash
# Instalar git-flow
brew install git-flow  # macOS
# o instalar en Windows/Linux desde http://nvie.com/posts/a-successful-git-branching-model/

# Usar git flow commands
git flow feature start mi-feature
git flow feature publish mi-feature
git flow feature finish mi-feature
```

### Github CLI
```bash
# Crear PR desde línea de comandos
gh pr create --base develop --title "[FEATURE] Mi feature"

# Ver PRs
gh pr list
```

## Recursos Adicionales

- [Git Flow Model - Vincent Driessen](http://nvie.com/posts/a-successful-git-branching-model/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [Github Gitflow Guide](https://guides.github.com/introduction/flow/)

## Preguntas Frecuentes

**¿Puedo mergear una feature incompleta?**
No. Asegurate que la feature esté lista para producción (testeada, documentada) antes de hacer el PR.

**¿Qué hago si tengo conflictos de merge?**
1. Actualiza tu rama local con `develop`
2. Resuelve conflictos manualmente
3. Comitea los cambios
4. Haz push y abre/actualiza el PR

**¿Debo usar `--no-ff` siempre?**
Sí, en main y develop para mantener el historial limpio. En feature branches es opcional.

**¿Cómo revertir un commit?**
```bash
git revert <commit-hash>  # Crea un nuevo commit revertiendo
# O
git reset --hard <commit-hash>  # Si no fue pusheado (CUIDADO)
```
