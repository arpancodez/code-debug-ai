# CodeDebug AI - AI-Powered Debugging Assistant

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black.svg)

## 🚀 Overview

CodeDebug AI is a cutting-edge full-stack SaaS application that leverages artificial intelligence to provide intelligent debugging assistance. It analyzes error messages, examines your codebase context, and suggests optimal fixes with real-time feedback.

### ✨ Key Features

- **Intelligent Error Analysis**: AI-powered error detection and explanation
- **Codebase-Aware Suggestions**: Context-aware fix recommendations
- **Real-Time Debugging**: Instant feedback as you code
- **Multi-Language Support**: JavaScript, TypeScript, Python, Java, and more
- **Error History Tracking**: Maintain a history of debugged errors
- **Code Search Integration**: Find similar issues in your codebase
- **Collaborative Features**: Share debugging sessions
- **API Integrations**: Connect with GitHub, GitLab, and Bitbucket
- **Advanced Analytics**: Insights on coding patterns and error trends
- **Dark Mode Support**: Beautiful UI for extended coding sessions

## 📋 Tech Stack

### Frontend
- **React 18** - UI library
- **Next.js 14** - Full-stack framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Axios** - API client

### Backend
- **Next.js API Routes** - Serverless functions
- **Node.js** - Runtime
- **MongoDB** - Database
- **Claude AI (Anthropic)** - LLM for debugging
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### DevOps & Tools
- **Docker** - Containerization
- **Vercel** - Deployment
- **GitHub Actions** - CI/CD
- **ESLint** - Code quality
- **Prettier** - Code formatting

## 🎯 Project Structure

```
code-debug-ai/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── debug/
│   │   ├── errors/
│   │   └── users/
│   ├── dashboard/
│   ├── auth/
│   └── page.tsx
├── components/
│   ├── ui/
│   ├── common/
│   └── debug/
├── lib/
│   ├── utils/
│   ├── db/
│   └── api/
├── types/
├── store/
├── middleware/
├── public/
├── styles/
├── .env.example
├── next.config.js
├── tsconfig.json
├── tailwind.config.js
└── package.json
```

## 🔧 Installation

### Prerequisites
- Node.js >= 18.0.0
- npm or yarn
- MongoDB Atlas account
- Claude API key (Anthropic)

### Step 1: Clone the Repository
```bash
git clone https://github.com/arpancodez/code-debug-ai.git
cd code-debug-ai
```

### Step 2: Install Dependencies
```bash
npm install
# or
yarn install
```

### Step 3: Environment Setup
```bash
cp .env.example .env.local
```

Update `.env.local` with your credentials:
```
NEXT_PUBLIC_API_URL=http://localhost:3000
MONGODB_URI=your_mongodb_connection_string
CLAUDE_API_KEY=your_claude_api_key
NEXT_PUBLIC_CLAUDE_MODEL=claude-3-sonnet-20240229
JWT_SECRET=your_jwt_secret_key
NEXT_PUBLIC_JWT_EXPIRY=7d
```

### Step 4: Run Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📚 API Documentation

### Authentication

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

### Debug Endpoints

#### Analyze Error
```
POST /api/debug/analyze
Authorization: Bearer {token}
Content-Type: application/json

{
  "error": "TypeError: Cannot read property 'map' of undefined",
  "stackTrace": "...",
  "codeContext": "...",
  "language": "javascript"
}
```

#### Get Error History
```
GET /api/debug/history
Authorization: Bearer {token}
```

## 🎨 Features Demo

### Error Analysis
- Paste error messages or code snippets
- AI analyzes and provides instant explanations
- Suggests fixes with code examples

### Real-Time Debugging
- Live error tracking as you develop
- VS Code extension integration (planned)
- Quick fix suggestions

### Error Database
- Search through error history
- Filter by language, type, or date
- Track resolution patterns

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Run tests (coming soon)
npm test
```

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Follow prompts to configure your deployment.

### Environment Variables for Production
- Set all `.env.local` variables in Vercel dashboard
- Ensure MongoDB URI points to production database
- Use strong JWT_SECRET

## 📊 Performance Optimization

- Next.js Image Optimization enabled
- Code splitting and lazy loading
- ISR (Incremental Static Regeneration)
- Database indexing on frequently queried fields
- Response caching strategies

## 🔒 Security Features

- JWT-based authentication
- bcryptjs password hashing
- Environment variable encryption
- CORS protection
- Rate limiting on API routes
- Input validation with Zod
- SQL injection prevention via MongoDB parameterized queries

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with Next.js and React
- AI powered by Anthropic's Claude
- Database: MongoDB Atlas
- Deployment: Vercel

## 📧 Contact & Support

- GitHub: [@arpancodez](https://github.com/arpancodez)
- Email: support@codedebuggai.com
- Issues: [GitHub Issues](https://github.com/arpancodez/code-debug-ai/issues)

---

**Made with ❤️ by Arpan | 2025**