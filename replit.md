# SalvonixTech Website

## Overview
SalvonixTech is a professional web and mobile development company website based in Barcelona, Spain. This is a static HTML/CSS/JavaScript website showcasing their services, portfolio, and company information.

## Project Structure
- **Type**: Static Website (HTML/CSS/JavaScript)
- **Framework**: Bootstrap 5.3.2
- **Features**: 
  - Progressive Web App (PWA) capabilities with Service Worker
  - Multi-language support (Spanish/English)
  - Dark/Light theme toggle
  - Responsive design
  - SEO optimized with structured data (JSON-LD)
  - Cookie consent management (GDPR compliant)
  - Clean URLs (no .html extension required)
  - Services dropdown navigation

## Folder Structure
```
/
├── assets/
│   ├── css/
│   │   └── custom.css          # Custom styling
│   ├── js/
│   │   ├── main.js             # JavaScript functionality
│   │   └── sw.js               # Service Worker for PWA
│   └── images/                 # Image assets
├── pages/
│   ├── services/               # Service pages
│   │   ├── web-development.html
│   │   ├── mobile-development.html
│   │   ├── seo.html
│   │   ├── data-automation.html
│   │   ├── cloud.html
│   │   ├── E-commerce.html
│   │   └── WordPress.html
│   ├── blog/                   # Blog articles
│   │   ├── react-best-practices.html
│   │   ├── mobile-app-security.html
│   │   └── ... (other blog posts)
│   └── legal/                  # Legal pages
│       ├── cookies.html
│       ├── privacidad.html
│       └── Términos.html
├── index.html                  # Homepage
├── services.html               # Services overview
├── about.html                  # About page
├── blog.html                   # Blog listing
├── contact.html                # Contact page
├── 404.html                    # Custom 404 page
├── server.py                   # Python HTTP server
├── sitemap.xml                 # XML sitemap
├── robots.txt                  # Robots file
└── site.webmanifest           # PWA manifest
```

## Architecture
- **Frontend**: Pure HTML/CSS/JavaScript
  - Bootstrap 5.3.2 (via CDN)
  - Bootstrap Icons
  - Font Awesome
  - Animate.css
- **Server**: Python HTTP server on port 5000 with clean URL support
- **Deployment**: Static site hosting

## Recent Changes
- **2025-12-12**: Website modernization and design update
  - Updated hero section with new tagline: "Transformamos Ideas en Realidad Digital"
  - Added floating info badges ("Agencia Digital en Barcelona", "99.9% Uptime", "Core Web Vitals")
  - Created modern animated SVG logo with hexagon design and gradient effects
  - Added floating WhatsApp button (+34 667 756 999) to all pages (index, about, contact, services, blog, 404)
  - Added scroll-to-top button with smooth animation
  - Enhanced CSS with new animations (fadeInUp, slideInUp, bounce, pulse)
  - Improved navbar with scroll effects and better dropdown styling
  - Created .htaccess file for clean URLs, security headers, and caching rules
  - Updated copyright year from 2024 to 2025 across all pages
- **2025-12-12**: Major website restructuring for SEO best practices
  - Reorganized folder structure: /assets, /pages/services, /pages/blog, /pages/legal
  - Implemented services dropdown navigation with icons
  - Updated all internal links to hierarchical URLs (/services/*, /blog/*, /legal/*)
  - Created robots.txt for search engine crawling
  - Updated sitemap.xml with new URL structure
  - Added dropdown CSS styling with dark theme support
  - Updated service worker with new paths
  - Enhanced server.py routing for new folder structure
- **2025-12-12**: Comprehensive website content update
  - Updated branding with new tagline: "Navigating Your Digital Future"
  - Updated contact info: +34 667 756 999, Carrer Llobregat 79/81, Barcelona 08028
  - Expanded from 3 to 5 core services
  - Created new service pages: data-automation.html, cloud.html
  - Added FAQ sections with JSON-LD schema to all service pages
  - Updated all meta descriptions and titles per client document
  - Updated copyright year to 2025 across all pages

## URL Structure
All pages are accessible without the .html extension:

### Main Pages
- `/` - Homepage
- `/services` - Services overview
- `/about` - About
- `/blog` - Blog
- `/contact` - Contact

### Service Pages
- `/services/web-development` - Web Service Development
- `/services/mobile-development` - Mobile Application Development
- `/services/seo` - SEO & Digital Marketing
- `/services/data-automation` - Web Scraping & Data Automation
- `/services/cloud` - Cloud Deployment & Management
- `/services/ecommerce` - E-commerce Solutions
- `/services/wordpress` - WordPress Development

### Blog Pages
- `/blog/react-best-practices` - React Best Practices
- `/blog/mobile-app-security` - Mobile App Security
- `/blog/progressive-web-apps` - Progressive Web Apps
- (and other blog articles)

### Legal Pages
- `/legal/privacy` - Privacy Policy
- `/legal/terms` - Terms of Service
- `/legal/cookies` - Cookie Policy

## 5 Core Services
1. Web Service Development
2. Mobile Application Development
3. SEO & Digital Marketing
4. Web Scraping & Data Automation
5. Cloud Deployment & Management

## Development
The website runs on a Python HTTP server that:
- Serves static files from organized folder structure
- Handles clean URLs with hierarchical routing
- Provides contact form API at /api/contact with CORS support
- Shows custom 404 error page for missing pages
- Adds cache control headers to prevent browser caching issues
- Listens on 0.0.0.0:5000 for Replit compatibility

## Contact Form
The contact form sends data to /api/contact endpoint. To enable email sending:
- Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS environment variables
- Emails are sent to info@salvonixtech.net

## Deployment
Configured as a static site deployment that serves all HTML, CSS, JS, and asset files directly from the root directory.

## User Preferences
- Clean URLs preferred (no .html extension in URLs)
- Hierarchical URL structure for SEO (/services/*, /blog/*, /legal/*)
- Spanish as primary language with English toggle
