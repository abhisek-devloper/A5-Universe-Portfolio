# A5 Universe Project Structure

Here is the high-level architecture of your project. The legacy `A5 Universe` HTML folder has been removed, leaving a clean, modern full-stack application setup.

```text
a5universe/
├── A5 Universe V2 Development Prompt.pdf
├── Frontend UI-UX Requirements.pdf
├── README.md
├── LICENSE
│
├── backend/                  # Django Backend Application
│   ├── apps/                 # Modular Django apps
│   │   ├── accounts/
│   │   ├── achievements/
│   │   ├── analytics/
│   │   ├── authentication/
│   │   ├── blogs/
│   │   ├── community/
│   │   ├── contact/
│   │   ├── courses/
│   │   ├── notices/
│   │   ├── profiles/
│   │   ├── projects/
│   │   └── research/
│   ├── config/               # Django config and settings
│   ├── core/                 # Core ASGI/WSGI and environment settings
│   ├── media/                # User uploaded media
│   ├── static/               # Django static files
│   ├── utils/                # Helper utilities (permissions, pagination)
│   ├── requirements/         # Python dependency files
│   ├── .env.example
│   ├── Dockerfile
│   └── manage.py
│
├── frontend/                 # Next.js 15 Frontend Application
│   ├── public/               # Static assets (images, icons, etc.)
│   │   ├── images/
│   │   │   ├── a5_logo.svg
│   │   │   └── profile_pic.jpg
│   │   └── androidApp/
│   ├── src/
│   │   ├── app/              # Next.js App Router (Pages & Layouts)
│   │   │   ├── (public)/     # Public facing routes (Home, Projects, etc.)
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── layout.tsx    # Root Layout (Navbar, Footer, 3D Background)
│   │   │   └── globals.css
│   │   ├── components/       # Reusable React components
│   │   │   ├── Background3D.tsx
│   │   │   ├── cards/
│   │   │   ├── footer/
│   │   │   ├── navbar/
│   │   │   └── ui/           # Shadcn UI components
│   │   ├── features/         # Feature-specific logic & states
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utility libraries (e.g., utils.ts)
│   │   ├── services/         # API calls and external services
│   │   └── store/            # State management
│   ├── components.json       # Shadcn UI configuration
│   ├── next.config.ts        # Next.js configuration
│   ├── package.json          # Node dependencies
│   ├── postcss.config.mjs
│   └── tailwind.config.ts    # (Inferred)
│
├── docker/                   # Docker environment configurations
│   └── backend/
├── docker-compose.yml        # Orchestration for frontend, backend, and DB
│
├── docs/                     # Project Documentation
│   ├── API-Docs/
│   ├── Architecture/
│   ├── Database-Schema/
│   ├── Deployment/
│   └── ER-Diagram/
│
├── nginx/                    # NGINX reverse proxy configuration
│   └── nginx.conf
│
└── .github/                  # GitHub Actions (CI/CD)
    └── workflows/
        ├── backend-ci.yml
        ├── frontend-ci.yml
        └── deploy.yml
```
