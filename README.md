# 🚀 Modern Todo App with Floating Widget

A beautifully animated, glassmorphism-styled Todo app built with Next.js 15 + Tailwind 4.

## 📌 Overview

This is a modern, feature-rich Todo List application built with Next.js 15, React 19, and Tailwind CSS 4.
It includes all essential task management features plus something unique:

## 🪟 A detachable floating widget window

The widget (/widget) shows active tasks in real time, updating automatically as you add or complete tasks in the main dashboard.
Perfect for keeping your tasks always visible on your desktop while working.

## ✨ Features
### 🎨 UI / UX

Modern glassmorphism + gradient design

Smooth fade, hover, and staggered animations

Responsive, mobile-friendly layout

Polished empty states and transitions

### ✅ Core Todo Features

Add new tasks with title + description

Mark tasks as complete / active

Delete tasks

Filters: All / Active / Completed

Local storage persistence (no backend required)

### 🪟 Floating Widget Window

/widget shows active tasks in real-time

Automatically opens a compact, moveable desktop window

Works even in a separate tab or window

Ideal “task monitor” while coding or studying

### 📱 Mobile Support

/widget can be added to phone home screen

Works like a minimal task dashboard

## ⚡ Tech Stack

Next.js 15 App Router

React 19

Tailwind CSS 4

LocalStorage Sync

Optional floating window automation

## 📂 Project Structure
```
app/
│
├── page.js               # Main dashboard
├── widget/
│   └── page.js           # Floating widget
│
├── layout.js             # Root layout
├── globals.css           # Tailwind global styles
│
postcss.config.mjs   

```

## 🛠️ Installation & Setup
### 1️⃣ Clone the repository
```
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git

cd YOUR-REPO
```

### 2️⃣ Install dependencies
```
npm install
```

### 3️⃣ Start development server
```
npm run dev
```

### 4️⃣ Open the app
```
Main dashboard:

http://localhost:3000


Widget page:

http://localhost:3000/widget

```

## 🪟 Using the Floating Widget
### 📌 Auto-open

When you open the main dashboard, it attempts to automatically open a floating window:

width: 360px  
height: 640px  
movable + resizable  
no toolbars  


Browsers may block the popup on the first attempt → you’ll see a button:

“Open Floating Widget”

Click it once, and from then on, it will auto-open for the entire session.

### 📱 View Widget on Phone (Local Network)

Make sure laptop & phone are on the same WiFi

Get your computer’s IP address (Windows: ipconfig)

Run:
```
npx next dev --hostname 0.0.0.0


On phone browser:

http://YOUR-IP:3000/widget
```

## 🌐 Deployment

Deploy easily on platforms like:

Vercel (recommended for Next.js)

Netlify

Cloudflare Pages

Deploy on Vercel
```
npm i -g vercel

vercel
```
## 🚧 Future Enhancements (Ideas)

 🔄 Sync tasks across devices (Supabase / MongoDB API)

 🎚️ Add Light/Dark mode toggle

 📆 Add due dates + reminders

🔔 Notification badge on widget

 🔄 Realtime updates using WebSockets

## 🤝 Contributing

Contributions are welcome!
Feel free to fork the project and submit a pull request.

## 📝 License

This project is licensed under the MIT License.

## ⭐ Support

If you like this project, please star the repo ⭐
Your support motivates future updates!
