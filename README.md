# Unique Hospitals — Evolving Human Health

Official website for **Unique Hospitals** and its active clinical division **Unique Surgicalcare Centre**, located in Yelahanka New Town, Bengaluru, Karnataka 560064.

🌐 **Production Domain**: [https://uniquehospitals.co.in](https://uniquehospitals.co.in)

---

## 🏥 Clinical Structure & Key Divisions

- **Unique Hospitals (Primary Institutional Brand)**: Tagline *"Evolving Human Health"*. Patient-first healthcare institution grounded in clinical integrity, transparent medical guidance, and long-term preventive wellness.
- **Unique Surgicalcare Centre (Active Clinical Division)**: Outpatient surgical consultations, pre-operative clinical workups, and structured post-procedure follow-ups.
- **Lifetime Health Membership**: Exclusive preventive healthcare initiative capped at the first 1,000 Founding Members for a one-time ₹10,000 fee, providing annual full-body and blood checkups for life.

---

## ⚡ Architecture & Tech Stack

- **Framework**: Semantic HTML5 + Tailwind CSS + Vanilla Modern JavaScript (zero-build, ultra-fast TTFB and high Core Web Vitals).
- **SEO & AI Search (GEO / AEO)**:
  - Canonical URLs, Open Graph, and Twitter Cards configured for `uniquehospitals.co.in`.
  - Schema.org JSON-LD Structured Data (`Hospital` + `MedicalClinic`).
  - Strict Rule: Zero FAQs and zero `FAQPage` schema anywhere on the site.
  - Dedicated search engine directives: `sitemap.xml`, `robots.txt`, and `llms.txt`.
- **Server Configuration**: Production `.htaccess` for Hostinger LiteSpeed/Apache ensuring HTTPS enforcement, clean URL routing, GZIP compression, and aggressive asset caching.

---

## 🚀 Automated CI/CD Deployment

This repository uses automated GitHub Actions continuous deployment to sync directly to Hostinger:

```mermaid
flowchart LR
    A["Antigravity Workspace<br/>(Local Changes)"] -->|"git push"| B["GitHub Repository<br/>(main branch)"]
    B -->|"GitHub Actions<br/>(FTP-Deploy-Action)"| C["Hostinger Live Site<br/>(public_html)"]
```

- **Workflow File**: `.github/workflows/deploy.yml`
- **Trigger**: Every push to `main` branch automatically deploys all modified files to Hostinger `public_html/`.

---

## 📞 Direct Clinic Coordination Desks

- **Surgicalcare Appointments**: `+91 99726 99001` (WhatsApp & Direct Line)
- **Membership Enquiries**: `+91 90357 99247` (Founding Member Support)

---

© 2026 Unique Hospitals. All rights reserved.
