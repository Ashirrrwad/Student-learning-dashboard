# Aether Academic: Next-Gen Student Learning Dashboard

A modern, high-performance student learning dashboard built with Next.js App Router, Supabase, Tailwind CSS, and Framer Motion. The project focuses on server-rendered data, smooth animations, responsive design, and a premium user experience through a Bento Grid layout.

## Live Demo

Vercel Deployment: [student-learning-dashboard-sandy.vercel.app](https://student-learning-dashboard-sandy.vercel.app/)

## GitHub Repository

Repository: https://github.com/Ashirrrwad/Student-learning-dashboard

---

## Overview

Aether Academic is a futuristic learning dashboard designed for students to track their courses, learning progress, daily streaks, and activity patterns in a visually engaging environment.

The application follows modern frontend engineering practices including:

* Server Components for data fetching
* Supabase PostgreSQL integration
* Responsive Bento Grid layout
* Framer Motion powered animations
* Skeleton loading states
* Graceful error handling
* TypeScript-based architecture

---

## Features

### Dashboard Overview

* Welcome Hero Section
* Daily Learning Streak Indicator
* Dynamic Course Cards
* Activity Visualization Tile
* Responsive Sidebar Navigation

### Course Management

* Course data fetched from Supabase
* Dynamic icon rendering
* Animated progress bars
* Interactive hover states

### User Experience

* Dark mode design
* Smooth staggered page load animations
* Spring-based hover interactions
* Responsive layouts across devices
* Hardware-accelerated motion effects

### Reliability

* Server-side data fetching
* Loading skeletons
* Error boundaries
* Database failure handling

---

## Tech Stack

### Frontend

* Next.js 15 (App Router)
* React
* TypeScript
* Tailwind CSS

### Animation

* Framer Motion

### Backend & Database

* Supabase
* PostgreSQL

### Icons

* Lucide React

### Deployment

* Vercel

---

## Project Architecture

```text
src/
│
├── app/
│   ├── page.tsx
│   ├── loading.tsx
│   ├── error.tsx
│
├── components/
│   ├── Sidebar
│   ├── HeroTile
│   ├── CourseCard
│   ├── ActivityTile
│   ├── BentoGrid
│   └── SkeletonLoader
│
├── lib/
│   └── supabase
│
├── types/
│   └── course.ts
│
└── utils/
```

---

## Server Component Strategy

The dashboard uses Next.js Server Components to fetch course data directly from Supabase before rendering.

Benefits:

* Reduced client-side JavaScript
* Faster initial page load
* Improved SEO
* Secure database communication
* Better overall performance

Course data is fetched on the server and passed down to client components responsible for animations and interactions.

---

## Database Schema

### courses

| Column     | Type      |
| ---------- | --------- |
| id         | uuid      |
| title      | text      |
| progress   | integer   |
| icon_name  | text      |
| created_at | timestamp |

Example Records:

* Advanced React Patterns
* System Design Fundamentals
* AI Engineering
* TypeScript Mastery

---

## Animation Strategy

Framer Motion is used extensively throughout the application.

### Implemented Animations

#### Staggered Page Load

Dashboard tiles appear sequentially using:

* opacity transitions
* translateY transforms
* staggerChildren orchestration

#### Hover Effects

Cards feature:

* subtle scale animations
* spring physics
* glow enhancements
* smooth transitions

#### Progress Bars

Progress indicators animate from:

```text
0% → actual progress value
```

on initial render.

#### Navigation Interactions

Sidebar navigation uses animated state transitions for improved user feedback.

---

## Responsive Design

### Desktop (>1024px)

* Full Bento Grid Layout
* Expanded Sidebar
* Multi-column dashboard

### Tablet (768px–1024px)

* Compact Sidebar
* Two-column grid layout

### Mobile (<768px)

* Stacked dashboard layout
* Mobile-friendly navigation
* Optimized touch interactions

---

## Loading States

The application implements:

* Route-level loading.tsx
* Skeleton placeholders
* Animated pulse effects
* Non-blocking user experience

---

## Error Handling

Graceful error handling is implemented through:

* Next.js error boundaries
* Database connection validation
* User-friendly error messages
* Retry functionality

This prevents application crashes and improves reliability during network or database failures.

---

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Do not commit `.env.local`.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Ashirrrwad/Student-learning-dashboard.git
```

Navigate to the project:

```bash
cd Student-learning-dashboard
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run production server:

```bash
npm start
```

---

## Performance Considerations

The project prioritizes:

* Server-rendered data
* Minimal layout shifts
* Transform-based animations
* Optimized rendering
* Responsive performance
* Smooth user interactions

Animations rely primarily on:

* transform
* opacity

to avoid costly browser repaints and layout recalculations.

---

## Challenges & Solutions

### Challenge

Fetching dynamic course data while maintaining performance.

### Solution

Implemented Server Components with Supabase integration to fetch data before rendering.

### Challenge

Creating smooth animations without causing layout shifts.

### Solution

Used Framer Motion with transform-based animations and spring physics.

### Challenge

Maintaining responsiveness across screen sizes.

### Solution

Implemented adaptive Bento Grid layouts with Tailwind CSS responsive utilities.

---

## Future Improvements

* Authentication with Supabase Auth
* Real-time learning activity updates
* Course completion analytics
* User profile management
* Learning recommendations
* Dark/Light theme toggle
* Advanced data visualizations

---

## Author

Ashirwad Borkar

Computer Engineering Student | Frontend Developer | React Developer

GitHub: https://github.com/Ashirrrwad

---

## License

This project was developed as part of a Frontend Engineering Assignment and is intended for educational and evaluation purposes.
