import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, Save, Trash2, Lock, Unlock, Pin, Heart, Sparkles, Activity } from 'lucide-react'

const VoiceJournal = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  const [isPinned, setIsPinned] = useState(false)
  const [detectedEmotion, setDetectedEmotion] = useState('')
  const [detectedTone, setDetectedTone] = useState('')
  const [savedEntries, setSavedEntries] = useState([
    { 
      id: 1, 
      date: '2024-01-15', 
      duration: '2:34', 
      title: 'Morning Reflection',
      emotion: 'Calm',
      tone: 'Peaceful',
      isLocked: true,
      isPinned: false,
      emoji: '😌'
    },
    { 
      id: 2, 
      date: '2024-01-14', 
      duration: '1:45', 
      title: 'Gratitude Practice',
      emotion: 'Grateful',
      tone: 'Warm',
      isLocked: false,
      isPinned: true,
      emoji: '🙏'
    }
  ])

  const emotions = ['Anxious', 'Calm', 'Excited', 'Reflective', 'Grateful', 'Hopeful']
  const tones = ['Warm', 'Peaceful', 'Energetic', 'Thoughtful', 'Gentle', 'Confident']

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1)
        if (recordingTime > 5) {
          setDetectedEmotion('Calm')
          setDetectedTone('Peaceful')
        }
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRecording, recordingTime])

  const handleStartRecording = () => {
    setIsRecording(true)
    setRecordingTime(0)
    setDetectedEmotion('')
    setDetectedTone('')
  }

  const handleStopRecording = () => {
    setIsRecording(false)
  }

  const handleSave = () => {
    const newEntry = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      duration: `${Math.floor(recordingTime / 60)}:${(recordingTime % 60).toString().padStart(2, '0')}`,
      title: 'Voice Journal Entry',
      emotion: detectedEmotion || 'Reflective',
      tone: detectedTone || 'Thoughtful',
      isLocked: isLocked,
      isPinned: isPinned,
      emoji: getEmojiForEmotion(detectedEmotion || 'Reflective')
    }
    setSavedEntries([newEntry, ...savedEntries])
    setIsRecording(false)
    setRecordingTime(0)
    setIsLocked(false)
    setIsPinned(false)
  }

  const getEmojiForEmotion = (emotion: string) => {
    const emojiMap: { [key: string]: string } = {
      'Anxious': '😰',
      'Calm': '😌',
      'Excited': '😊',
      'Reflective': '🤔',
      'Grateful': '🙏',
      'Hopeful': '✨'
    }
    return emojiMap[emotion] || '📝'
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen healing-gradient">
      <div className="text-center space-y-4 pt-8 px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-playfair font-bold text-gray-800"
        >
          Voice Journal Studio
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600"
        >
          Express yourself safely through voice
        </motion.p>
      </div>

      <div className="px-6 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-moonstone-100 to-lavender-100 rounded-3xl p-8 text-center space-y-8 premium-glass"
        >
          <div className="space-y-6">
            <div className="relative inline-block">
              <motion.button
                onClick={isRecording ? handleStopRecording : handleStartRecording}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-36 h-36 rounded-full flex items-center justify-center shadow-gentle transition-all duration-300 ripple-effect ${
                  isRecording 
                    ? 'bg-gradient-to-br from-red-400 to-red-600 hover:from-red-500 hover:to-red-700' 
                    : 'bg-gradient-to-br from-moonstone-400 to-lavender-400 hover:from-moonstone-500 hover:to-lavender-500'
                }`}
              >
                {isRecording ? (
                  <MicOff className="w-12 h-12 text-white" />
                ) : (
                  <Mic className="w-12 h-12 text-white" />
                )}
              </motion.button>
              
              {isRecording && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full"
                />
              )}
            </div>

            <div className="space-y-4">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl font-playfair font-semibold text-gray-800"
              >
                {isRecording ? 'Recording...' : 'Tap to start recording'}
              </motion.p>
              {isRecording && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-3xl font-mono text-gray-700"
                >
                  {formatTime(recordingTime)}
                </motion.p>
              )}
            </div>
          </div>

          {isRecording && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      height: [20, 40 + Math.random() * 30, 20],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ 
                      duration: 1 + Math.random(),
                      repeat: Infinity,
                      delay: i * 0.1
                    }}
                    className="w-2 bg-gradient-to-t from-lavender-400 to-moonstone-400 rounded-full waveform-bar"
                  />
                ))}
              </div>
              
              <div className="flex justify-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  className="flex items-center space-x-2 bg-white/80 px-6 py-3 rounded-2xl shadow-soft hover:shadow-gentle transition-all duration-200"
                >
                  <Save className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-gray-700">Save</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStopRecording}
                  className="flex items-center space-x-2 bg-white/80 px-6 py-3 rounded-2xl shadow-soft hover:shadow-gentle transition-all duration-200"
                >
                  <Trash2 className="w-5 h-5 text-red-600" />
                  <span className="font-medium text-gray-700">Cancel</span>
                </motion.button>
              </div>
            </motion.div>
          )}

          {isRecording && (detectedEmotion || detectedTone) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/60 rounded-2xl p-4 backdrop-blur-sm"
            >
              <div className="flex items-center justify-center space-x-4">
                                 <Activity className="w-5 h-5 text-lavender-600" />
                {detectedEmotion && (
                  <span className="text-sm text-gray-700">
                    Emotion detected: <span className="font-semibold text-lavender-600">{detectedEmotion}</span>
                  </span>
                )}
                {detectedTone && (
                  <span className="text-sm text-gray-700">
                    Tone: <span className="font-semibold text-moonstone-600">{detectedTone}</span>
                  </span>
                )}
              </div>
            </motion.div>
          )}

          {!isRecording && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center space-x-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsLocked(!isLocked)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                  isLocked 
                    ? 'bg-lavender-100 text-lavender-600' 
                    : 'bg-white/60 text-gray-600 hover:bg-white/80'
                }`}
              >
                {isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                <span className="text-sm font-medium">
                  {isLocked ? 'Locked' : 'Lock'}
                </span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsPinned(!isPinned)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                  isPinned 
                    ? 'bg-peach-100 text-peach-600' 
                    : 'bg-white/60 text-gray-600 hover:bg-white/80'
                }`}
              >
                <Pin className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {isPinned ? 'Pinned' : 'Pin'}
                </span>
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>

      <div className="px-6 pb-20">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-playfair font-semibold text-gray-800">Your Journal Entries</h3>
            <div className="flex items-center space-x-1 text-gray-500">
              <Lock className="w-4 h-4" />
              <span className="text-xs">Private</span>
            </div>
          </div>

          <div className="space-y-4">
            <AnimatePresence>
              {savedEntries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/60 rounded-3xl p-6 backdrop-blur-lg premium-glass hover:shadow-soft transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gradient-to-br from-lavender-100 to-moonstone-100 rounded-full flex items-center justify-center text-2xl">
                          {entry.emoji}
                        </div>
                        {entry.isLocked && (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute -top-1 -right-1 w-5 h-5 bg-lavender-500 rounded-full flex items-center justify-center"
                          >
                            <Lock className="w-3 h-3 text-white" />
                          </motion.div>
                        )}
                        {entry.isPinned && (
                          <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute -top-1 -right-1 w-5 h-5 bg-peach-500 rounded-full flex items-center justify-center"
                          >
                            <Pin className="w-3 h-3 text-white" />
                          </motion.div>
                        )}
                      </div>
                      <div>
                        <h4 className="font-playfair font-semibold text-gray-800">{entry.title}</h4>
                        <p className="text-sm text-gray-600">{entry.date}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs bg-lavender-100 text-lavender-700 px-2 py-1 rounded-full">
                            {entry.emotion}
                          </span>
                          <span className="text-xs bg-moonstone-100 text-moonstone-700 px-2 py-1 rounded-full">
                            {entry.tone}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-700">{entry.duration}</p>
                      <p className="text-xs text-gray-500">Duration</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {savedEntries.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-gray-500"
            >
                             <Activity className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-playfair">No journal entries yet</p>
              <p className="text-sm">Start recording to create your first entry</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default VoiceJournal 