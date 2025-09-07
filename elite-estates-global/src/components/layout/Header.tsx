'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Menu, 
  X, 
  Search, 
  User, 
  ChevronDown,
  LogOut,
  Settings,
  Heart,
  Bell
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Home', href: '/' },
  { 
    name: 'Properties', 
    href: '/properties',
    submenu: [
      { name: 'All Properties', href: '/properties' },
      { name: 'Hotels', href: '/properties?type=HOTEL' },
      { name: 'Villas', href: '/properties?type=VILLA' },
      { name: 'Commercial', href: '/properties?type=COMMERCIAL' },
    ]
  },
  { name: 'Investments', href: '/investments' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)
  const pathname = usePathname()
  const { data: session, status } = useSession()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/' })
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-neutral-200'
          : 'bg-transparent'
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl font-playfair font-bold text-primary-500">
                Elite Estates Global
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  {item.submenu ? (
                    <>
                      <button
                        className={cn(
                          'flex items-center space-x-1 text-sm font-medium transition-colors duration-200',
                          pathname.startsWith(item.href)
                            ? 'text-primary-500'
                            : isScrolled
                            ? 'text-neutral-700 hover:text-primary-500'
                            : 'text-white hover:text-primary-300'
                        )}
                        onMouseEnter={() => setOpenSubmenu(item.name)}
                        onMouseLeave={() => setOpenSubmenu(null)}
                      >
                        <span>{item.name}</span>
                        <ChevronDown className="h-4 w-4" />
                      </button>
                      
                      <AnimatePresence>
                        {openSubmenu === item.name && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-0 mt-2 w-48 rounded-md bg-white shadow-luxury border border-neutral-200 py-2"
                            onMouseEnter={() => setOpenSubmenu(item.name)}
                            onMouseLeave={() => setOpenSubmenu(null)}
                          >
                            {item.submenu.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className="block px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-500 transition-colors"
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        'text-sm font-medium transition-colors duration-200',
                        pathname === item.href
                          ? 'text-primary-500'
                          : isScrolled
                          ? 'text-neutral-700 hover:text-primary-500'
                          : 'text-white hover:text-primary-300'
                      )}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button
              className={cn(
                'p-2 rounded-full transition-colors',
                isScrolled
                  ? 'text-neutral-700 hover:text-primary-500 hover:bg-primary-50'
                  : 'text-white hover:text-primary-300 hover:bg-white/10'
              )}
            >
              <Search className="h-5 w-5" />
            </button>

            {/* User Actions */}
            {status === 'loading' ? (
              <div className="h-8 w-8 rounded-full bg-neutral-200 animate-pulse" />
            ) : session ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 rounded-full hover:bg-primary-50 transition-colors">
                  <div className="h-8 w-8 rounded-full bg-primary-500 text-white flex items-center justify-center text-sm font-medium">
                    {session.user.firstName?.[0] || session.user.email?.[0]?.toUpperCase()}
                  </div>
                </button>
                
                {/* User Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-48 rounded-md bg-white shadow-luxury border border-neutral-200 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    href="/vip/dashboard"
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-500"
                  >
                    <User className="h-4 w-4" />
                    <span>VIP Dashboard</span>
                  </Link>
                  <Link
                    href="/vip/saved"
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-500"
                  >
                    <Heart className="h-4 w-4" />
                    <span>Saved Properties</span>
                  </Link>
                  <Link
                    href="/vip/alerts"
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-500"
                  >
                    <Bell className="h-4 w-4" />
                    <span>Alerts</span>
                  </Link>
                  <Link
                    href="/vip/settings"
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-500"
                  >
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                  <hr className="my-2 border-neutral-200" />
                  <button
                    onClick={handleSignOut}
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/auth/signin">
                  <Button
                    variant={isScrolled ? 'ghost' : 'glass'}
                    size="sm"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant={isScrolled ? 'luxury' : 'default'}
                    size="sm"
                    className="hidden sm:inline-flex"
                  >
                    Request Consultation
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                'p-2 rounded-md md:hidden',
                isScrolled
                  ? 'text-neutral-700 hover:text-primary-500'
                  : 'text-white hover:text-primary-300'
              )}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white border-t border-neutral-200 shadow-lg"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.submenu ? (
                      <>
                        <button
                          onClick={() => setOpenSubmenu(openSubmenu === item.name ? null : item.name)}
                          className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-neutral-700 hover:text-primary-500 hover:bg-primary-50 rounded-md"
                        >
                          <span>{item.name}</span>
                          <ChevronDown 
                            className={cn(
                              'h-4 w-4 transition-transform',
                              openSubmenu === item.name && 'rotate-180'
                            )} 
                          />
                        </button>
                        <AnimatePresence>
                          {openSubmenu === item.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-4 space-y-1"
                            >
                              {item.submenu.map((subItem) => (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  className="block px-3 py-2 text-sm text-neutral-600 hover:text-primary-500 hover:bg-primary-50 rounded-md"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {subItem.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          'block px-3 py-2 text-base font-medium rounded-md',
                          pathname === item.href
                            ? 'text-primary-500 bg-primary-50'
                            : 'text-neutral-700 hover:text-primary-500 hover:bg-primary-50'
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                
                {!session && (
                  <div className="pt-4 border-t border-neutral-200 space-y-2">
                    <Link href="/auth/signin" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="luxury" size="sm" className="w-full">
                        Request Consultation
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}