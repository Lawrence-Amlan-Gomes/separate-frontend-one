import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register, saveToken } from '../lib/auth'

function errorMessage(err) {
  if (err.status === 409) return 'An account with this email already exists.'
  if (err.status === 400) return 'Please check your email and password (min 8 characters).'
  return 'Something went wrong. Try again.'
}

export default function Register() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    setLoading(true)
    try {
      const data = await register(email, password)
      saveToken(data.token)
      navigate('/')
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <span className="text-white text-xl font-semibold tracking-tight">saas-one</span>
        </div>

        <div
          className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-8"
          style={{
            boxShadow:
              '0px 1px 1px rgba(0,0,0,0.03), 0px 8px 16px -4px rgba(0,0,0,0.06), 0px 24px 32px -8px rgba(0,0,0,0.09)',
          }}
        >
          <h1
            className="text-white text-2xl font-semibold mb-1"
            style={{ letterSpacing: '-0.96px' }}
          >
            Create an account.
          </h1>
          <p className="text-[#888888] text-sm mb-8" style={{ letterSpacing: '-0.28px' }}>
            Get started in seconds.
          </p>

          {error && (
            <div className="bg-[#1a0000] border border-[#ee0000]/20 text-[#ee0000] text-sm rounded-md px-3 py-2.5 mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="email"
                className="block text-[#ededed] text-sm font-medium mb-1.5"
                style={{ letterSpacing: '-0.28px' }}
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                spellCheck={false}
                required
                placeholder="you@example.com…"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 bg-[#1a1a1a] border border-[#2a2a2a] text-[#ededed] text-sm rounded-md px-3 placeholder-[#555555] focus:outline-none focus:border-white/50 transition-colors"
                style={{ letterSpacing: '-0.28px' }}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-[#ededed] text-sm font-medium mb-1.5"
                style={{ letterSpacing: '-0.28px' }}
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 bg-[#1a1a1a] border border-[#2a2a2a] text-[#ededed] text-sm rounded-md px-3 focus:outline-none focus:border-white/50 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="confirm"
                className="block text-[#ededed] text-sm font-medium mb-1.5"
                style={{ letterSpacing: '-0.28px' }}
              >
                Confirm password
              </label>
              <input
                id="confirm"
                type="password"
                name="confirm-password"
                autoComplete="new-password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full h-10 bg-[#1a1a1a] border border-[#2a2a2a] text-[#ededed] text-sm rounded-md px-3 focus:outline-none focus:border-white/50 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 bg-white text-black text-sm font-medium rounded-full hover:bg-[#ebebeb] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-1"
              style={{ letterSpacing: '-0.28px' }}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  Creating account…
                </>
              ) : (
                'Create account'
              )}
            </button>
          </form>

          <p
            className="text-center text-[#888888] text-sm mt-6"
            style={{ letterSpacing: '-0.28px' }}
          >
            Already have an account?{' '}
            <Link to="/login" className="text-white hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
