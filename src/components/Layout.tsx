import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, BarChart3, User } from 'lucide-react'

interface LayoutProps {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation()

  const navItems = [
    { path: '/app', icon: Home, label: 'Home' },
    { path: '/app/journal', icon: BookOpen, label: 'Journal' },
    { path: '/app/mood', icon: BarChart3, label: 'Mood' },
    { path: '/app/insights', icon: User, label: 'Insights' }
  ]

  return (
    <div className="min-h-screen pb-20">
      <main className="px-4 py-6">
        {children}
      </main>
      
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-lavender-200">
        <div className="flex justify-around items-center py-3 px-4">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center space-y-1 p-2 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'text-lavender-600 bg-lavender-50' 
                    : 'text-gray-500 hover:text-lavender-500'
                }`}
              >
                <Icon size={24} />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export default Layout 