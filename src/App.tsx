import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { 
  Sparkles, 
  ArrowUpRight, 
  Plus, 
  Sun, 
  Moon, 
  Send,
  ChevronDown,
  Code2,
  Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import './App.css'

// Top Banner Component
function TopBanner() {
  return (
    <div className="animate-slide-down w-full bg-[#fafafa] dark:bg-[#0a0a0a] border-b border-[#e5e5e5] dark:border-[#27272a] py-2.5 px-4 transition-colors duration-300">
      <div className="flex items-center justify-center gap-2 text-[13px] text-[#6b6b6b] dark:text-[#a1a1aa]">
        <span>Are you a developer? Try out our new tool:</span>
        <a 
          href="#" 
          className="inline-flex items-center gap-1 bg-[#1a1a1a] dark:bg-white text-white dark:text-[#1a1a1a] px-3 py-1 rounded-md font-medium hover:bg-[#333] dark:hover:bg-[#e5e5e5] transition-colors duration-150"
        >
          React Grab
          <span className="text-[11px] opacity-70">(free + open source)</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  )
}

// Navbar Component
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      className={`sticky top-0 z-50 w-full bg-[#fafafa]/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md transition-all duration-300 ${
        scrolled ? 'border-b border-[#e5e5e5] dark:border-[#27272a] shadow-sm' : ''
      }`}
    >
      <div className="flex items-center justify-between h-16 px-6 lg:px-12">
        {/* Left: Logo + New Project */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex items-center justify-center w-8 h-8 bg-[#1a1a1a] dark:bg-white rounded-lg">
              <Sparkles className="w-4 h-4 text-white dark:text-[#1a1a1a]" />
            </div>
            <span className="text-lg font-semibold text-[#1a1a1a] dark:text-white group-hover:opacity-80 transition-opacity">
              vibecode
            </span>
          </Link>
          <Button 
            variant="ghost" 
            size="sm" 
            className="hidden sm:flex items-center gap-1.5 text-[#6b6b6b] dark:text-[#a1a1aa] hover:text-[#1a1a1a] dark:hover:text-white"
          >
            <Plus className="w-4 h-4" />
            New Project
          </Button>
        </div>

        {/* Center: Docs */}
        <div className="hidden md:flex items-center">
          <a 
            href="#" 
            className="text-sm text-[#6b6b6b] dark:text-[#a1a1aa] hover:text-[#1a1a1a] dark:hover:text-white transition-colors duration-150"
          >
            Docs
          </a>
        </div>

        {/* Right: Theme + Auth */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-[#6b6b6b] dark:text-[#a1a1aa] hover:text-[#1a1a1a] dark:hover:text-white hover:bg-[#f3f4f6] dark:hover:bg-[#27272a] transition-all duration-150"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link to="/signup">
            <Button 
              variant="ghost" 
              size="sm"
              className="text-[#6b6b6b] dark:text-[#a1a1aa] hover:text-[#1a1a1a] dark:hover:text-white"
            >
              Sign Up
            </Button>
          </Link>
          <Link to="/login">
            <Button 
              variant="outline" 
              size="sm"
              className="border-[#e5e5e5] dark:border-[#27272a] text-[#1a1a1a] dark:text-white hover:bg-[#f3f4f6] dark:hover:bg-[#27272a]"
            >
              Log In
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}

// Hero Section with Chat Interface
function Hero() {
  const [inputValue, setInputValue] = useState('')
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const placeholders = [
    'create a music streaming app with playlist sharing',
    'build a collaborative project management app with real-time updates',
    'design a portfolio website for photographers',
    'make an e-commerce store with product recommendations',
    'build a social media dashboard with analytics'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      if (!inputValue) {
        setPlaceholderIndex((prev) => (prev + 1) % placeholders.length)
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [inputValue, placeholders.length])

  const handleSend = () => {
    if (inputValue.trim()) {
      // Simulate sending
      setInputValue('')
      alert('Building your app... This would start the AI generation process!')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <section className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-6 py-12">
      <div className="w-full max-w-[720px] mx-auto">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 
            className="animate-slide-up text-[42px] sm:text-[48px] lg:text-[56px] font-bold text-[#1a1a1a] dark:text-white tracking-[-0.02em] leading-[1.1] mb-4 transition-colors duration-300"
            style={{ animationDelay: '100ms' }}
          >
            Make anything
          </h1>
          <p 
            className="animate-fade-in text-lg sm:text-xl text-[#6b6b6b] dark:text-[#a1a1aa] transition-colors duration-300"
            style={{ animationDelay: '200ms', opacity: 0, animationFillMode: 'forwards' }}
          >
            Build websites by chatting with AI
          </p>
        </div>

        {/* Chat Input Container */}
        <div 
          className="animate-slide-up"
          style={{ animationDelay: '300ms' }}
        >
          <div 
            className={`relative bg-white dark:bg-[#141414] rounded-2xl border transition-all duration-300 ${
              isFocused 
                ? 'border-[#1a1a1a] dark:border-white shadow-lg shadow-black/5 dark:shadow-white/5' 
                : 'border-[#e5e5e5] dark:border-[#27272a] shadow-sm'
            }`}
          >
            <textarea
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={handleKeyDown}
              placeholder={placeholders[placeholderIndex]}
              className="w-full min-h-[80px] max-h-[200px] p-4 pr-14 bg-transparent border-none resize-none outline-none text-[#1a1a1a] dark:text-white placeholder:text-[#9ca3af] dark:placeholder:text-[#52525b] text-base leading-relaxed"
              rows={2}
            />
            
            {/* Bottom Row */}
            <div className="flex items-center justify-between px-4 pb-4">
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f3f4f6] dark:bg-[#27272a] hover:bg-[#e5e7eb] dark:hover:bg-[#3f3f46] rounded-md text-sm text-[#6b6b6b] dark:text-[#a1a1aa] transition-colors duration-150">
                  <Plus className="w-4 h-4" />
                  <span className="font-medium">claude-4.5-opus</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
              
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className={`flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 ${
                  inputValue.trim()
                    ? 'bg-[#1a1a1a] dark:bg-white text-white dark:text-[#1a1a1a] hover:scale-105 hover:bg-[#333] dark:hover:bg-[#e5e5e5] active:scale-95'
                    : 'bg-[#e5e5e5] dark:bg-[#27272a] text-[#9ca3af] dark:text-[#52525b] cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Text */}
        <p 
          className="animate-fade-in text-center text-sm text-[#9ca3af] dark:text-[#52525b] mt-8 transition-colors duration-300"
          style={{ animationDelay: '400ms', opacity: 0, animationFillMode: 'forwards' }}
        >
          Build with VibeCode
        </p>
      </div>
    </section>
  )
}

// Features Section
function Features() {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI-Powered Generation',
      description: 'Describe what you want, and our AI builds complete applications with modern frameworks and best practices.'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Instant Deployment',
      description: 'Deploy your app to production with a single click. Get a live URL in seconds, not hours.'
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Full Code Export',
      description: 'Export clean, maintainable code anytime. Own your project completely with no vendor lock-in.'
    }
  ]

  return (
    <section className="py-20 px-6 lg:px-12 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-xl border border-[#e5e5e5] dark:border-[#27272a] hover:border-[#1a1a1a] dark:hover:border-white hover:shadow-lg transition-all duration-300 bg-white dark:bg-[#141414]"
              style={{ 
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#f3f4f6] dark:bg-[#27272a] rounded-lg text-[#1a1a1a] dark:text-white mb-4 group-hover:bg-[#1a1a1a] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#1a1a1a] transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-[#1a1a1a] dark:text-white mb-2 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-[#6b6b6b] dark:text-[#a1a1aa] text-sm leading-relaxed transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="w-full bg-[#fafafa] dark:bg-[#0a0a0a] border-t border-[#e5e5e5] dark:border-[#27272a] py-6 px-6 transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <a 
            href="#" 
            className="text-sm text-[#6b6b6b] dark:text-[#a1a1aa] hover:text-[#1a1a1a] dark:hover:text-white hover:underline transition-colors duration-150"
          >
            Terms of Service
          </a>
          <a 
            href="#" 
            className="text-sm text-[#6b6b6b] dark:text-[#a1a1aa] hover:text-[#1a1a1a] dark:hover:text-white hover:underline transition-colors duration-150"
          >
            Privacy Policy
          </a>
        </div>
        <p className="text-sm text-[#9ca3af] dark:text-[#52525b] transition-colors duration-300">
          © 2026 VibeCode. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

// Home Page Component
function HomePage() {
  return (
    <>
      <TopBanner />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
      </main>
      <Footer />
    </>
  )
}

// Main App Component
function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] flex flex-col transition-colors duration-300">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App