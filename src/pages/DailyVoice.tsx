import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Play, Pause, Heart, TrendingUp, Sparkles, Moon, Sun } from 'lucide-react'

const DailyVoice = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedEmotion, setSelectedEmotion] = useState(3)
  const [streak, setStreak] = useState(7)
  const [showRipples, setShowRipples] = useState(false)
  const { scrollY } = useScroll()
  
  const emotions = ['😢', '😔', '😐', '🙂', '😊', '😄', '🥰']
  const emotionColors = [
    'from-red-400 to-red-600',
    'from-orange-400 to-orange-600', 
    'from-yellow-400 to-yellow-600',
    'from-blue-400 to-blue-600',
    'from-green-400 to-green-600',
    'from-emerald-400 to-emerald-600',
    'from-purple-400 to-purple-600'
  ]

  const y = useTransform(scrollY, [0, 300], [0, -100])
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    if (!isPlaying) {
      setShowRipples(true)
      setTimeout(() => setShowRipples(false), 2000)
    }
  }

  const getAuraColor = () => {
    return emotionColors[selectedEmotion] || 'from-lavender-400 to-moonstone-400'
  }

  return (
    <div className="min-h-screen healing-gradient overflow-hidden">
      <motion.div
        style={{ y, opacity }}
        className="relative z-10"
      >
        <div className="text-center space-y-4 pt-8 px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-playfair font-bold text-gray-800"
          >
            Today's Healing
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600"
          >
            Take a moment to breathe and heal
          </motion.p>
        </div>
      </motion.div>

      <div className="relative min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className={`bg-gradient-to-br ${getAuraColor()} rounded-full p-8 premium-shadow emotion-aura`}>
            <div className="relative">
              <motion.button
                onClick={handlePlayPause}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-40 h-40 bg-white/90 rounded-full flex items-center justify-center shadow-gentle hover:shadow-premium transition-all duration-300 ripple-effect"
              >
                {isPlaying ? (
                  <Pause className="w-12 h-12 text-lavender-600" />
                ) : (
                  <Play className="w-12 h-12 text-lavender-600 ml-2" />
                )}
              </motion.button>

              {showRipples && (
                <>
                  <motion.div
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 4, opacity: 0 }}
                    transition={{ duration: 2 }}
                    className="absolute inset-0 rounded-full border-2 border-white/30"
                  />
                  <motion.div
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{ duration: 2, delay: 0.3 }}
                    className="absolute inset-0 rounded-full border-2 border-white/20"
                  />
                  <motion.div
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{ duration: 2, delay: 0.6 }}
                    className="absolute inset-0 rounded-full border-2 border-white/10"
                  />
                </>
              )}

              <motion.div
                animate={{ 
                  rotate: isPlaying ? 360 : 0,
                  scale: isPlaying ? 1.1 : 1
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 0.3 }
                }}
                className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-peach-400 to-roseQuartz-400 rounded-full flex items-center justify-center shadow-soft"
              >
                <TrendingUp className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center space-y-4"
        >
          <div className="space-y-2">
            <h3 className="text-xl font-playfair font-semibold text-gray-800">
              "Embracing Your Inner Strength"
            </h3>
            <p className="text-gray-600">
              A gentle reminder that you are capable and worthy
            </p>
          </div>

          <div className="flex items-center justify-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 bg-white/60 rounded-full flex items-center justify-center shadow-soft"
            >
              <Heart className="w-6 h-6 text-lavender-600" />
            </motion.div>
            <div className="text-left">
              <p className="text-sm font-medium text-gray-800">Healing Streak</p>
              <p className="text-xl font-semibold text-lavender-600">{streak} days</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="px-6 pb-20"
      >
        <div className="space-y-6">
          <motion.h3 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-xl font-playfair font-semibold text-gray-800 text-center"
          >
            How are you feeling today?
          </motion.h3>
          
          <div className="bg-white/60 rounded-3xl p-6 backdrop-blur-lg premium-glass">
            <div className="flex justify-between items-center space-x-2">
              {emotions.map((emotion, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedEmotion(index)}
                  className={`flex-1 text-3xl p-4 rounded-2xl transition-all duration-300 ${
                    selectedEmotion === index
                      ? 'bg-lavender-100 scale-110 shadow-soft'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  {emotion}
                </motion.button>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="mt-6 text-center"
            >
              <p className="text-sm text-gray-600">
                {selectedEmotion <= 2 ? 'I understand this is a difficult time' :
                 selectedEmotion <= 4 ? 'You\'re doing great, keep going' :
                 'You\'re radiating positive energy today'}
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="bg-white/60 rounded-3xl p-6 backdrop-blur-lg premium-glass mt-6 space-y-4"
        >
          <h3 className="text-xl font-playfair font-semibold text-gray-800">
            Today's Affirmation
          </h3>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
            className="text-gray-700 leading-relaxed handwriting-font text-lg"
          >
            "I am worthy of love, healing, and peace. Every breath I take brings me closer to my authentic self."
          </motion.p>
        </motion.div>
      </motion.div>

      <div className="fixed top-4 right-4">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 text-lavender-400"
        >
          <Moon className="w-full h-full" />
        </motion.div>
      </div>

      <div className="fixed top-4 left-4">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-8 h-8 text-peach-400"
        >
          <Sparkles className="w-full h-full" />
        </motion.div>
      </div>
    </div>
  )
}

export default DailyVoice 