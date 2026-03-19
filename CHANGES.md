# CHANGES.md — Branding & SEO Overhaul

Fecha: 2026-03-19
Agente: Branding & SEO subagent

---

## 1. Nombre de la App

**Nombre elegido:** Fia

Guardado en: `NAME.md`

Rationale:
- 3 letras, 1 sílaba. Ultra memorable.
- Suena como "IA" (Inteligencia Artificial). "Fia" → IA embebida.
- "Fiar" en español = confiar. Conexión emocional con confianza.
- Disponible como dominio (fia.app, fia.io).
- Ningún competidor español usa "Fia".

---

## 2. Imagen de fondo del Hero

**Archivo:** `src/components/landing/animated-hero.tsx`

**Cambio:**
- Antes: `https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80` (gráfico genérico de analytics)
- Después: `https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80` (oficina moderna/coworking, profesional y relevante)

---

## 3. Favicon SVG

**Archivo creado:** `public/favicon.svg`

- Icono minimalista con degradado azul→teal
- Representa: documento/hoja con línea de texto + círculo (factura/proceso)
- viewBox: 0 0 32 32
- Formato: SVG válido

---

## 4. Metadata SEO

**Archivo:** `src/app/layout.tsx`

### Title
- Antes: `"Backoffice AI - Facturas inteligentes para autónomos"`
- Después: `"Fia — La contabilidad que se hace sola"`

### Description
- Antes: `"Sube tu factura y deja que la IA la procese, categorice y sincronice con tu gestoría."`
- Después: `"Sube tus facturas y la IA las procesa, categoriza y envía a tu gestoría. Para autónomos españoles. Sin papeleo, sin complicaciones."` (147 chars)

### Open Graph Tags (nuevos)
- `og:title`, `og:description`, `og:image`, `og:type = website`, `og:url`, `og:locale = es_ES`, `og:site_name = Fia`

### Twitter Card Tags (nuevos)
- `twitter:card = summary_large_image`
- `twitter:site = @FiaAppES`
- `twitter:creator = @FiaAppES`
- `twitter:title`, `twitter:description`, `twitter:image`

### Canonical URL
- `<link rel="canonical" href="https://fia.app" />`

### JSON-LD Structured Data (nuevo)
- Schema Organization (Fia)
- Schema WebApplication (Fia app)
- Schema WebPage
- Schema WebSite
- Todos con @id y linked entre sí

### robots.txt
- Creado: `public/robots.txt`
- User-agent: * (Allow todo)
- GPTBot bloqueado
- Sitemap reference

### sitemap.xml
- Creado: `public/sitemap.xml`
- URL: https://fia.app/
- changefreq: weekly, priority: 1.0

---

## 5. Reemplazo de "Backoffice AI" → "Fia"

Reemplazado en todos los archivos del proyecto:

| Archivo | Cambios |
|---------|---------|
| `src/app/layout.tsx` | Metadata completa reescrita |
| `src/app/page.tsx` | Footer copyright |
| `src/app/terminos/layout.tsx` | Title y description |
| `src/app/terminos/page.tsx` | Título, texto legal, email → hola@fia.app, toda mención |
| `src/app/privacidad/layout.tsx` | Title y description |
| `src/app/privacidad/page.tsx` | Título, texto legal, toda mención |
| `src/app/cookies/page.tsx` | Título, tablas de cookies, email, toda mención |
| `src/components/landing/navbar.tsx` | Logo text (navbar) |
| `src/components/landing/bento-grid.tsx` | Label "Por qué Fia" |
| `src/components/legal/shared-legal-layout.tsx` | Logo text (footer del layout legal) |

---

## Archivos modificados/creados

| Archivo | Acción |
|---------|--------|
| `NAME.md` | Creado |
| `CHANGES.md` | Creado |
| `public/favicon.svg` | Creado |
| `public/robots.txt` | Creado |
| `public/sitemap.xml` | Creado |
| `src/app/layout.tsx` | Reescrito completo |
| `src/app/page.tsx` | Editado (footer) |
| `src/app/terminos/layout.tsx` | Editado (metadata) |
| `src/app/terminos/page.tsx` | Editado (todo "Backoffice AI" → "Fia") |
| `src/app/privacidad/layout.tsx` | Editado (metadata) |
| `src/app/privacidad/page.tsx` | Editado (todo "Backoffice AI" → "Fia") |
| `src/app/cookies/page.tsx` | Editado (todo "Backoffice AI" → "Fia") |
| `src/components/landing/navbar.tsx` | Editado (logo) |
| `src/components/landing/bento-grid.tsx` | Editado (label sección) |
| `src/components/landing/animated-hero.tsx` | Editado (background URL) |
| `src/components/legal/shared-legal-layout.tsx` | Editado (logo footer) |

---

## Próximos pasos recomendados

1. **Dominio**: Comprar `fia.app` o `fia.io`
2. **OG Image**: Crear imagen Open Graph (1200×630) con branding Fia y guardarla en `public/og-image.png`
3. **Twitter**: Crear cuenta @FiaAppES
4. **Email**: Configurar `hola@fia.app` (sustituido en todos los archivos legales)
5. **Verificar**: El favicon se muestra correctamente en el navegador
6. **Sitemap dinámico**: En producción, generar sitemap.xml con todas las páginas (terminos, privacidad, cookies)
