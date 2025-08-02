import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Square, Volume2, VolumeX, RotateCcw } from 'lucide-react'

interface AudioPlayerProps {
  audioSrc: string | null
  isLoading?: boolean
  onPlayStateChange?: (isPlaying: boolean) => void
  className?: string
  showControls?: boolean
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ 
  audioSrc, 
  isLoading = false,
  onPlayStateChange,
  className = "",
  showControls = true
}) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showRipples, setShowRipples] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (audioSrc && audioRef.current) {
      audioRef.current.src = audioSrc
      audioRef.current.load()
    }
  }, [audioSrc])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => {
      setIsPlaying(false)
      setShowRipples(false)
      onPlayStateChange?.(false)
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [onPlayStateChange])

  const handlePlayPause = async () => {
    if (!audioRef.current || !audioSrc) return

    try {
      if (isPlaying) {
        audioRef.current.pause()
        setShowRipples(false)
      } else {
        await audioRef.current.play()
        setShowRipples(true)
      }
      setIsPlaying(!isPlaying)
      onPlayStateChange?.(!isPlaying)
    } catch (error) {
      console.error('Audio playback error:', error)
    }
  }

  const handleStop = () => {
    if (!audioRef.current) return
    
    audioRef.current.pause()
    audioRef.current.currentTime = 0
    setIsPlaying(false)
    setShowRipples(false)
    onPlayStateChange?.(false)
  }

  const handleRestart = () => {
    if (!audioRef.current) return
    
    audioRef.current.currentTime = 0
    if (isPlaying) {
      audioRef.current.play()
    }
  }

  const toggleMute = () => {
    if (!audioRef.current) return
    
    audioRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className={`relative ${className}`}>
      <audio ref={audioRef} preload="metadata" />
      
      {/* Main Play Button */}
      <div className="relative flex items-center justify-center">
        <motion.button
          onClick={handlePlayPause}
          disabled={!audioSrc || isLoading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`
            w-40 h-40 rounded-full flex items-center justify-center 
            shadow-gentle hover:shadow-premium transition-all duration-300 
            ${isLoading 
              ? 'bg-gray-200 cursor-not-allowed' 
              : 'bg-gradient-to-br from-lavender-400 to-moonstone-400 hover:from-lavender-500 hover:to-moonstone-500'
            }
          `}
        >
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-8 h-8 border-3 border-white border-t-transparent rounded-full animate-spin"
              />
            ) : isPlaying ? (
              <motion.div
                key="pause"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <Pause className="w-12 h-12 text-white" />
              </motion.div>
            ) : (
              <motion.div
                key="play"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <Play className="w-12 h-12 text-white ml-2" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Breathing/Ripple Effect */}
        <AnimatePresence>
          {showRipples && (
            <>
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 4, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-lavender-300"
              />
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 3, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-moonstone-300"
              />
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      {showControls && audioSrc && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 space-y-4"
        >
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-lavender-400 to-moonstone-400"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>

          {/* Time Display */}
          <div className="flex justify-between text-sm text-gray-600">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-center space-x-4">
            <motion.button
              onClick={handleRestart}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full bg-white/60 hover:bg-white/80 transition-colors"
            >
              <RotateCcw className="w-5 h-5 text-gray-700" />
            </motion.button>

            <motion.button
              onClick={handleStop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full bg-white/60 hover:bg-white/80 transition-colors"
            >
              <Square className="w-5 h-5 text-gray-700" />
            </motion.button>

            <motion.button
              onClick={toggleMute}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full bg-white/60 hover:bg-white/80 transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-gray-700" />
              ) : (
                <Volume2 className="w-5 h-5 text-gray-700" />
              )}
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default AudioPlayer
