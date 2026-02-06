import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sparkles, Eye, EyeOff, Github, Check, Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useTheme } from '@/context/ThemeContext'

export default function Signup() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const passwordRequirements = [
    { label: 'At least 8 characters', met: formData.password.length >= 8 },
    { label: 'Contains a number', met: /\d/.test(formData.password) },
    { label: 'Contains a special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password) }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate signup
    setTimeout(() => {
      setIsLoading(false)
      navigate('/')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] flex flex-col transition-colors duration-300">
      {/* Simple Navbar */}
      <nav className="w-full bg-[#fafafa] dark:bg-[#0a0a0a] border-b border-[#e5e5e5] dark:border-[#27272a] transition-colors duration-300">
        <div className="flex items-center justify-between h-16 px-6 lg:px-12">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex items-center justify-center w-8 h-8 bg-[#1a1a1a] dark:bg-white rounded-lg">
              <Sparkles className="w-4 h-4 text-white dark:text-[#1a1a1a]" />
            </div>
            <span className="text-lg font-semibold text-[#1a1a1a] dark:text-white group-hover:opacity-80 transition-opacity">
              vibecode
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-[#6b6b6b] dark:text-[#a1a1aa] hover:text-[#1a1a1a] dark:hover:text-white hover:bg-[#f3f4f6] dark:hover:bg-[#27272a] transition-all duration-150"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <p className="text-sm text-[#6b6b6b] dark:text-[#a1a1aa] transition-colors duration-300">
              Already have an account?{' '}
              <Link to="/login" className="text-[#1a1a1a] dark:text-white font-medium hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </nav>

      {/* Signup Form */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px]">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#1a1a1a] dark:text-white mb-2 transition-colors duration-300">
              Create your account
            </h1>
            <p className="text-[#6b6b6b] dark:text-[#a1a1aa] transition-colors duration-300">
              Start building websites with AI today
            </p>
          </div>

          {/* Social Signup */}
          <div className="space-y-3 mb-6">
            <button className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-white dark:bg-[#141414] border border-[#e5e5e5] dark:border-[#27272a] rounded-lg text-[#1a1a1a] dark:text-white font-medium hover:bg-[#f9fafb] dark:hover:bg-[#1f1f1f] hover:border-[#d1d5db] dark:hover:border-[#3f3f46] transition-all duration-200">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-white dark:bg-[#141414] border border-[#e5e5e5] dark:border-[#27272a] rounded-lg text-[#1a1a1a] dark:text-white font-medium hover:bg-[#f9fafb] dark:hover:bg-[#1f1f1f] hover:border-[#d1d5db] dark:hover:border-[#3f3f46] transition-all duration-200">
              <Github className="w-5 h-5" />
              Continue with GitHub
            </button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <Separator className="bg-[#e5e5e5] dark:bg-[#27272a]" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#fafafa] dark:bg-[#0a0a0a] px-3 text-sm text-[#9ca3af] dark:text-[#52525b] transition-colors duration-300">
              or
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium text-[#1a1a1a] dark:text-white transition-colors duration-300">
                Full name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-11 bg-white dark:bg-[#141414] border-[#e5e5e5] dark:border-[#27272a] focus:border-[#1a1a1a] dark:focus:border-white focus:ring-[#1a1a1a] dark:focus:ring-white rounded-lg text-[#1a1a1a] dark:text-white placeholder:text-[#9ca3af] dark:placeholder:text-[#52525b] transition-colors duration-300"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-[#1a1a1a] dark:text-white transition-colors duration-300">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-11 bg-white dark:bg-[#141414] border-[#e5e5e5] dark:border-[#27272a] focus:border-[#1a1a1a] dark:focus:border-white focus:ring-[#1a1a1a] dark:focus:ring-white rounded-lg text-[#1a1a1a] dark:text-white placeholder:text-[#9ca3af] dark:placeholder:text-[#52525b] transition-colors duration-300"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-[#1a1a1a] dark:text-white transition-colors duration-300">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="h-11 bg-white dark:bg-[#141414] border-[#e5e5e5] dark:border-[#27272a] focus:border-[#1a1a1a] dark:focus:border-white focus:ring-[#1a1a1a] dark:focus:ring-white rounded-lg text-[#1a1a1a] dark:text-white placeholder:text-[#9ca3af] dark:placeholder:text-[#52525b] pr-10 transition-colors duration-300"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9ca3af] dark:text-[#52525b] hover:text-[#6b6b6b] dark:hover:text-[#a1a1aa] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password Requirements */}
              <div className="space-y-1.5 mt-2">
                {passwordRequirements.map((req, index) => (
                  <div 
                    key={index}
                    className={`flex items-center gap-2 text-xs transition-colors duration-200 ${
                      req.met ? 'text-green-600 dark:text-green-400' : 'text-[#9ca3af] dark:text-[#52525b]'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      req.met ? 'bg-green-100 dark:bg-green-900/30' : 'bg-[#f3f4f6] dark:bg-[#27272a]'
                    }`}>
                      <Check className={`w-2.5 h-2.5 ${req.met ? 'opacity-100' : 'opacity-0'}`} />
                    </div>
                    {req.label}
                  </div>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading || !passwordRequirements.every(r => r.met)}
              className="w-full h-11 bg-[#1a1a1a] dark:bg-white hover:bg-[#333] dark:hover:bg-[#e5e5e5] text-white dark:text-[#1a1a1a] font-medium rounded-lg transition-all duration-200 disabled:opacity-50"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Creating account...
                </span>
              ) : (
                'Create account'
              )}
            </Button>
          </form>

          {/* Terms */}
          <p className="text-center text-xs text-[#9ca3af] dark:text-[#52525b] mt-6 transition-colors duration-300">
            By creating an account, you agree to our{' '}
            <Link to="#" className="text-[#6b6b6b] dark:text-[#a1a1aa] hover:text-[#1a1a1a] dark:hover:text-white hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="#" className="text-[#6b6b6b] dark:text-[#a1a1aa] hover:text-[#1a1a1a] dark:hover:text-white hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}