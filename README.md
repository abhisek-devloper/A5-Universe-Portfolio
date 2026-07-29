# A5 Universe — Complete Project Guide
**Developer Ecosystem Platform | v2.0**
Author: Abhisek Gochhayat | 2025

---

## 📁 Project Structure

```
a5universe/
├── frontend/                    ← Vanilla HTML/CSS/JS (Current)
│   ├── index.html               ← Main SPA with all 11 sections
│   ├── css/style.css            ← Complete design system (dark mode, animations)
│   ├── js/main.js               ← All interactivity (search, filter, tabs, form)
│   └── img/                     ← Assets (profile, projects, courses)
│
├── backend/                     ← Django REST Framework API
│   ├── config/
│   │   ├── settings/
│   │   │   └── base.py          ← All Django settings
│   │   └── urls.py              ← Root URL router
│   ├── apps/
│   │   ├── authentication/      ← JWT auth, custom User model
│   │   ├── profiles/            ← Developer profile + Skills
│   │   ├── projects/            ← Portfolio projects CRUD
│   │   ├── blogs/               ← Blog platform (likes, comments, bookmarks)
│   │   ├── research/            ← Research papers + publications
│   │   ├── courses/             ← Course catalog
│   │   ├── community/           ← Discussions, Q&A, Events
│   │   ├── notices/             ← Announcements ticker
│   │   ├── achievements/        ← Awards, certifications
│   │   ├── contact/             ← Contact form + email notification
│   │   └── analytics/           ← Dashboard analytics
│   ├── utils/
│   │   ├── permissions.py       ← IsAdminOrReadOnly, IsOwnerOrAdmin
│   │   └── pagination.py        ← StandardPagination (12/page)
│   ├── requirements/
│   │   ├── base.txt
│   │   └── dev.txt
│   ├── Dockerfile
│   └── .env.example
│
├── nginx/nginx.conf             ← Reverse proxy config
└── docker-compose.yml           ← Full stack: Django + Postgres + Redis + Nginx
```

---

## 🏗️ Architecture Overview

```
Browser (User)
     │
     ▼
┌─────────────────────────────────────────────────────┐
│  FRONTEND  — HTML/CSS/JS (Vanilla SPA)              │
│  11 Sections: Home · About · Skills · Projects ·    │
│  Research · Blog · Courses · Community ·            │
│  Achievements · Recruiter · Contact                 │
└────────────────────────┬────────────────────────────┘
                         │ REST API calls (fetch/axios)
                         │ JWT Bearer Token
                         ▼
┌─────────────────────────────────────────────────────┐
│  Nginx Reverse Proxy  (port 80)                     │
│  /api/* → Django:8000 | /static/* → files          │
└────────────────────────┬────────────────────────────┘
                         ▼
┌─────────────────────────────────────────────────────┐
│  BACKEND — Django 5 + DRF                          │
│  ┌──────────────────────────────────────────────┐  │
│  │ JWT Middleware → Rate Limiting → CORS        │  │
│  │ → Router → ViewSet → Serializer              │  │
│  │ → ORM → PostgreSQL                           │  │
│  └──────────────────────────────────────────────┘  │
│  Media → Cloudinary CDN                            │
│  Email → SMTP (Gmail)                              │
│  Cache → Redis (optional)                          │
└─────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Frontend (no build step needed)
```bash
# Just open in browser
open a5universe/frontend/index.html

# Or serve locally
cd frontend && python -m http.server 5500
```

### Backend Setup
```bash
cd backend

# 1. Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements/dev.txt

# 3. Configure environment
cp .env.example .env
# Edit .env with your database URL, Cloudinary keys, etc.

# 4. Run migrations
python manage.py migrate

# 5. Create admin user
python manage.py createsuperuser

# 6. Start development server
python manage.py runserver
# API available at: http://127.0.0.1:8000/api/v1/
```

### Docker (Full Stack)
```bash
# Start everything
docker-compose up --build

# Run migrations inside container
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py createsuperuser

# Access:
# Frontend:  http://localhost
# API:       http://localhost/api/v1/
# Admin:     http://localhost/admin/
```

---

## 🔑 API Reference — All Endpoints

### Authentication  `/api/v1/auth/`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register/` | None | Create account |
| POST | `/login/` | None | Get JWT tokens (rate: 5/min) |
| POST | `/token/refresh/` | None | Refresh access token |
| POST | `/logout/` | ✅ | Blacklist refresh token |
| GET | `/me/` | ✅ | Get current user |
| PATCH | `/me/` | ✅ | Update user info |
| POST | `/password/change/` | ✅ | Change password |

**Login Request:**
```json
POST /api/v1/auth/login/
{ "email": "you@example.com", "password": "yourpass" }

Response:
{
  "access": "eyJ...",
  "refresh": "eyJ...",
  "user": { "id": "uuid", "email": "...", "role": "admin" }
}
```

**Auth Header for protected routes:**
```
Authorization: Bearer <access_token>
```

---

### Projects  `/api/v1/projects/`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | None | List projects (filter, search, paginate) |
| POST | `/` | Admin | Create project |
| GET | `/{slug}/` | None | Project detail (increments views) |
| PATCH | `/{slug}/` | Admin | Update project |
| DELETE | `/{slug}/` | Admin | Delete project |
| GET | `/featured/` | None | Top 3 featured projects |
| GET | `/categories/` | None | All categories |
| POST | `/{slug}/media/` | Admin | Upload project media |

**Query Params:**
```
?search=android
?category=web-app
?technology=kotlin
?status=completed
?is_featured=true
?year=2024
?page=1&page_size=12
```

---

### Blogs  `/api/v1/blogs/`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | None | Published blogs |
| POST | `/` | Admin | Create blog |
| GET | `/{slug}/` | None | Blog detail |
| PATCH | `/{slug}/` | Admin | Update blog |
| DELETE | `/{slug}/` | Admin | Delete blog |
| GET | `/featured/` | None | Featured blogs |
| POST | `/{slug}/like/` | ✅ | Toggle like |
| POST | `/{slug}/bookmark/` | ✅ | Toggle bookmark |
| GET | `/{slug}/comments/` | None | Get comments (nested) |
| POST | `/{slug}/comments/` | ✅ | Post comment |

---

### Research  `/api/v1/research/`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | None | List research items |
| GET | `/{slug}/` | None | Research detail |
| POST | `/` | Admin | Create research |
| PATCH | `/{slug}/` | Admin | Update |
| DELETE | `/{slug}/` | Admin | Delete |

---

### Courses  `/api/v1/courses/`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | None | Course list |
| GET | `/{id}/` | None | Course detail |
| POST | `/` | Admin | Add course |

---

### Community  `/api/v1/community/`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/posts/` | None | Community feed |
| POST | `/posts/` | ✅ | Create post |
| GET | `/posts/{id}/` | None | Post detail |
| POST | `/posts/{id}/like/` | ✅ | Toggle like |
| GET | `/posts/{id}/comments/` | None | Get comments |
| POST | `/posts/{id}/comments/` | ✅ | Add comment |

---

### Other APIs
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/notices/` | GET | Active notices (ticker) |
| `/api/v1/achievements/` | GET | All achievements |
| `/api/v1/contact/` | POST | Submit contact form |
| `/api/v1/contact/list/` | GET (Admin) | View all messages |
| `/api/v1/analytics/overview/` | GET (Admin) | Dashboard counts |
| `/api/v1/analytics/popular/` | GET (Admin) | Top content |
| `/api/v1/search/?q=query` | GET | Global search |

---

## 🎨 Frontend Features (index.html)

| Feature | Description |
|---------|-------------|
| 11 Sections | Home, About, Skills, Projects, Research, Blog, Courses, Community, Achievements, Recruiter, Contact |
| Dark Mode | System detection + manual toggle, persisted in localStorage |
| Theme Colors | 10 color options, persisted |
| Global Search | Ctrl+K, debounced, searches all content types |
| Project Filter | By category + real-time text search |
| Skill Bars | Animated on scroll (IntersectionObserver) |
| Stat Counter | Animated number count-up |
| Swiper Slider | Testimonials with autoplay |
| Notice Ticker | Pause on hover, animated scroll |
| Contact Form | Validation + API call + success/error toast |
| Preloader | Smooth fade with spin animation |
| Scroll Reveal | Fade-in on scroll for all cards |
| Recruiter Portal | All key info in 30 seconds |
| Responsive | Mobile, tablet, desktop layouts |
| localStorage | Remembers last section, theme, color |

---

## 🗄️ Database Schema (Key Models)

```
User (UUID PK)
 ├── Profile (1:1) ─── bio, avatar, links, availability
 └── Skill (via Profile) ─── name, category, level, years

Project (UUID PK)
 ├── Category (FK)
 ├── Technology (M2M)
 └── ProjectMedia (FK) ─── images, videos

Blog (UUID PK)
 ├── Author (FK → User)
 ├── Category (FK)
 ├── Tag (M2M)
 ├── Comment (FK, nested via parent)
 ├── BlogLike (M2M via User)
 └── BlogBookmark (M2M via User)

Research (UUID PK)
 └── Tag (M2M)

CommunityPost (UUID PK)
 ├── Author (FK → User)
 ├── CommunityComment (FK, nested)
 └── CommunityLike (M2M)

ContactMessage, Notice, Achievement, Testimonial, Course, PageView
```

---

## 🔐 Security Checklist
- ✅ JWT with 15min access / 7day refresh + blacklist on logout
- ✅ Rate limiting: 5 login attempts/min, 100 anon/day
- ✅ CORS restricted to frontend domain only
- ✅ Django ORM prevents SQL injection
- ✅ Admin-only endpoints protected by `IsAdminOrReadOnly`
- ✅ Input validation in DRF serializers
- ✅ Argon2 password hashing
- ✅ CSRF middleware enabled
- ✅ WhiteNoise for secure static serving

---

## 🚢 Deployment

### Frontend → Netlify / Vercel
```bash
# Netlify drag & drop the frontend/ folder
# Or connect GitHub repo
```

### Backend → Render.com
```bash
# Build Command:
pip install -r requirements/base.txt && python manage.py collectstatic --noinput

# Start Command:
gunicorn config.wsgi:application --bind 0.0.0.0:$PORT
```

### Full Stack → Docker
```bash
docker-compose up --build -d
```

---

## 📦 Next.js Migration Path
When ready to upgrade frontend to Next.js 15 (as per Project Guide):
1. Run `npx create-next-app@latest frontend-next`
2. Copy API base URL from `.env.example`
3. All Django API endpoints remain identical
4. Replace `fetch()` calls with `SWR` or `React Query`
5. Deploy frontend to Vercel, backend stays on Render/Docker

---

*A5 Universe | Prepared by Abhisek Gochhayat | 2025 | v2.0*
