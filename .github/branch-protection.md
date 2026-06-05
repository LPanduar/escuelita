# Configuración de Protección de Ramas

Esta guía explica cómo configurar la protección de ramas en GitHub para mantener la calidad del código.

## Configuración para `main`

Para el propietario del repositorio:

1. Ve a **Settings** → **Branches**
2. Click en **Add rule** para la rama `main`
3. Configura lo siguiente:

### Basic Settings
- ✅ **Require a pull request before merging**
  - ✅ Require approvals: **1**
  - ✅ Require review from Code Owners
  - ✅ Require status checks to pass before merging
  - ✅ Require branches to be up to date before merging

### Status Checks
- ✅ **lint-and-build** (GitHub Actions)
- ✅ **type-check** (GitHub Actions)

### Additional Rules
- ✅ **Require code reviews before merging**
- ✅ **Require conversation resolution before merging**
- ✅ **Include administrators** (para ser estrictos)
- ✅ **Allow force pushes**: Disabled
- ✅ **Allow deletions**: Disabled

## Configuración para `develop`

Igual a `main` pero:

- **Require approvals**: 1 (menos estricto que main)
- **Include administrators**: No (permite que admins hagan cambios urgentes)

## Configuración para `release/*` y `hotfix/*`

No requieren protección especial, pero se recomienda:

- ✅ **Require a pull request before merging**
- ✅ **Require status checks to pass**

## Configuración de CODEOWNERS

Crea `.github/CODEOWNERS`:

```
# Todos los cambios requieren revisión
*                                    @maintainers

# PDFs y RAG
lib/pdf-processor.ts                 @pdf-team
lib/rag-service.ts                   @ai-team
components/pdf-upload.tsx            @pdf-team
components/rag-chat.tsx              @ai-team

# Database
lib/supabase-service.ts              @backend-team
app/api/**                           @backend-team

# Docs
README.md                            @maintainers
GITFLOW.md                           @maintainers
CONTRIBUTING.md                      @maintainers
```

## Automatización

### Auto-merge de PRs

Para branches de feature que estén listas:

```bash
# En GitHub Actions o CLI
gh pr merge --auto --squash
```

### Requerimientos de Branches

Para mantener historial limpio, requiere:

- Todas las ramas deben partir de `develop`
- Las ramas `feature/*` van a `develop`
- Las ramas `release/*` van a `main` y de vuelta a `develop`
- Las ramas `hotfix/*` van a `main` y de vuelta a `develop`

## Bypass de Protecciones

**SOLO para administradores en emergencias:**

```bash
# NO USAR A MENOS QUE SEA ABSOLUTAMENTE NECESARIO
git push --force-with-lease origin main
```

**Mejor alternativa:**
1. Crear un `hotfix/*`
2. Mergear normalmente
3. Documentar por qué fue necesario

## Renovación de Protecciones

Revisar configuraciones cada:
- ✅ 6 meses (cambios en proyecto)
- ✅ 1 año (revisión general)

## Referencias

- [GitHub Docs: Branch Protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches)
- [GitHub Docs: CODEOWNERS](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)
