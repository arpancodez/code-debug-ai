// User Types
export interface User {
  _id: string;
  email: string;
  name: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResponse {
  token: string;
  user: Omit<User, 'password'>;
}

// Error Analysis Types
export interface ErrorInput {
  error: string;
  stackTrace?: string;
  codeContext?: string;
  language?: string;
  fileName?: string;
}

export interface ErrorAnalysis {
  _id: string;
  userId: string;
  error: string;
  stackTrace: string;
  codeContext: string;
  language: string;
  fileName: string;
  analysis: {
    explanation: string;
    rootCause: string;
    suggestions: string[];
    codeExample: string;
  };
  resolved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface DebugResponse {
  success: boolean;
  data?: ErrorAnalysis;
  message: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination
export interface PaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
}

// Dashboard Stats
export interface import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CodeDebug AI - Intelligent Debugging Assistant',
  description: 'AI-powered debugging assistant that analyzes errors and suggests fixes with codebase context.',
  keywords: ['debugging', 'ai', 'error analysis', 'code assistant'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body className='bg-gray-900 text-white'>
        <div className='min-h-screen'>
          {children}
        </div>
      </body>
    </html>
  );
}app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black'>
      {/* Navigation */}
      <nav className='bg-gray-900 border-b border-gray-700 sticky top-0 z-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center'>
          <div className='text-2xl font-bold text-blue-400'>
            💻 CodeDebug AI
          </div>
          <div className='flex gap-4'>
            <Link href='/auth/login' className='px-6 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition'>
              Login
            </Link>
            <Link href='/auth/register' className='px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition'>
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'>
        <div className='text-center'>
          <h1 className='text-5xl md:text-6xl font-bold text-white mb-6'>
            AI-Powered Debugging Assistant
          </h1>
          <p className='text-xl text-gray-300 mb-8 max-w-2xl mx-auto'>
            Paste your error and let our AI analyze it instantly. Get intelligent suggestions, root cause analysis, and code examples in seconds.
          </p>
          <Link href='/dashboard' className='inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-lg transition'>
            Start Debugging Now →
          </Link>
        </div>

        {/* Features */}
        <div className='grid md:grid-cols-3 gap-8 mt-20'>
          <div className='bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition'>
            <div className='text-3xl mb-4'>🤖</div>
            <h3 className='text-xl font-bold text-white mb-2'>AI Analysis</h3>
            <p className='text-gray-300'>
              Powered by Claude AI to provide intelligent error analysis and insights.
            </p>
          </div>
          <div className='bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition'>
            <div className='text-3xl mb-4'>📊</div>
            <h3 className='text-xl font-bold text-white mb-2'>Dashboard</h3>
            <p className='text-gray-300'>
              Track your debugging history with detailed analytics and statistics.
            </p>
          </div>
          <div className='bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition'>
            <div className='text-3xl mb-4'>⚡</div>
            <h3 className='text-xl font-bold text-white mb-2'>Real-Time</h3>
            <p className='text-gray-300'>
              Get instant suggestions and fixes as you debug your code.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  background-color: #111827;
  color: #f3f4f6;
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #1f2937;
}

::-webkit-scrollbar-thumb {
  background: #4b5563;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #6b7280;
}

/* Animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

/* Form Inputs */
input[type='text'],
input[type='email'],
input[type='password'],
textarea {
  @apply w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition;
}

button {
  @apply transition-all duration-200;
}

/* Error Text */
.text-error {
  @apply text-red-400;
}

/* Success Text */
.text-success {
  @apply text-green-400;
}lib/db.ts
import { MongoClient } from 'mongodb';

let cachedClient: MongoClient | null = null;
let cachedDb: any = null;

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error('MONGODB_URI environment variable is not defined');
  }

  try {
    const client = new MongoClient(mongoUri);
    await client.connect();

    const dbName = process.env.MONGODB_DB_NAME || 'code-debug-ai';
    const db = client.db(dbName);

    cachedClient = client;
    cachedDb = db;

    return { client, db };
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export async function closeDatabase() {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
  }
}lib/jwt.ts
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface TokenPayload {
  userId: string;
  email: string;
}

export function generateToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d',
  });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;
    return decoded;
  } catch (error) {
    console.error('Token verification error:', error);
    return null;
  }
}

export function import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '@/lib/db';
import { generateToken } from '@/lib/jwt';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name } = body;

    // Validation
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const { db } = await connectToDatabase();
    const usersCollection = db.collection('users');

    // Check if user exists
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const result = await usersCollection.insertOne({
      email,
      name,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Generate token
    const token = generateToken({
      userId: result.insertedId.toString(),
      email,
    });

    return NextResponse.json(
      {
        token,
        user: {
          id: result.insertedId,
          email,
          name,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}app/api/debug/analyze/route.ts
import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { connectToDatabase } from '@/lib/db';
import { verifyToken } from '@/lib/jwt';

const client = new Anthropic();

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.replace('Bearer ', '');
    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const body = await request.json();
    const { error, stackTrace, codeContext, language = 'javascript', fileName } = body;

    if (!error) {
      return NextResponse.json(
        { error: 'Error message is required' },
        { status: 400 }
      );
    }

    // Call Claude API for analysis
    const prompt = `You are an expert debugging assistant. Analyze this error and provide:
1. A clear explanation of what went wrong
2. The root cause
3. 3-4 specific suggestions to fix it
4. A corrected code example

Error: ${error}
Language: ${language}
${stackTrace ? `Stack Trace: ${stackTrace}` : ''}
${codeContext ? `Code Context: ${codeContext}` : ''}
${fileName ? `File: ${fileName}` : ''}

Provide the response in JSON format with keys: explanation, rootCause, suggestions (array), codeExample`;

    const message = await client.messages.create({
      model: 'claude-3-sonnet-20240229',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: prompt,
      }],
    });

    // Parse Claude response
    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';
    let analysis;
    
    try {
      analysis = JSON.parse(responseText);
    } catch (e) {
      analysis = {
        explanation: responseText,
        rootCause: 'See explanation above',
        suggestions: [],
        codeExample: 'No example provided',
      };
    }

    // Save to database
    const { db } = await connectToDatabase();
    const errorsCollection = db.collection('error_analyses');

    const result = await errorsCollection.insertOne({
      userId: payload.userId,
      error,
      stackTrace: stackTrace || '',
      codeContext: codeContext || '',
      language,
      fileName: fileName || '',
      analysis,
      resolved: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json(
      {
        id: result.insertedId,
        error,
        analysis,
        message: 'Error analyzed successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Debug analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze error' },
      { status: 500 }
    );
  }
}store/authStore.ts
import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  isAuthenticated: typeof window !== 'undefined' ? !!localStorage.getItem('token') : false,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (typeof window !== 'undefined' && token) {
      localStorage.setItem('token', token);
    }
    set({ token });
  },
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  
  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    set({ user: null, token: null, isAuthenticated: false });
  },

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        set({ token: data.token, user: data.user, isAuthenticated: true });
        localStorage.setItem('token', data.token);
      } else {
        set({ error: data.error });
      }
    } catch (error) {
      set({ error: 'Login failed' });
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (email: string, password: string, name: string) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (res.ok) {
        set({ token: data.token, user: data.user, isAuthenticated: true });
        localStorage.setItem('token', data.token);
      } else {
        set({ error: data.error });
      }
    } catch (error) {
      set({ error: 'Registration failed' });
    } finally {
      set({ isLoading: false });
    }
  },
}));
app/dashboard/page.tsx
'use client';

import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';

export default function Dashboard() {
  const { token, user } = useAuthStore();
  const [error, setError] = useState('');
  const [codeError, setCodeError] = useState('');
  const [stackTrace, setStackTrace] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeError.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/debug/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          error: codeError,
          stackTrace,
          language,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setAnalysis(data.analysis);
        setError('');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to analyze error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-900 text-white'>
      {/* Header */}
      <div className='bg-gray-800 border-b border-gray-700 sticky top-0 z-40'>
        <div className='max-w-7xl mx-auto px-4 py-4 flex justify-between items-center'>
          <h1 className='text-2xl font-bold text-blue-400'>💻 Debug Dashboard</h1>
          <div className='text-sm text-gray-400'>Welcome, {user?.name}</div>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-4 py-8'>
        <div className='grid md:grid-cols-3 gap-8'>
          {/* Input Form */}
          <div className='md:col-span-2'>
            <div className='bg-gray-800 rounded-lg p-6 border border-gray-700'>
              <h2 className='text-xl font-bold mb-4'>Analyze Your Error</h2>
              <form onSubmit={handleAnalyze} className='space-y-4'>
                <div>
                  <label className='block text-sm font-medium mb-2'>Error Message</label>
                  <textarea
                    value={codeError}
                    onChange={(e) => setCodeError(e.target.value)}
                    placeholder='Paste your error message here...'
                    className='w-full h-24 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 outline-none'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-2'>Stack Trace (Optional)</label>
                  <textarea
                    value={stackTrace}
                    onChange={(e) => setStackTrace(e.target.value)}
                    placeholder='Paste stack trace here...'
                    className='w-full h-20 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 outline-none'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-2'>Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className='w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 outline-none'
                  >
                    <option value='javascript'>JavaScript</option>
                    <option value='typescript'>TypeScript</option>
                    <option value='python'>Python</option>
                    <option value='java'>Java</option>
                    <option value='cpp'>C++</option>
                  </select>
                </div>
                {error && <div className='text-red-400 text-sm'>{error}</div>}
                <button
                  type='submit'
                  disabled={loading}
                  className='w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition'
                >
                  {loading ? 'Analyzing...' : 'Analyze Error'}
                </button>
              </form>
            </div>
          </div>

          {/* Quick Stats */}
          <div>
            <div className='bg-gray-800 rounded-lg p-6 border border-gray-700'>
              <h3 className='font-bold mb-4'>Quick Stats</h3>
              <div className='space-y-4'>
                <div className='bg-gray-700 p-3 rounded'>
                  <div className='text-2xl font-bold text-blue-400'>0</div>
                  <div className='text-sm text-gray-400'>Total Errors</div>
                </div>
                <div className='bg-gray-700 p-3 rounded'>
                  <div className='text-2xl font-bold text-green-400'>0</div>
                  <div className='text-sm text-gray-400'>Resolved</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Result */}
        {analysis && (
          <div className='mt-8 bg-gray-800 rounded-lg p-6 border border-gray-700'>
            <h2 className='text-xl font-bold mb-4'>Analysis Result</h2>
            <div className='space-y-4'>
              <div>
                <h3 className='font-semibold text-blue-400 mb-2'>Explanation</h3>
                <p className='text-gray-300'>{analysis.explanation}</p>
              </div>
              <div>
                <h3 className='font-semibold text-blue-400 mb-2'>Root Cause</h3>
                <p className='text-gray-300'>{analysis.rootCause}</p>
              </div>
              <div>
                <h3 className='font-semibold text-blue-400 mb-2'>Suggestions</h3>
                <ul className='list-disc list-inside text-gray-300 space-y-1'>
                  {analysis.suggestions?.map((s: string, i: number) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className='font-semibold text-blue-400 mb-2'>Code Example</h3>
                <pre className='bg-gray-900 p-3 rounded text-sm text-gray-300 overflow-auto'>
                  {analysis.codeExample}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}decodeToken(token: string): any {
  try {
    return jwt.decode(token);
  } catch (error) {
    return null;
  }
}DashboardStats {
  totalErrors: number;
  resolvedErrors: number;
  unresolvedErrors: number;
  topLanguages: Array<{ language: string; count: number }>;
  recentErrors: ErrorAnalysis[];
}