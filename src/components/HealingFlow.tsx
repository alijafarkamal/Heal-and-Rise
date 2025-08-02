import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, TrendingUp, Sparkles, RefreshCw, MessageCircle } from 'lucide-react'
import AudioPlayer from './AudioPlayer'
import { fetchHealingMessage } from '../services/aiService'
import { generateVoice } from '../services/voiceService'
import { UserData, updateHealingStreak, saveUserData } from '../services/dataService'

interface HealingFlowProps {
  userData: UserData
  onUserDataUpdate: (data: UserData) => void
  selectedEmotion: number
  emotions: string[]
}

const HealingFlow: React.FC<HealingFlowProps> = ({
  userData,
  onUserDataUpdate,
  selectedEmotion,
  emotions
}) => {
  const [healingMessage, setHealingMessage] = useState<string>('')
  const [audioSrc, setAudioSrc] = useState<string | null>(null)
  const [isLoadingMessage, setIsLoadingMessage] = useState(false)
  const [isLoadingVoice, setIsLoadingVoice] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasGeneratedToday, setHasGeneratedToday] = useState(false)

  const emotionNames = ['Overwhelmed', 'Sad', 'Neutral', 'Content', 'Happy', 'Joyful', 'Radiant']
  const currentEmotion = emotionNames[selectedEmotion] || 'Reflective'

  useEffect(() => {
    // Check if user has already generated content today
    const today = new Date().toDateString()
    const lastActive = new Date(userData.lastActive).toDateString()
    
    if (lastActive !== today) {
      // New day, update streak and allow new generation
      const updatedData = updateHealingStreak(userData)
      onUserDataUpdate(updatedData)
      saveUserData(updatedData)
    } else {
      setHasGeneratedToday(true)
    }
  }, [userData, onUserDataUpdate])

  const generateHealingContent = async (regenerate: boolean = false) => {
    if (hasGeneratedToday && !regenerate) return

    setError(null)
    setIsLoadingMessage(true)
    setAudioSrc(null)

    try {
      // Generate AI message
      const message = await fetchHealingMessage(
        userData.selectedTheme,
        `Today I'm feeling ${currentEmotion.toLowerCase()}`,
        currentEmotion
      )
      
      setHealingMessage(message)
      setIsLoadingMessage(false)
      setIsLoadingVoice(true)

      // Generate voice
      const voiceUrl = await generateVoice(message, {
        rate: userData.preferences.voiceRate,
        pitch: userData.preferences.voicePitch
      })
      
      setAudioSrc(voiceUrl)
      setHasGeneratedToday(true)

    } catch (err) {
      console.error('Error generating healing content:', err)
      setError('Unable to generate your healing message right now. Please try again.')
      setHealingMessage("You are stronger than you know, and every step you take towards healing is a victory worth celebrating. Be gentle with yourself today.")
    } finally {
      setIsLoadingMessage(false)
      setIsLoadingVoice(false)
    }
  }

  const handlePlayStateChange = (playing: boolean) => {
    setIsPlaying(playing)
  }

  const getThemeEmoji = (theme: string) => {
    const themeEmojis: { [key: string]: string } = {
      'burnout': '🔥',
      'heartbreak': '💝',
      'confidence': '🦋'
    }
    return themeEmojis[theme] || '✨'
  }

  const getEncouragementForEmotion = (emotion: string) => {
    const encouragements: { [key: string]: string } = {
      'Overwhelmed': 'Take a deep breath. You\'re handling more than you realize.',
      'Sad': 'Your feelings are valid. This moment will pass.',
      'Neutral': 'Sometimes steady is exactly what we need.',
      'Content': 'You\'re finding your balance beautifully.',
      'Happy': 'Your joy is a gift to yourself and others.',
      'Joyful': 'Let this happiness fill your heart completely.',
      'Radiant': 'You\'re glowing with inner strength and peace.'
    }
    return encouragements[emotion] || 'You\'re exactly where you need to be.'
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-16 h-16 mx-auto bg-gradient-to-br from-lavender-400 to-moonstone-400 rounded-full flex items-center justify-center"
        >
          <span className="text-2xl">{getThemeEmoji(userData.selectedTheme)}</span>
        </motion.div>
        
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
          {getEncouragementForEmotion(currentEmotion)}
        </motion.p>
      </div>

      {/* Audio Player Section */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-lavender-50 to-moonstone-50 rounded-3xl p-8 text-center space-y-6"
      >
        <AudioPlayer
          audioSrc={audioSrc}
          isLoading={isLoadingVoice}
          onPlayStateChange={handlePlayStateChange}
          showControls={true}
          className="mx-auto"
        />

        {/* Message Display */}
        <AnimatePresence mode="wait">
          {isLoadingMessage ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="animate-pulse flex space-x-4">
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                </div>
              </div>
              <p className="text-sm text-gray-500">Noor is preparing your healing message...</p>
            </motion.div>
          ) : healingMessage ? (
            <motion.div
              key="message"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="bg-white/60 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-lavender-400 to-moonstone-400 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">Noor</h3>
                    <p className="text-sm text-gray-600">Your Healing Guide</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed font-lora italic">
                  "{healingMessage}"
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Generate Button */}
        {!healingMessage && !isLoadingMessage && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => generateHealingContent()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-lavender-500 to-moonstone-500 text-white font-medium py-3 px-8 rounded-2xl shadow-soft hover:shadow-gentle transition-all duration-300"
          >
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5" />
              <span>Generate Today's Healing</span>
            </div>
          </motion.button>
        )}

        {/* Regenerate Button */}
        {healingMessage && !isLoadingMessage && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => generateHealingContent(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-lavender-600 hover:text-lavender-700 font-medium flex items-center space-x-2 mx-auto transition-colors duration-200"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Generate New Message</span>
          </motion.button>
        )}
      </motion.div>

      {/* Healing Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex items-center justify-center space-x-6"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-white/60 rounded-full flex items-center justify-center shadow-soft backdrop-blur-sm">
            <Heart className="w-6 h-6 text-lavender-600" />
          </div>
          <p className="text-sm font-medium text-gray-800 mt-2">Healing Streak</p>
          <p className="text-xl font-semibold text-lavender-600">{userData.healingStreak} days</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-white/60 rounded-full flex items-center justify-center shadow-soft backdrop-blur-sm">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-sm font-medium text-gray-800 mt-2">Progress</p>
          <p className="text-xl font-semibold text-green-600">Growing</p>
        </div>
      </motion.div>

      {/* Error Display */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center"
          >
            <p className="text-red-700 text-sm">{error}</p>
            <button
              onClick={() => generateHealingContent(true)}
              className="mt-2 text-red-600 hover:text-red-700 font-medium text-sm underline"
            >
              Try Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default HealingFlow
