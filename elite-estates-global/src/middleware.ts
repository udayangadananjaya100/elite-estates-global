import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(req) {
    // Additional middleware logic can be added here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl
        
        // VIP routes require authentication
        if (pathname.startsWith('/vip')) {
          return !!token
        }
        
        // Admin routes require admin privileges
        if (pathname.startsWith('/admin')) {
          return !!token && token.isAdmin === true
        }
        
        return true
      },
    },
  }
)

export const config = {
  matcher: ['/vip/:path*', '/admin/:path*']
}