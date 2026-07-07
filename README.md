# Jaykesh Kumar — Developer Portfolio

A modern, responsive developer portfolio showcasing my full-stack projects, technical skills, internship experience, education, and software development work.

## Live Portfolio

**Website:**  
https://jaykesh-portfolio.vercel.app/

---

## About

I am Jaykesh Kumar, a Computer Science and Engineering student at Madan Mohan Malaviya University of Technology (MMMUT), Gorakhpur, with a strong interest in full-stack software development.

I focus on building practical web applications using modern frontend and backend technologies. My work includes SaaS platforms, real-time communication systems, multi-vendor e-commerce applications, authentication workflows, database-driven applications, payment integrations, and responsive user interfaces.

This portfolio brings together my selected projects, technical skills, internship experience, education, resume, and contact information in one place.

---
## Preview

![Jaykesh Kumar Developer Portfolio](screenshots/portfolio-preview.png)

## Featured Projects

### 1. Project Management SaaS

A full-stack project management platform designed for managing organizations, teams, projects, tasks, and collaborative workflows.

**Key Features**
- Organization and workspace management
- Project and task workflows
- Role-based access patterns
- Modern authentication
- Relational database architecture
- Event-driven background workflows
- Responsive dashboard interface

**Technologies**
- React.js
- Node.js
- Express.js
- PostgreSQL
- Prisma
- Clerk
- Inngest
- Neon

**Source Code:**  
https://github.com/JAYKESH-KUMAR/project-management-saas

---

### 2. GoCart

A multi-vendor e-commerce platform designed around real-world marketplace workflows for customers, sellers, products, and orders.

**Key Features**
- User authentication
- Product management
- Seller workflows
- Shopping cart functionality
- Order management
- Product image handling
- Responsive marketplace interface

**Technologies**
- Next.js
- Node.js
- MongoDB
- Clerk
- Cloudinary

**Source Code:**  
https://github.com/JAYKESH-KUMAR/gocart

---

### 3. QuickChat Pro

A real-time chat application built for responsive and interactive communication.

**Key Features**
- Real-time messaging
- User authentication
- Client-server communication
- Modern chat interface
- Responsive design
- Real-time event handling

**Technologies**
- React.js
- Node.js
- Express.js
- MongoDB
- Socket.IO

**Source Code:**  
https://github.com/JAYKESH-KUMAR/QuickChat-Pro

---

### 4. Get Me A Chai

A crowdfunding platform that allows creators to receive financial support through integrated payment workflows.

**Key Features**
- User authentication
- Creator profiles
- Support and contribution workflows
- Payment integration
- Database-backed user flows
- Responsive interface

**Technologies**
- Next.js
- MongoDB
- NextAuth.js
- Razorpay

**Source Code:**  
https://github.com/JAYKESH-KUMAR/get-me-a-chai

---

## Portfolio Features

- Fully responsive design for desktop, tablet, and mobile devices
- Smooth navigation between portfolio sections
- Active navigation state based on scroll position
- Interactive profile image with tilt effects
- Dynamic typing animation
- Categorized technical skills section
- Internship experience timeline
- Education timeline
- Interactive project cards
- Detailed project modal views
- Direct links to project source code and live applications
- Downloadable resume
- Contact form with EmailJS integration
- Toast notifications for form feedback
- Environment-based configuration
- Animated background effects
- Custom responsive navigation menu
- Social profile integration
- Vercel deployment

---

## Tech Stack

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS

### UI and Interaction

- React Icons
- React Parallax Tilt
- React Type Animation
- React Toastify

### Contact Integration

- EmailJS

### Build and Development Tools

- Vite
- npm
- PostCSS
- Autoprefixer
- Oxlint

### Deployment

- Vercel

---

## Project Structure

```text
myportfolio/
├── public/
│   ├── Jaykesh-Kumar-Resume.pdf
│   ├── favicon.svg
│   ├── icons.svg
│   └── profile.png
│
├── src/
│   ├── assets/
│   │   ├── company_logo/
│   │   ├── education_logo/
│   │   ├── tech_logo/
│   │   └── work_logo/
│   │
│   ├── components/
│   │   ├── About/
│   │   │   └── About.jsx
│   │   ├── Contact/
│   │   │   └── Contact.jsx
│   │   ├── Education/
│   │   │   └── Education.jsx
│   │   ├── Experience/
│   │   │   └── Experience.jsx
│   │   ├── Footer/
│   │   │   └── Footer.jsx
│   │   ├── Navbar/
│   │   │   └── Navbar.jsx
│   │   ├── Skills/
│   │   │   └── Skills.jsx
│   │   ├── Work/
│   │   │   └── Work.jsx
│   │   └── BlurBlob.jsx
│   │
│   ├── App.jsx
│   ├── constants.js
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Getting Started

### Prerequisites

Make sure Node.js and npm are installed on your system.

### 1. Clone the Repository

```bash
git clone https://github.com/JAYKESH-KUMAR/jaykesh-portfolio.git
```

### 2. Move into the Project Directory

```bash
cd jaykesh-portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

Use your own EmailJS configuration values. Do not commit the `.env` file to version control.

### 5. Start the Development Server

```bash
npm run dev
```

The application will run on the local development URL shown by Vite in the terminal.

### 6. Create a Production Build

```bash
npm run build
```

### 7. Preview the Production Build

```bash
npm run preview
```

---

## Environment Variables

The contact form uses EmailJS. Environment-specific values are excluded from version control and should not be committed to the repository.

Required variables:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The `.env` file should remain ignored through `.gitignore`.

> Note: Vite exposes `VITE_`-prefixed variables to client-side code. The EmailJS public key is therefore not a server-side secret. Repository exclusion keeps configuration values out of the source history, while EmailJS account and template security settings should also be configured appropriately.

---

## Deployment

The portfolio is deployed on Vercel.

**Live Website:**  
https://jaykesh-portfolio.vercel.app/

For production deployment, configure the following environment variables in the Vercel project settings:

```env
VITE_EMAILJS_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY
```

After adding or changing environment variables, redeploy the application so the updated values are included in the production build.

---

## Contact

**Jaykesh Kumar**

**Portfolio:**  
https://jaykesh-portfolio.vercel.app/

**GitHub:**  
https://github.com/JAYKESH-KUMAR

**LinkedIn:**  
https://www.linkedin.com/in/jaykesh-kumar-553070325/

**Instagram:**  
https://www.instagram.com/jaykesh_tech/

---

## Author

**Jaykesh Kumar**  
Computer Science and Engineering Student  
Madan Mohan Malaviya University of Technology, Gorakhpur

---

Built and maintained by Jaykesh Kumar.