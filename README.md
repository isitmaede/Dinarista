# DINARISTA | The Currency Edition
![Dinarista Preview](./public/first.png)
![Dinarista Preview](./public/second.png)
Dinarista is a premium digital platform designed with a high-end editorial aesthetic. It provides real-time Libyan Dinar (LYD) exchange rates sourced directly from the Central Bank of Libya (CBL), coupled with a robust, production-ready API for developers.

## ⚡ Core Philosophy
Unlike traditional financial dashboards, Dinarista treats market data like a fashion editorial. It prioritizes bold typography, minimalist layouts, and smooth motion to turn currency tracking into a refined experience.

## ✨ Key Features

* **Editorial Magazine UI:** A high-contrast, bold interface inspired by premium fashion publications.
* **Production-Ready API:** Integrated REST endpoint with built-in caching and error handling.
* **Intelligent Scraping:** Real-time data extraction from CBL with regex-based resilience to structural changes.
* **Developer-Centric:** Live API documentation and JSON previews integrated directly into the landing page.
* **Stale-While-Revalidate:** Advanced caching logic that ensures 99.9% uptime even if the source site is temporarily unreachable.

## 🛠 Tech Stack

* **Frontend:** Next.js 15 (App Router), Tailwind CSS.
* **Animation:** Framer Motion (Orchestrated entrance and hover effects).
* **Backend:** Node.js, Axios, and Cheerio for high-performance web scraping.
* **Data Handling:** Custom caching layer with 5-minute TTL (Time-To-Live).

## 🚀 Getting Started

### Prerequisites
* Node.js 18.x or higher
* npm / yarn / pnpm

### Installation
1. Clone the repository:
   ```bash
   git clone [https://github.com/isitmaede/dinarista.git](https://github.com/isitmaede/dinarista.git)
Install dependencies:

Bash

npm install
Start the development server:

Bash

npm run dev
🔌 API Documentation
Developers can consume the latest market rates via the following endpoint:

GET /api/rates

Success Response Object:

JSON

{
  "status": "success",
  "base": "LYD",
  "rates": {
    "USD": "6.3676",
    "EUR": "7.4272"
  },
  "last_update": "21 Jan 2026, 03:00 AM",
  "source": "network"
}
📂 Project Architecture
app/api/price/route.js: The "Engine" — handles scraping, data cleaning, and caching.

components/MainBody.jsx: The "Editorial Core" — renders the primary currency cards and technical specs.

app/page.jsx: The "Orchestrator" — manages global state and data synchronization.

Designed for clarity and performance. Crafted for the Libyan developer ecosystem.