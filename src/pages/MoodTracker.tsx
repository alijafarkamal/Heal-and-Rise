import { useState } from 'react'
import { Calendar, TrendingUp, Heart } from 'lucide-react'

const MoodTracker = () => {
  const [selectedWeek, setSelectedWeek] = useState(0)
  
  const weeks = [
    { id: 0, label: 'This Week' },
    { id: 1, label: 'Last Week' },
    { id: 2, label: '2 Weeks Ago' }
  ]

  const emotions = ['😢', '😔', '😐', '🙂', '😊', '😄', '🥰']
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  const mockMoodData = [
    [3, 4, 5, 4, 6, 5, 4],
    [2, 3, 4, 5, 4, 3, 4],
    [4, 5, 6, 5, 4, 5, 6]
  ]

  const getMoodColor = (moodIndex: number) => {
    const colors = [
      'bg-red-200', 'bg-orange-200', 'bg-yellow-200', 
      'bg-blue-200', 'bg-green-200', 'bg-emerald-200', 'bg-purple-200'
    ]
    return colors[moodIndex] || 'bg-gray-200'
  }

  const getAverageMood = (weekData: number[]) => {
    const avg = weekData.reduce((a, b) => a + b, 0) / weekData.length
    return Math.round(avg)
  }

  const currentWeekData = mockMoodData[selectedWeek]
  const averageMood = getAverageMood(currentWeekData)

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-lora font-semibold text-gray-800">
          Mood Tracker
        </h1>
        <p className="text-gray-600">Track your emotional journey</p>
      </div>

      <div className="bg-white/60 rounded-2xl p-6 backdrop-blur-sm space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-800">Weekly Overview</h3>
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-lavender-600" />
            <select 
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(Number(e.target.value))}
              className="text-sm bg-transparent border-none text-gray-700 focus:outline-none"
            >
              {weeks.map((week) => (
                <option key={week.id} value={week.id}>
                  {week.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => (
            <div key={day} className="text-center space-y-2">
              <p className="text-xs text-gray-500">{day}</p>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${getMoodColor(currentWeekData[index])}`}>
                {emotions[currentWeekData[index]]}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center space-x-4 pt-4 border-t border-gray-200">
          <div className="text-center">
            <p className="text-sm text-gray-600">Average Mood</p>
            <div className="text-3xl">{emotions[averageMood]}</div>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Trend</p>
            <TrendingUp className="w-6 h-6 text-green-500 mx-auto" />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-lavender-100 to-softBlue-100 rounded-2xl p-6 space-y-4">
        <div className="flex items-center space-x-3">
          <Heart className="w-6 h-6 text-lavender-600" />
          <h3 className="text-lg font-medium text-gray-800">This Week's Insights</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <p className="text-sm text-gray-700">
              Your mood improved by 20% compared to last week
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <p className="text-sm text-gray-700">
              You had 3 days of positive emotions
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-peach-400 rounded-full"></div>
            <p className="text-sm text-gray-700">
              Your best day was Wednesday
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-800">Mood Legend</h3>
        <div className="bg-white/60 rounded-2xl p-4 backdrop-blur-sm">
          <div className="grid grid-cols-7 gap-2">
            {emotions.map((emotion, index) => (
              <div key={index} className="text-center space-y-1">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg ${getMoodColor(index)}`}>
                  {emotion}
                </div>
                <p className="text-xs text-gray-600">
                  {index === 0 ? 'Very Low' :
                   index === 1 ? 'Low' :
                   index === 2 ? 'Neutral' :
                   index === 3 ? 'Slightly' :
                   index === 4 ? 'Good' :
                   index === 5 ? 'Great' : 'Excellent'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white/60 rounded-2xl p-6 backdrop-blur-sm space-y-4">
        <h3 className="text-lg font-medium text-gray-800">Weekly Reflection</h3>
        <p className="text-gray-700 leading-relaxed">
          "You've shown remarkable resilience this week. Your ability to find moments of joy even during challenging times is truly inspiring. Remember, every emotion is valid and part of your healing journey."
        </p>
      </div>
    </div>
  )
}

export default MoodTracker 