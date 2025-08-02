import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles, Shield, ArrowRight, Star } from 'lucide-react'

interface OnboardingProps {
  onComplete: (theme: string) => void
}

const Onboarding = ({ onComplete }: OnboardingProps) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedTheme, setSelectedTheme] = useState('')
  const [showStory, setShowStory] = useState(true)

  const themes = [
    {
      id: 'burnout',
      title: 'Overcoming Burnout',
      description: 'Rediscover your energy and passion',
      icon: Sparkles,
      color: 'from-roseQuartz-400 to-roseQuartz-600',
      bgColor: 'bg-roseQuartz-50',
      story: 'A gentle journey from exhaustion to renewal'
    },
    {
      id: 'heartbreak',
      title: 'Healing After Heartbreak',
      description: 'Nurture your heart back to wholeness',
      icon: Heart,
      color: 'from-lavender-400 to-lavender-600',
      bgColor: 'bg-lavender-50',
      story: 'Finding strength in vulnerability and growth'
    },
    {
      id: 'confidence',
      title: 'Rebuilding Confidence',
      description: 'Embrace your authentic power',
      icon: Shield,
      color: 'from-moonstone-400 to-moonstone-600',
      bgColor: 'bg-moonstone-50',
      story: 'Stepping into your true potential with courage'
    }
  ]

  const storySteps = [
    {
      text: "In a world that often asks too much...",
      delay: 1000
    },
    {
      text: "There's a place where healing begins...",
      delay: 2000
    },
    {
      text: "A sanctuary for your soul...",
      delay: 3000
    },
    {
      text: "Welcome to Heal & Rise",
      delay: 4000
    }
  ]

  useEffect(() => {
    if (showStory) {
      const timer = setTimeout(() => {
        setShowStory(false)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [showStory])

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId)
    setTimeout(() => {
      onComplete(themeId)
    }, 1000)
  }

  if (showStory) {
    return (
      <div className="min-h-screen healing-gradient flex items-center justify-center">
        <AnimatePresence>
          {storySteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, delay: step.delay / 1000 }}
              className="absolute text-center space-y-4"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-24 h-24 mx-auto bg-gradient-to-br from-lavender-400 to-moonstone-400 rounded-full flex items-center justify-center aurora-shadow"
              >
                <Heart className="w-12 h-12 text-white" />
              </motion.div>
              <motion.h1
                className="text-3xl font-playfair font-semibold text-gray-800"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {step.text}
              </motion.h1>
            </motion.div>
          ))}
        </AnimatePresence>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex space-x-2"
          >
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i <= currentStep ? 'bg-lavender-400' : 'bg-gray-300'
                }`}
              />
            ))}
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen healing-gradient"
    >
      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6 mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-20 h-20 mx-auto bg-gradient-to-br from-lavender-400 to-moonstone-400 rounded-full flex items-center justify-center premium-shadow"
          >
            <Sparkles className="w-10 h-10 text-white" />
          </motion.div>
          
          <div className="space-y-4">
            <h1 className="text-4xl font-playfair font-bold text-gray-800">
              Choose Your Healing Journey
            </h1>
            <p className="text-lg text-gray-600 max-w-md mx-auto">
              Select the path that resonates with your heart. Your experience will be tailored to support your unique healing journey.
            </p>
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {themes.map((theme, index) => {
              const Icon = theme.icon
              return (
                <motion.div
                  key={theme.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleThemeSelect(theme.id)}
                  className={`${theme.bgColor} rounded-3xl p-8 cursor-pointer premium-glass hover:premium-shadow transition-all duration-300 group`}
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${theme.color} flex items-center justify-center mb-6 group-hover:aurora-shadow transition-all duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-playfair font-semibold text-gray-800">
                      {theme.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {theme.description}
                    </p>
                    <p className="text-sm text-gray-500 italic">
                      {theme.story}
                    </p>
                  </div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="mt-6 flex items-center justify-between"
                  >
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="w-4 h-4 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-lavender-500 transition-colors duration-300" />
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-500 handwriting-font text-lg">
            "Every healing journey begins with a single step..."
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Onboarding 