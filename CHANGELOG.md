# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/),
y este proyecto sigue [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- Initial project setup with Gitflow
- Database schema with 4 tables (pdfs, shares, rag_sessions, rag_messages)
- PDF upload functionality with text extraction
- RAG chat system with OpenAI integration
- Share system for collaborative studying
- Complete API routes (upload, chat, share)
- React components for upload and chat
- Comprehensive documentation (README, GITFLOW, CONTRIBUTING)
- GitHub Actions CI/CD workflow
- Environment configuration guide

### Changed
- (Nothing yet)

### Deprecated
- (Nothing yet)

### Removed
- (Nothing yet)

### Fixed
- (Nothing yet)

### Security
- (Nothing yet)

---

## How to Release

### Version Numbering
Follow [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes (v1.0.0 → v2.0.0)
- **MINOR**: New features (v1.0.0 → v1.1.0)
- **PATCH**: Bug fixes (v1.0.0 → v1.0.1)

### Release Process

1. **Create Release Branch**
   ```bash
   git checkout -b release/1.1.0 develop
   ```

2. **Update Versions**
   ```bash
   # Update package.json version field
   # Update CHANGELOG.md with release info
   ```

3. **Commit Changes**
   ```bash
   git commit -m "chore: release v1.1.0"
   ```

4. **Merge to Main**
   ```bash
   git checkout main
   git merge --no-ff release/1.1.0
   git tag -a v1.1.0 -m "Release v1.1.0"
   ```

5. **Merge Back to Develop**
   ```bash
   git checkout develop
   git merge --no-ff release/1.1.0
   ```

6. **Push and Delete**
   ```bash
   git push origin main --tags
   git push origin develop
   git branch -d release/1.1.0
   ```

### Template para Nuevas Versiones

```markdown
## [x.x.x] - YYYY-MM-DD

### Added
- Nueva característica 1
- Nueva característica 2

### Changed
- Cambio 1
- Cambio 2

### Fixed
- Bug fix 1
- Bug fix 2

### Security
- Parche de seguridad 1
```

---

## Histórico de Cambios (por hacer)

Aquí aparecerán las versiones lanzadas conforme se vayan completando.
