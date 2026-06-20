import { Link, useNavigate } from 'react-router-dom'
import { getToken } from '../lib/auth'

export default function Home() {
  const navigate = useNavigate()
  const token = getToken()

  function signOut() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="text-center">
        {token ? (
          <>
            <h1
              className="text-white text-3xl font-semibold mb-2"
              style={{ letterSpacing: '-1.28px' }}
            >
              You're in.
            </h1>
            <p className="text-[#888888] text-sm mb-8" style={{ letterSpacing: '-0.28px' }}>
              Successfully authenticated.
            </p>
            <button
              onClick={signOut}
              className="text-[#888888] text-sm hover:text-white transition-colors"
              style={{ letterSpacing: '-0.28px' }}
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <h1
              className="text-white text-3xl font-semibold mb-8"
              style={{ letterSpacing: '-1.28px' }}
            >
              saas-one
            </h1>
            <div className="flex gap-3 justify-center">
              <Link
                to="/login"
                className="h-9 px-5 bg-white text-black text-sm font-medium rounded-full hover:bg-[#ebebeb] transition-colors flex items-center"
                style={{ letterSpacing: '-0.28px' }}
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="h-9 px-5 border border-[#2a2a2a] text-white text-sm font-medium rounded-full hover:border-[#555555] transition-colors flex items-center"
                style={{ letterSpacing: '-0.28px' }}
              >
                Sign up
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
