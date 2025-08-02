import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, Save, Trash2, Lock, Unlock, Pin, Play, Pause, Volume2 } from 'lucide-react'
import { voiceRecorder, RecordingResult } from '../services/voiceRecorder'
import { UserData, addJournalEntry, saveUserData, JournalEntry } from '../services/dataService'

interface VoiceJournalProps {
  userData: UserData
  onUserDataUpdate: (data: UserData) => void
}

const VoiceJournal: React.FC<VoiceJournalProps> = ({ userData, onUserDataUpdate }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioLevel, setAudioLevel] = useState(0)
  const [waveformData, setWaveformData] = useState<number[]>(Array(8).fill(0))
  const [currentRecording, setCurrentRecording] = useState<RecordingResult | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null)
  const [entryTitle, setEntryTitle] = useState('')
  const [isLocked, setIsLocked] = useState(false)
  const [isPinned, setIsPinned] = useState(false)
  const [selectedEmotion, setSelectedEmotion] = useState('Reflective')
  const [error, setError] = useState<string | null>(null)

  const emotions = ['Anxious', 'Calm', 'Excited', 'Reflective', 'Grateful', 'Hopeful', 'Peaceful']
  const emotionEmojis: { [key: string]: string } = {
    'Anxious': '😰',
    'Calm': '😌',
    'Excited': '😊',
    'Reflective': '🤔',
    'Grateful': '🙏',
    'Hopeful': '✨',
    'Peaceful': '🕊️'
  }

  useEffect(() => {
    checkMicrophonePermission()
    return () => {
      // Cleanup any ongoing recording
      if (isRecording) {
        handleStopRecording()
      }
    }
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1)
        setAudioLevel(voiceRecorder.getAudioLevel())
        setWaveformData(voiceRecorder.getWaveformData())
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isRecording, isPaused])

  const checkMicrophonePermission = async () => {
    try {
      const hasPermission = await voiceRecorder.requestPermission()
      setPermissionGranted(hasPermission)
    } catch (error) {
      console.error('Error checking microphone permission:', error)
      setPermissionGranted(false)
    }
  }

  const handleStartRecording = async () => {
    if (!permissionGranted) {
      await checkMicrophonePermission()
      if (!permissionGranted) return
    }

    try {
      setError(null)
      await voiceRecorder.startRecording()
      setIsRecording(true)
      setIsPaused(false)
      setRecordingTime(0)
      setCurrentRecording(null)
    } catch (error) {
      console.error('Failed to start recording:', error)
      setError('Failed to start recording. Please check your microphone permissions.')
    }
  }

  const handlePauseRecording = () => {
    if (isRecording && !isPaused) {
      voiceRecorder.pauseRecording()
      setIsPaused(true)
    } else if (isRecording && isPaused) {
      voiceRecorder.resumeRecording()
      setIsPaused(false)
    }
  }

  const handleStopRecording = async () => {
    if (!isRecording) return

    try {
      const result = await voiceRecorder.stopRecording()
      setCurrentRecording(result)
      setIsRecording(false)
      setIsPaused(false)
    } catch (error) {
      console.error('Failed to stop recording:', error)
      setError('Failed to stop recording. Please try again.')
    }
  }

  const handleSaveEntry = async () => {
    if (!currentRecording) return

    try {
      const audioBase64 = await voiceRecorder.blobToBase64(currentRecording.audioBlob)
      
      const newEntry: Omit<JournalEntry, 'id'> = {
        date: new Date().toISOString().split('T')[0],
        duration: formatTime(Math.floor(currentRecording.duration / 1000)),
        title: entryTitle || 'Voice Journal Entry',
        emotion: selectedEmotion,
        tone: selectedEmotion,
        isLocked,
        isPinned,
        emoji: emotionEmojis[selectedEmotion],
        audioBlob: audioBase64
      }

      const updatedData = addJournalEntry(userData, newEntry)
      onUserDataUpdate(updatedData)
      saveUserData(updatedData)

      // Reset form
      setCurrentRecording(null)
      setEntryTitle('')
      setIsLocked(false)
      setIsPinned(false)
      setSelectedEmotion('Reflective')
      setRecordingTime(0)
      
    } catch (error) {
      console.error('Failed to save entry:', error)
      setError('Failed to save your journal entry. Please try again.')
    }
  }

  const handleDiscardRecording = () => {
    if (currentRecording?.audioUrl) {
      URL.revokeObjectURL(currentRecording.audioUrl)
    }
    setCurrentRecording(null)
    setRecordingTime(0)
  }

  const playRecording = () => {
    if (!currentRecording?.audioUrl) return
    
    const audio = new Audio(currentRecording.audioUrl)
    audio.play()
    setIsPlaying(true)
    
    audio.onended = () => setIsPlaying(false)
  }

  const playJournalEntry = (entry: JournalEntry) => {
    if (!entry.audioBlob) return
    
    const blob = voiceRecorder.base64ToBlob(entry.audioBlob)
    const audioUrl = URL.createObjectURL(blob)
    const audio = new Audio(audioUrl)
    audio.play()
    
    audio.onended = () => URL.revokeObjectURL(audioUrl)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (permissionGranted === false) {
    return (
      <div className="text-center space-y-6 py-12">
        <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
          <MicOff className="w-12 h-12 text-gray-400" />
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">Microphone Access Needed</h2>
          <p className="text-gray-600 max-w-md mx-auto">
            To use voice journaling, we need access to your microphone. This allows you to record private voice notes that stay on your device.
          </p>
          <button
            onClick={checkMicrophonePermission}
            className="bg-gradient-to-r from-lavender-500 to-moonstone-500 text-white font-medium py-3 px-6 rounded-2xl shadow-soft hover:shadow-gentle transition-all duration-300"
          >
            Grant Microphone Access
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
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

      {/* Recording Interface */}
      <div className="bg-gradient-to-br from-moonstone-100 to-lavender-100 rounded-3xl p-8 text-center space-y-8">
        <div className="space-y-6">
          {/* Main Record Button */}
          <div className="relative inline-block">
            <motion.button
              onClick={isRecording ? handleStopRecording : handleStartRecording}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!permissionGranted}
              className={`w-36 h-36 rounded-full flex items-center justify-center shadow-gentle transition-all duration-300 ${
                isRecording 
                  ? 'bg-gradient-to-br from-red-400 to-red-600 hover:from-red-500 hover:to-red-700' 
                  : 'bg-gradient-to-br from-moonstone-400 to-lavender-400 hover:from-moonstone-500 hover:to-lavender-500'
              }`}
            >
              <Mic className="w-12 h-12 text-white" />
            </motion.button>
            
            {/* Recording Indicator */}
            {isRecording && (
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full"
              />
            )}

            {/* Audio Level Ring */}
            {isRecording && (
              <motion.div
                animate={{ 
                  scale: 1 + audioLevel * 0.3,
                  opacity: 0.6 + audioLevel * 0.4
                }}
                className="absolute inset-0 rounded-full border-4 border-white/30"
              />
            )}
          </div>

          {/* Recording Controls */}
          {isRecording && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handlePauseRecording}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-full bg-white/60 hover:bg-white/80 transition-colors"
            >
              {isPaused ? <Play className="w-6 h-6 text-gray-700" /> : <Pause className="w-6 h-6 text-gray-700" />}
            </motion.button>
          )}

          {/* Status Display */}
          <div className="space-y-4">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xl font-playfair font-semibold text-gray-800"
            >
              {isRecording ? (isPaused ? 'Recording Paused' : 'Recording...') : 
               currentRecording ? 'Recording Complete' : 'Tap to start recording'}
            </motion.p>
            
            {(isRecording || currentRecording) && (
              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-3xl font-mono text-gray-700"
              >
                {formatTime(Math.floor(recordingTime / 10))}
              </motion.p>
            )}
          </div>
        </div>

        {/* Waveform Visualization */}
        {isRecording && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center space-x-2"
          >
            {waveformData.map((level, i) => (
              <motion.div
                key={i}
                animate={{ 
                  height: Math.max(20, level * 60),
                  opacity: 0.5 + level * 0.5
                }}
                transition={{ duration: 0.1 }}
                className="w-2 bg-gradient-to-t from-lavender-400 to-moonstone-400 rounded-full"
              />
            ))}
          </motion.div>
        )}

        {/* Current Recording Playback */}
        {currentRecording && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 rounded-2xl p-4 space-y-4"
          >
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={playRecording}
                className="p-3 rounded-full bg-lavender-100 hover:bg-lavender-200 transition-colors"
              >
                <Volume2 className="w-5 h-5 text-lavender-600" />
              </button>
              <div>
                <p className="font-medium text-gray-800">Recording Preview</p>
                <p className="text-sm text-gray-600">{formatTime(Math.floor(currentRecording.duration / 1000))}</p>
              </div>
            </div>

            {/* Entry Details Form */}
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Entry title (optional)"
                value={entryTitle}
                onChange={(e) => setEntryTitle(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-lavender-500"
              />
              
              <div className="grid grid-cols-2 gap-4">
                <select
                  value={selectedEmotion}
                  onChange={(e) => setSelectedEmotion(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-lavender-500"
                >
                  {emotions.map(emotion => (
                    <option key={emotion} value={emotion}>
                      {emotionEmojis[emotion]} {emotion}
                    </option>
                  ))}
                </select>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setIsLocked(!isLocked)}
                    className={`p-2 rounded-xl transition-colors ${
                      isLocked ? 'bg-lavender-200 text-lavender-700' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {isLocked ? <Lock className="w-5 h-5" /> : <Unlock className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => setIsPinned(!isPinned)}
                    className={`p-2 rounded-xl transition-colors ${
                      isPinned ? 'bg-yellow-200 text-yellow-700' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    <Pin className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleSaveEntry}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium py-2 px-4 rounded-xl shadow-soft hover:shadow-gentle transition-all duration-300"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Save className="w-4 h-4" />
                    <span>Save Entry</span>
                  </div>
                </button>
                <button
                  onClick={handleDiscardRecording}
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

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
              onClick={() => setError(null)}
              className="mt-2 text-red-600 hover:text-red-700 font-medium text-sm underline"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Journal Entries List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-playfair font-semibold text-gray-800">Your Journal Entries</h3>
          <div className="flex items-center space-x-1 text-gray-500">
            <Lock className="w-4 h-4" />
            <span className="text-xs">Private & Secure</span>
          </div>
        </div>

        <div className="space-y-4">
          <AnimatePresence>
            {userData.journalEntries.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/60 rounded-3xl p-6 backdrop-blur-lg hover:shadow-soft transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-lavender-100 to-moonstone-100 rounded-full flex items-center justify-center text-2xl">
                        {entry.emoji || '📝'}
                      </div>
                      {entry.isLocked && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-lavender-500 rounded-full flex items-center justify-center">
                          <Lock className="w-3 h-3 text-white" />
                        </div>
                      )}
                      {entry.isPinned && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                          <Pin className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-playfair font-semibold text-gray-800">{entry.title}</h4>
                      <p className="text-sm text-gray-600">{entry.date}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs bg-lavender-100 text-lavender-700 px-2 py-1 rounded-full">
                          {entry.emotion}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex items-center space-x-3">
                    {entry.audioBlob && (
                      <button
                        onClick={() => playJournalEntry(entry)}
                        className="p-2 rounded-full bg-lavender-100 hover:bg-lavender-200 transition-colors"
                      >
                        <Play className="w-4 h-4 text-lavender-600" />
                      </button>
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-700">{entry.duration}</p>
                      <p className="text-xs text-gray-500">Duration</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {userData.journalEntries.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p>No journal entries yet. Start by recording your first voice note!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default VoiceJournal
