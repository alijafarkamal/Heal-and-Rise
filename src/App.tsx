import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, BookOpen, BarChart3, User, Home, Sparkles, Calendar, TrendingUp, Lightbulb, Shield } from 'lucide-react'
import HealingFlow from './components/HealingFlow'
import VoiceJournal from './components/VoiceJournal'
import { UserData, loadUserData, saveUserData, updateMoodData } from './services/dataService'
import { generatePersonalizedInsight } from './services/aiService'

function App() {
  const [userData, setUserData] = useState<UserData>(loadUserData())
  const [currentStep, setCurrentStep] = useState(0)
  const [showStory, setShowStory] = useState(!userData.onboardingCompleted)
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedEmotion, setSelectedEmotion] = useState(3)
  const [personalizedInsight, setPersonalizedInsight] = useState('')
  const [isLoadingInsight, setIsLoadingInsight] = useState(false)

  const storySteps = [
    { text: "In a world that often asks too much...", delay: 1000 },
    { text: "There's a place where healing begins...", delay: 2000 },
    { text: "A sanctuary for your soul...", delay: 3000 },
    { text: "Welcome to Heal & Rise", delay: 4000 }
  ]

  const healingThemes = [
    { 
      id: 'burnout',
      title: "Overcoming Burnout", 
      emoji: "🔥", 
      color: "from-roseQuartz-400 to-roseQuartz-600",
      description: "Rediscover your energy and passion",
      features: ["Daily Energy Boost", "Stress Relief", "Work-Life Balance"]
    },
    { 
      id: 'heartbreak',
      title: "Healing After Heartbreak", 
      emoji: "💝", 
      color: "from-lavender-400 to-lavender-600",
      description: "Nurture your heart back to wholeness",
      features: ["Emotional Processing", "Self-Love Practices", "Inner Strength"]
    },
    { 
      id: 'confidence',
      title: "Rebuilding Confidence", 
      emoji: "🦋", 
      color: "from-moonstone-400 to-moonstone-600",
      description: "Embrace your authentic power",
      features: ["Self-Affirmations", "Courage Building", "Personal Growth"]
    }
  ]

  const emotions = ['😢', '😔', '😐', '🙂', '😊', '😄', '🥰']
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  useEffect(() => {
    if (showStory) {
      const timer = setTimeout(() => {
        setShowStory(false)
        if (!userData.onboardingCompleted) {
          const updatedData = { ...userData, onboardingCompleted: true }
          setUserData(updatedData)
          saveUserData(updatedData)
        }
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [showStory, userData])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % storySteps.length)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleUserDataUpdate = (newData: UserData) => {
    setUserData(newData)
    saveUserData(newData)
  }

  const handleThemeSelect = (themeId: string) => {
    const updatedData = { ...userData, selectedTheme: themeId }
    setUserData(updatedData)
    saveUserData(updatedData)
    setCurrentPage('home')
  }

  const handleEmotionSelect = (emotionIndex: number) => {
    setSelectedEmotion(emotionIndex)
    
    // Update today's mood (assuming Monday = 0, Sunday = 6)
    const today = new Date().getDay()
    const mondayBasedDay = today === 0 ? 6 : today - 1 // Convert Sunday=0 to Saturday=6
    
    const updatedData = updateMoodData(userData, mondayBasedDay, emotionIndex)
    setUserData(updatedData)
    saveUserData(updatedData)
  }

  const generateAIInsight = async () => {
    setIsLoadingInsight(true)
    try {
      const insight = await generatePersonalizedInsight(
        userData.journalEntries,
        userData.moodData,
        userData.selectedTheme
      )
      setPersonalizedInsight(insight)
    } catch (error) {
      console.error('Error generating insight:', error)
      setPersonalizedInsight("Your healing journey is unique and valuable. Every step you take, every moment of self-reflection, contributes to your growth and well-being.")
    } finally {
      setIsLoadingInsight(false)
    }
  }
  const renderHomePage = () => (
    <div className="space-y-8">
      <HealingFlow
        userData={userData}
        onUserDataUpdate={handleUserDataUpdate}
        selectedEmotion={selectedEmotion}
        emotions={emotions}
      />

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
                onClick={() => handleEmotionSelect(index)}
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
              {selectedEmotion <= 2 ? 'I understand this is a difficult time. You\'re not alone.' :
               selectedEmotion <= 4 ? 'You\'re doing great. Every step counts.' :
               'You\'re radiating positive energy today. Keep shining!'}
            </p>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="bg-white/60 rounded-3xl p-6 backdrop-blur-lg premium-glass space-y-4"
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
    </div>
  )

  const renderJournalPage = () => (
    <VoiceJournal
      userData={userData}
      onUserDataUpdate={handleUserDataUpdate}
    />
  )

  const renderMoodPage = () => (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-playfair font-bold text-gray-800"
        >
          Mood Tracker
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600"
        >
          Track your emotional journey
        </motion.p>
      </div>

      <div className="bg-white/60 rounded-3xl p-6 backdrop-blur-lg premium-glass space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-800">Weekly Overview</h3>
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-lavender-600" />
            <span className="text-sm text-gray-700">This Week</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => (
            <div key={day} className="text-center space-y-2">
              <p className="text-xs text-gray-500">{day}</p>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-lavender-100">
                {emotions[userData.moodData[0][index]]}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center space-x-4 pt-4 border-t border-gray-200">
          <div className="text-center">
            <p className="text-sm text-gray-600">Average Mood</p>
            <div className="text-3xl">{emotions[Math.round(userData.moodData[0].reduce((a, b) => a + b, 0) / userData.moodData[0].length)]}</div>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Trend</p>
            <TrendingUp className="w-6 h-6 text-green-500 mx-auto" />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-lavender-100 to-moonstone-100 rounded-3xl p-6 space-y-4">
        <div className="flex items-center space-x-3">
          <Heart className="w-6 h-6 text-lavender-600" />
          <h3 className="text-lg font-medium text-gray-800">This Week's Insights</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <p className="text-sm text-gray-700">
              You've logged {userData.journalEntries.length} voice journal entries
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <p className="text-sm text-gray-700">
              Your healing streak is {userData.healingStreak} days strong
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-peach-400 rounded-full"></div>
            <p className="text-sm text-gray-700">
              You're showing consistent emotional awareness
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderInsightsPage = () => (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-playfair font-bold text-gray-800"
        >
          AI Insights
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600"
        >
          Gentle reflections on your healing journey
        </motion.p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: "Emotional Resilience", icon: Heart, color: "from-lavender-400 to-lavender-600" },
            { title: "Self-Compassion", icon: Sparkles, color: "from-moonstone-400 to-moonstone-600" },
            { title: "Growth Mindset", icon: Lightbulb, color: "from-peach-400 to-peach-600" },
            { title: "Boundary Setting", icon: Shield, color: "from-green-400 to-green-600" }
          ].map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/60 rounded-2xl p-4 backdrop-blur-lg hover:shadow-soft transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${insight.color} flex items-center justify-center mb-3`}>
                <insight.icon className="w-5 h-5 text-white" />
              </div>
              <h4 className="font-medium text-gray-800 text-sm">{insight.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bg-lavender-50 rounded-3xl p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-lavender-400 to-lavender-600 flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-800">Personalized Insight</h3>
              <p className="text-sm text-gray-600">Generated by Noor</p>
            </div>
          </div>
          
          {!personalizedInsight && (
            <button
              onClick={generateAIInsight}
              disabled={isLoadingInsight}
              className="bg-gradient-to-r from-lavender-500 to-moonstone-500 text-white font-medium py-2 px-4 rounded-xl shadow-soft hover:shadow-gentle transition-all duration-300 disabled:opacity-50"
            >
              {isLoadingInsight ? 'Generating...' : 'Get Insight'}
            </button>
          )}
        </div>

        <div className="space-y-4">
          {isLoadingInsight ? (
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ) : personalizedInsight ? (
            <p className="text-gray-700 leading-relaxed font-lora italic">
              "{personalizedInsight}"
            </p>
          ) : (
            <p className="text-gray-500 italic">
              Generate a personalized insight based on your healing journey and recent entries.
            </p>
          )}
          
          {personalizedInsight && (
            <div className="bg-white/60 rounded-2xl p-4">
              <h4 className="font-medium text-gray-800 mb-2">Gentle Suggestion</h4>
              <p className="text-sm text-gray-700">
                Take a moment today to celebrate a small victory, no matter how minor it may seem.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  const renderNavigation = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-lavender-200">
      <div className="flex justify-around items-center py-3 px-4">
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'journal', label: 'Journal', icon: BookOpen },
          { id: 'mood', label: 'Mood', icon: BarChart3 },
          { id: 'insights', label: 'Insights', icon: User }
        ].map((item) => {
          const Icon = item.icon
          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentPage(item.id)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-xl transition-all duration-200 ${
                currentPage === item.id 
                  ? 'text-lavender-600 bg-lavender-50' 
                  : 'text-gray-500 hover:text-lavender-500'
              }`}
            >
              <Icon size={24} />
              <span className="text-xs font-medium">{item.label}</span>
            </motion.button>
          )
        })}
      </div>
    </nav>
  )

  if (showStory) {
    return (
      <div className="min-h-screen healing-gradient flex items-center justify-center">
        <AnimatePresence>
          {storySteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: currentStep === index ? 1 : 0, 
                y: currentStep === index ? 0 : 20 
              }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="absolute text-center space-y-4"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-24 h-24 mx-auto bg-gradient-to-br from-lavender-400 to-moonstone-400 rounded-full flex items-center justify-center aurora-shadow"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="text-white text-4xl"
                >
                  🌸
                </motion.div>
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
              <motion.div
                key={i}
                animate={{ 
                  scale: currentStep >= i ? 1.2 : 1,
                  opacity: currentStep >= i ? 1 : 0.3
                }}
                transition={{ duration: 0.3 }}
                className={`w-2 h-2 rounded-full ${
                  currentStep >= i ? 'bg-lavender-400' : 'bg-gray-300'
                }`}
              />
            ))}
          </motion.div>
        </div>
      </div>
    )
  }

  if (!userData.selectedTheme) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen healing-gradient"
      >
        <div className="flex items-center justify-center min-h-screen">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-20 h-20 mx-auto bg-gradient-to-br from-lavender-400 to-moonstone-400 rounded-full flex items-center justify-center premium-shadow"
            >
              <span className="text-white text-3xl">✨</span>
            </motion.div>
            
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl font-playfair font-bold text-gray-800"
              >
                Choose Your Healing Journey
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-gray-600 max-w-md mx-auto"
              >
                Select the path that resonates with your heart
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
            >
              {healingThemes.map((theme, index) => (
                <motion.div
                  key={theme.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.2 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleThemeSelect(theme.id)}
                  className="bg-white/60 rounded-3xl p-8 cursor-pointer premium-glass hover:premium-shadow transition-all duration-300 group"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${theme.color} flex items-center justify-center mb-6 group-hover:aurora-shadow transition-all duration-300`}
                  >
                    <span className="text-3xl">{theme.emoji}</span>
                  </motion.div>
                  
                  <h3 className="text-xl font-playfair font-semibold text-gray-800">
                    {theme.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">
                    {theme.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="text-center mt-12"
            >
              <p className="text-sm text-gray-500 handwriting-font text-lg">
                "Every healing journey begins with a single step..."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen healing-gradient"
    >
      <div className="pb-20">
        <div className="px-6 py-8">
          {currentPage === 'home' && renderHomePage()}
          {currentPage === 'journal' && renderJournalPage()}
          {currentPage === 'mood' && renderMoodPage()}
          {currentPage === 'insights' && renderInsightsPage()}
        </div>
        {renderNavigation()}
      </div>
    </motion.div>
  )
}

export default App 