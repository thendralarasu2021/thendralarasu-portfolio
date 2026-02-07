# Thendralarasu S - Portfolio Website

A modern, responsive portfolio website built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Lucide React** icons.

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)

## 🚀 Features

- ✨ **Modern Design** - Clean, professional UI with gradient accents
- 📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop
- ⚡ **Fast Performance** - Optimized with Next.js 15 App Router
- 🎨 **Beautiful Animations** - Smooth transitions and micro-interactions
- 🌙 **Dark Theme** - Easy on the eyes with purple/pink gradients
- 📊 **3 Featured Projects** - Showcase your best work
- 💼 **Skills Section** - Organized tech stack display
- 📧 **Contact Form** - Get in touch easily
- 🔍 **SEO Optimized** - Meta tags for better discoverability
- 🎯 **TypeScript** - Type-safe code

## 📦 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Deployment:** Vercel (recommended)

## 🛠️ Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Run development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open in browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📂 Project Structure

```
portfolio-nextjs-project/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx    # Navigation bar
│   │   ├── Hero.tsx          # Hero section
│   │   ├── About.tsx         # Education & Certifications
│   │   ├── Skills.tsx        # Skills showcase
│   │   ├── Projects.tsx      # Projects display
│   │   ├── Contact.tsx       # Contact form & info
│   │   └── Footer.tsx        # Footer with social links
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page
├── public/                   # Static assets
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
├── next.config.js            # Next.js configuration
└── package.json              # Dependencies
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** (`app/components/Hero.tsx`)
   - Change name, title, and description
   - Update LinkedIn URL

2. **About Section** (`app/components/About.tsx`)
   - Update education details
   - Modify certifications list

3. **Skills Section** (`app/components/Skills.tsx`)
   - Add/remove skills
   - Customize skill categories

4. **Projects Section** (`app/components/Projects.tsx`)
   - Add your projects
   - Update tech stacks and descriptions

5. **Contact Section** (`app/components/Contact.tsx`)
   - Update email, phone, location
   - Modify LinkedIn profile URL

6. **Footer** (`app/components/Footer.tsx`)
   - Update social media links

### Change Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
theme: {
  extend: {
    colors: {
      // Add your custom colors
    }
  }
}
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Deploy"

Your site will be live at `https://your-project.vercel.app`

### Deploy to Netlify

1. **Build the project**
```bash
npm run build
```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder
   - Or connect your GitHub repo

### Deploy to Other Platforms

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions on:
- GitHub Pages
- Render
- Railway
- Custom VPS

## 📝 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## 🌐 Environment Variables

Create a `.env.local` file for environment variables:

```env
# Example
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

**Thendralarasu S**
- Email: thenddralkaviya833@gmail.com
- LinkedIn: [linkedin.com/in/thendral-arasu-s-1b211223a](https://linkedin.com/in/thendral-arasu-s-1b211223a)
- Location: Chennai, Tamil Nadu

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Lucide React](https://lucide.dev/) - Beautiful icons
- [Vercel](https://vercel.com/) - Deployment platform

---

Made with ❤️ by Thendralarasu S
