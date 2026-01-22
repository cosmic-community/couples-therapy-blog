# Couples Therapy Blog

![Couples Therapy Blog](https://imgix.cosmicjs.com/e69633c0-f790-11f0-8a00-c3fc1543b93d-photo-1516589178581-6cd7833ae3b2-1769086215197.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, compassionate blog platform for couples therapy content. Built with Next.js 16, Tailwind CSS, and powered by Cosmic CMS.

## Features

- 📝 **Dynamic Blog Posts** - Rich markdown content with full formatting support
- 👨‍⚕️ **Therapist Profiles** - Showcase author credentials and expertise
- 🏷️ **Category Organization** - Filter content by relationship topics
- 📱 **Fully Responsive** - Beautiful on all device sizes
- ⚡ **Lightning Fast** - Server-side rendering for optimal performance
- 🔍 **SEO Friendly** - Dynamic metadata for search engines

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=69721c520ca5f8fdf6c31962&clone_repository=69721dce0ca5f8fdf6c31981)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a blog with posts, authors, and categories. The topic of the blog is couples therapy"

### Code Generation Prompt

> "Based on the content model I created for 'Create a content model for a blog with posts, authors, and categories. The topic of the blog is couples therapy', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Cosmic](https://www.cosmicjs.com) - Headless CMS
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [react-markdown](https://github.com/remarkjs/react-markdown) - Markdown rendering

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with the couples therapy blog content model

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

4. Add your Cosmic credentials to `.env.local`:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

5. Run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the blog.

## Cosmic SDK Examples

### Fetching Posts

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Post

```typescript
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'post-slug' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This blog integrates with your Cosmic bucket using:

- **Posts** - Blog articles with rich metadata
- **Authors** - Therapist profiles linked to posts
- **Categories** - Topic organization for filtering

Learn more at the [Cosmic Documentation](https://www.cosmicjs.com/docs).

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in the Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Create a new site from Git in Netlify
3. Configure environment variables
4. Deploy with the build command: `bun run build`

<!-- README_END -->