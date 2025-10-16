# ☕ Coffee Shop POS App 🛍️

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)  
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)  
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)](https://www.typescriptlang.org/)  
[![Vite](https://img.shields.io/badge/Vite-5.0-brightgreen)](https://vitejs.dev/)  
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-blueviolet)](https://supabase.com/)

A modern web-based **Point of Sale (POS) system** for coffee shops. Manage **menus**, **inventory**, and **orders** with a sleek UI built using **React**, **TypeScript**, and **shadcn UI**, powered by **Supabase**.

---

## 📋 Table of Contents

- [✨ Features](#-features)  
- [🛠️ Tech Stack](#-tech-stack)  
- [📂 Project Structure](#-project-structure)  
- [🖼️ Screenshots](#-screenshots)  
- [🚀 Getting Started](#-getting-started)  
- [🌐 Deployment](#-deployment)  
- [🤝 Contributing](#-contributing)  
- [📄 License](#-license)  

---

## ✨ Features

- 🏠 **Dashboard**: Sales summary & inventory overview  
- 🍽️ **Menu Management**:  
  - Add, edit, delete menu items  
  - Upload images via Supabase Storage  
- 📦 **Inventory Management**:  
  - Track stock levels  
  - CRUD operations for inventory items  
- 🛒 **Orders**:  
  - Place orders with multiple items  
  - Automatic total calculation  
- 🔒 **Authentication**: Email-only login using Supabase Auth  

> ⚠️ **Note**: No payment gateway integration included.

---

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript + Vite  
- **UI Components**: shadcn UI 🎨  
- **Backend & Auth**: Supabase (Auth, Database, Storage)  
- **State Management**: React Context + Custom Hooks  
- **Styling**: CSS Modules / Tailwind  

---

## 📂 Project Structure

```
src/
├── assets/                # Static assets (images, logos)
├── components/            # UI & functional components
│   ├── Auth/
│   ├── Inventory/
│   └── menu/
├── config/                # Supabase client configuration
├── context/               # React Contexts
├── hooks/                 # Custom hooks
├── lib/                   # Utilities and storage functions
├── pages/                 # Main pages (Dashboard, Inventory, Orders, etc.)
└── services/              # API calls and helpers
```
🚀 Getting Started
🔧 Prerequisites

Node.js >= 18.x
```
npm or yarn
```
Supabase project with:

Database

Auth (Email only)

Storage bucket for images

⚡ Installation
```
git clone https://github.com/yourusername/coffee-shop-pos.git
```
```
cd coffee-shop-pos
```
```
npm install
```
# or
```
yarn install
```

📝 Environment Variables
```
Create a .env file in the root:

VITE_SUPABASE_URL=https://your-supabase-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```
💻 Run the App
```
npm run dev
# or
yarn dev
```


Open in browser: http://localhost:8080

🌐 Deployment

Deploy on platforms like Vercel or Netlify

Ensure environment variables are configured on the hosting platform

🤝 Contributing

Fork the repository 🍴

Create a branch: 
```
git checkout -b feature-name 🌿
```
Commit your changes: 
```
git commit -m "Add new feature" 📝
```

Push the branch: 
```
git push origin feature-name 🚀
```

Open a Pull Request 🔀

📄 License

This project is licensed under the MIT License. 🟢