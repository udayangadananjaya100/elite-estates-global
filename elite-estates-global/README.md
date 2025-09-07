# Elite Estates Global

🏛️ **Luxury Real Estate Investment Platform**

A sophisticated Next.js application for elite real estate investment opportunities worldwide. Built for high-net-worth individuals seeking exclusive property investments in prime locations.

## ✨ Features

### 🏗️ **Architecture & Technology**
- **Next.js 15.5.2** with App Router and Turbopack
- **TypeScript** for type-safe development
- **Tailwind CSS v4** for modern, responsive design
- **Prisma ORM** for database management
- **NextAuth.js** for secure authentication
- **Framer Motion** for smooth animations

### 🎯 **Core Functionality**
- **Property Listings**: Hotels, Villas, and Commercial properties
- **Advanced Filtering**: Type, location, price range, and amenities
- **Investment Analytics**: ROI estimates and market insights
- **User Authentication**: Secure login and user management
- **Responsive Design**: Optimized for all devices
- **SEO Optimized**: Built for search engine visibility

### 🎨 **Design System**
- **Luxury Aesthetic**: Premium gold (#D4AF37) and neutral color palette
- **Typography**: Playfair Display (headings) + Montserrat (body)
- **Custom Components**: Shadcn/UI-inspired component library
- **Accessibility**: WCAG compliant and screen reader friendly

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL (production) or SQLite (development)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/elite-estates-global.git

# Navigate to project directory
cd elite-estates-global

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma db push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── properties/        # Property listing pages
│   └── blog/              # Market insights blog
├── components/
│   ├── home/              # Homepage components
│   ├── layout/            # Layout components
│   ├── properties/        # Property-related components
│   └── ui/                # Reusable UI components
├── lib/                   # Utility functions
└── types/                 # TypeScript type definitions
```

## 🔧 Configuration

### Environment Variables

```env
# Database
DATABASE_URL="your-database-connection-string"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# Optional: Email configuration
SMTP_HOST="your-smtp-host"
SMTP_PORT="587"
SMTP_USER="your-email"
SMTP_PASS="your-password"
```

## 🏠 Property Types

- **🏨 Hotels**: Luxury hospitality investments
- **🏡 Villas**: Premium residential properties
- **🏢 Commercial**: High-yield commercial real estate

## 💎 Investment Features

- **ROI Calculator**: Automated return on investment estimates
- **Market Analysis**: Comprehensive market insights and trends
- **Portfolio Management**: Track and manage investment properties
- **Expert Consultation**: Connect with real estate professionals

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Run database migrations
npm run db:studio    # Open Prisma Studio
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and ensure code quality
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Udayanga Damunugama**
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- **Next.js Team** for the excellent framework
- **Vercel** for hosting and deployment platform
- **Shadcn/ui** for component inspiration
- **Tailwind CSS** for the utility-first CSS framework

---

**Built with ❤️ for the luxury real estate market**