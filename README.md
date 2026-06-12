# Defensa & Justicia - Frontend

Frontend moderno en React/Next.js 16 para el sitio de la firma de abogados **A Justicia** ubicada en Copiapó, Chile.

## 📋 Descripción del Proyecto

Sistema web profesional para una firma de abogados que ofrece servicios en 5 áreas del derecho:
- Derecho Laboral
- Derecho Penal
- Derecho Tributario
- Derecho Civil
- Derecho Familiar

El sitio integra WordPress como headless CMS, WooCommerce para servicios, y tecnologías modernas para una experiencia de usuario excepcional.

## 🛠️ Stack Tecnológico

- **Frontend Framework**: Next.js 16 con App Router
- **Lenguaje**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animaciones**: 
  - Framer Motion (animaciones de componentes)
  - GSAP 3 con ScrollTrigger (animaciones basadas en scroll)
- **CMS**: WordPress REST API (headless)
- **Ecommerce**: WooCommerce API
- **Canvas**: Animaciones de partículas personalizadas
- **Fuentes**: Google Fonts (Open Sans, Playfair Display, Georgia serif)

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout con metadatos SEO
│   │   ├── page.tsx                   # Home
│   │   ├── globals.css                # Estilos globales y tema
│   │   ├── blog/
│   │   │   ├── page.tsx               # Blog index (cableado a WP)
│   │   │   └── [slug]/page.tsx        # Post individual (cableado a WP)
│   │   ├── derecho-laboral/page.tsx   # Hub Derecho Laboral
│   │   ├── derecho-penal/page.tsx     # Hub Derecho Penal
│   │   ├── derecho-tributario/page.tsx # Hub Derecho Tributario
│   │   ├── derecho-civil/page.tsx     # Hub Derecho Civil
│   │   └── derecho-familiar/page.tsx  # Hub Derecho Familiar
│   ├── components/
│   │   ├── sections/                  # Bloques del home
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ServicesGrid.tsx
│   │   │   ├── CredentialsSection.tsx
│   │   │   ├── TeamSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   ├── PressSection.tsx
│   │   │   ├── BlogPreview.tsx
│   │   │   ├── CTAForm.tsx
│   │   │   ├── ProcessTimeline.tsx
│   │   │   └── FAQs.tsx
│   │   ├── areas/                     # Template estandarizado de páginas de servicio
│   │   │   ├── AreaPage.tsx           # Compone los 8 bloques
│   │   │   ├── ServiceHero.tsx        # Hero con watermark del ícono identitario
│   │   │   ├── SubservicesGrid.tsx    # Cards 3D de subservicios
│   │   │   ├── WhyThisArea.tsx        # Banda navy con razones + métricas
│   │   │   ├── AreaTeam.tsx           # Equipo filtrado por área
│   │   │   ├── AreaFAQ.tsx            # Accordion de FAQs
│   │   │   └── RelatedBlog.tsx        # Posts del blog filtrados por área
│   │   ├── layout/                    # Header y Footer
│   │   └── ui/motion/                 # Primitivas de animación reutilizables
│   ├── lib/
│   │   ├── utils.ts                   # cn() para clases
│   │   ├── wp.ts                      # Cliente REST de WordPress
│   │   └── areas/                     # Configs hardcoded de las 5 áreas
│   │       ├── types.ts               # AreaConfig
│   │       ├── index.ts               # Registry + getArea()
│   │       ├── laboral.ts
│   │       ├── penal.ts
│   │       ├── tributario.ts
│   │       ├── civil.ts
│   │       └── familiar.ts
│   └── hooks/                         # Hooks de motion y scroll
├── .env.local                         # Variables de entorno locales
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

## 🧩 Páginas de servicio (`/derecho-{área}`)

Las 5 áreas de práctica (Laboral, Penal, Tributario, Civil, Familiar) comparten un único template en [src/components/areas/AreaPage.tsx](src/components/areas/AreaPage.tsx) compuesto por 8 bloques:

1. **ServiceHero** — eyebrow + título con palabra accent italic + watermark gigante del ícono de área + chip de trayectoria + CTAs (formulario / WhatsApp).
2. **SubservicesGrid** — 6–10 subservicios con cards 3D (`BorderDraw` + `InertiaGrid` + glow cursor).
3. **WhyThisArea** — banda navy con 3 razones específicas + 4 métricas animadas (`SlotCounter`).
4. **ProcessTimeline** — proceso genérico de trabajo (reutilizado del home).
5. **AreaTeam** — equipo filtrado por área con `MaskReveal`.
6. **AreaFAQ** — accordion con 5–6 preguntas específicas.
7. **RelatedBlog** — 3 posts del blog filtrados por área.
8. **CTAForm** — formulario final (reutilizado del home).

Cada área es un **archivo de config tipado** (`src/lib/areas/{slug}.ts`) que define hero, subservicios, FAQ, métricas, etc. El template no cambia: cambia el contenido. La firma visual única por área es el **`identityIcon`** (Briefcase / Scale / Calculator / FileText / Users) que aparece como watermark en el hero y en la banda navy.

## 🎨 Componentes Principales

### HeroSection
**Ubicación**: `src/components/sections/HeroSection.tsx`

Hero profesional con dos fases:

**Fase 1 - Inicial (Fixed)**
- Título: "Defensa & Justicia - Abogados"
- Background con partículas animadas en dorado
- Imagen de fondo con overlay oscuro
- Hint de scroll animado
- **Posición**: Fixed en viewport (no se mueve al hacer scroll)

**Fase 2 - Al hacer scroll**
- **Izquierda**: Promesa + 5 feature bullets
- **Derecha**: Formulario de contacto
- Ambos entran con animaciones parallax desde los lados
- Se activan solo después de scrollear la altura del hero

**Características técnicas**:
- Canvas con 80 partículas conectadas
- ScrollTrigger GSAP para animaciones suaves
- Parallax effects en múltiples capas
- Tipografía serif (Georgia) para elegancia profesional
- Responsive (mobile-first)
- Transiciones de opacidad y escala

### Otros Componentes

- **Header**: Navegación sticky con logo y menú
- **ServicesGrid**: Grid de 5 áreas de práctica legal
- **AboutSection**: Información sobre la firma
- **TeamSection**: Perfiles de abogados
- **TestimonialsSection**: Testimonios de clientes
- **PressSection**: Novedades y prensa
- **BlogPreview**: Últimas 3 publicaciones del blog
- **CTABanner**: Banner con call-to-action
- **Footer**: Enlaces y contacto

## 🚀 Getting Started

### Requisitos
- Node.js 18+
- npm o yarn
- Conexión a WordPress (local o remoto)

### Instalación

1. **Instalar dependencias**:
```bash
npm install
```

2. **Configurar variables de entorno**:
```bash
cp .env.example .env.local
```

Editar `.env.local` con:
```
NEXT_PUBLIC_WP_BASE_URL=http://localhost:8888/app
WP_API_URL=http://localhost:8888/app/wp-json
WC_API_URL=http://localhost:8888/app/wp-json/wc/v3
REVALIDATION_SECRET=tu_secret_aqui
```

3. **Ejecutar servidor de desarrollo**:
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📝 Desarrollo

### Editar páginas
- **Página principal**: `src/app/page.tsx`
- **Layouts**: `src/app/layout.tsx`
- **Componentes**: `src/components/sections/*.tsx`

El servidor se actualiza automáticamente al guardar cambios.

### Agregar nuevas secciones
1. Crear componente en `src/components/sections/`
2. Importar en `src/app/page.tsx`
3. Agregar en el JSX

### Estilos
Se usa **Tailwind CSS v4** con clases utility. Variables de color personalizadas:
```css
--navy-900: #0f1e35
--charcoal: #2c2c2c
--amber-600: #d97706
```

## 📦 Características Implementadas

✅ **Hero Section**
- Animaciones parallax con GSAP ScrollTrigger
- Canvas con partículas conectadas
- Formulario de contacto integrado
- Diseño responsive

✅ **WordPress Integration**
- API REST para contenido dinámico
- ISR (Incremental Static Regeneration) con 1 hora de revalidación
- Caché de posts y páginas
- Soporte para imágenes destacadas

✅ **Performance**
- Image optimization con next/image
- Code splitting automático
- Lazy loading de componentes
- Caching de API calls

✅ **SEO**
- Metadata dinámico
- Open Graph tags
- Structured data (schema.org)
- Sitemap automático

## 🔧 Configuración

### Next.js Config
- **Turbopack**: Compilación rápida en desarrollo
- **App Router**: Routing moderno
- **Server Components**: Mejor performance
- **Dynamic Routes**: Soporta URLs dinámicas

### Tailwind
- **v4**: Sintaxis moderna
- **JIT Mode**: Clases generadas bajo demanda
- **Dark Mode**: Soportado
- **Responsive**: Mobile-first breakpoints

## 📚 Recursos

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [GSAP](https://greensock.com/gsap/)
- [WordPress REST API](https://developer.wordpress.org/rest-api/)

## 🚢 Deployment

El proyecto está optimizado para desplegar en:
- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS Amplify**

### Variables de entorno en producción
Configurar en el panel de control del hosting:
```
NEXT_PUBLIC_WP_BASE_URL
WP_API_URL
WC_API_URL
REVALIDATION_SECRET
```

## 📧 Contacto

Para consultas sobre el proyecto, contactar a:
- **Desarrollo**: Francis Cabib
- **Email**: francis.cabib06@gmail.com

---

**Última actualización**: Mayo 2026
**Versión**: 1.0.0
**Estado**: En desarrollo
