import { Link } from 'react-router-dom'
import { Heart, Sparkles, Shield } from 'lucide-react'

const Welcome = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 text-center">
      <div className="max-w-md w-full space-y-8">
        <div className="space-y-6">
          <div className="relative">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-lavender-400 to-softBlue-400 rounded-full flex items-center justify-center breathing-circle">
              <Heart className="w-12 h-12 text-white" fill="white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-peach-400 rounded-full flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl font-lora font-semibold text-gray-800">
              Heal & Rise
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Your safe space for daily healing and gentle growth
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center space-x-3 p-4 bg-white/60 rounded-2xl backdrop-blur-sm">
              <div className="w-10 h-10 bg-lavender-100 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-lavender-600" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-800">Daily Healing Voice Notes</h3>
                <p className="text-sm text-gray-600">Gentle guidance from wellness coaches</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-white/60 rounded-2xl backdrop-blur-sm">
              <div className="w-10 h-10 bg-softBlue-100 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-softBlue-600" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-800">Private Voice Journaling</h3>
                <p className="text-sm text-gray-600">Express yourself safely through voice</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-white/60 rounded-2xl backdrop-blur-sm">
              <div className="w-10 h-10 bg-peach-100 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-peach-600" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-800">Gentle AI Reflections</h3>
                <p className="text-sm text-gray-600">Insights that nurture your growth</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <Link
            to="/app"
            className="w-full bg-gradient-to-r from-lavender-500 to-softBlue-500 text-white font-medium py-4 px-8 rounded-2xl shadow-soft hover:shadow-gentle transition-all duration-300 transform hover:scale-105 block"
          >
            Start Healing
          </Link>
        </div>

        <p className="text-xs text-gray-500">
          Your privacy and emotional safety come first
        </p>
      </div>
    </div>
  )
}

export default Welcome 