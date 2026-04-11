# resQcar

A location-based emergency mechanic and roadside assistance mobile application built for Sri Lanka.

Live site: www.resqcar.com

---

## Overview

resQcar connects stranded vehicle owners with the nearest available mechanic or garage using geolocation and real-time matching. The platform supports breakdown assistance, tow-truck booking, fuel delivery, and spare parts requests.

This repository contains the marketing page, with the Flutter mobile UI and Spring Boot backend maintained separately.

---

## Key Features

- **Real-Time Location Matching** — PostGIS-powered backend selects the closest available mechanic or garage.
- **Instant Alerts** — Users receive notifications the moment a mechanic accepts a job.
- **Service Types** — Repairs, towing, fuel delivery, spare parts, and vehicle diagnostics.
- **Mechanic and Garage Portal** — Accept or decline jobs, toggle availability.
- **Authentication** — JWT-based secure login for users, garages, and mechanics.
- **Marketing Page** — Animated landing page built with React, TypeScript, and Tailwind CSS.
- **Mobile UI** — Flutter screens covering the full request, tracking, and profile flow.

---

## Technologies

### Frontend (Marketing Page)
- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

### Mobile
- Flutter (Dart)

### Backend
- Node.js / NestJS
- REST API (users, jobs, garages, mechanics)
- JWT authentication
- Firebase authentication
- WebSockets for real-time updates

### Database
- PostgreSQL
- PostGIS for geospatial queries

---

## Project Status

- Marketing page — complete
- Flutter mobile UI — in development
- Backend API endpoints — in development
- Database and PostGIS setup — in development
- Payment integration — planned
- In-app chat — planned

---

## Team

- Imanjith Waniganayaka
- Shehan Joel Peiris
- Shevon Tharaka
- Supuni Jayarathne
- Devindi Nethmini Rathuge
- Sharinda Nicol

Supervisor: Ms. Nilakshi

---

## Contact

Email: resqcar.lk@gmail.com  
Phone: +94 72 328 8504  
Location: IIT, Colombo, Sri Lanka

---

CS-147 — SDGP Project 2025
