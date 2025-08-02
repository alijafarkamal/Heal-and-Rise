import { useState } from 'react'
import { Sparkles, Heart, Lightbulb, Shield } from 'lucide-react'

const AIReflection = () => {
  const [selectedInsight, setSelectedInsight] = useState(0)

  const insights = [
    {
      id: 0,
      title: "Emotional Resilience",
      icon: Heart,
      color: "from-lavender-400 to-lavender-600",
      bgColor: "bg-lavender-50",
      content: "I notice you've been showing remarkable strength in navigating your emotions. Your ability to acknowledge difficult feelings while still finding moments of joy is a beautiful example of emotional resilience. Remember, it's okay to feel both vulnerable and strong at the same time.",
      suggestion: "Try taking 3 deep breaths when you feel overwhelmed, and remind yourself that this moment will pass."
    },
    {
      id: 1,
      title: "Self-Compassion Journey",
      icon: Sparkles,
      color: "from-softBlue-400 to-softBlue-600",
      bgColor: "bg-softBlue-50",
      content: "Your journey toward self-compassion is truly inspiring. I can see how you're learning to treat yourself with the same kindness you offer others. This is a profound shift that will continue to serve you well.",
      suggestion: "Write down one thing you're proud of about yourself today, no matter how small it may seem."
    },
    {
      id: 2,
      title: "Growth Mindset",
      icon: Lightbulb,
      color: "from-peach-400 to-peach-600",
      bgColor: "bg-peach-50",
      content: "You're demonstrating a beautiful growth mindset. Instead of seeing challenges as setbacks, you're viewing them as opportunities for learning and personal development. This perspective will carry you far.",
      suggestion: "Reflect on one challenge you've faced recently and identify what you learned from it."
    },
    {
      id: 3,
      title: "Boundary Setting",
      icon: Shield,
      color: "from-green-400 to-green-600",
      bgColor: "bg-green-50",
      content: "I'm noticing positive changes in how you're setting and maintaining healthy boundaries. This is a crucial aspect of self-care and emotional well-being. You're learning to prioritize your needs while still being compassionate toward others.",
      suggestion: "Practice saying 'no' to one small request this week that doesn't align with your well-being."
    }
  ]

  const currentInsight = insights[selectedInsight]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-lora font-semibold text-gray-800">
          AI Insights
        </h1>
        <p className="text-gray-600">Gentle reflections on your healing journey</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-800">Choose an Insight</h3>
        <div className="grid grid-cols-2 gap-3">
          {insights.map((insight) => {
            const Icon = insight.icon
            return (
              <button
                key={insight.id}
                onClick={() => setSelectedInsight(insight.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-200 ${
                  selectedInsight === insight.id
                    ? 'bg-white shadow-gentle scale-105'
                    : 'bg-white/60 backdrop-blur-sm hover:bg-white/80'
                }`}
              >
                <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${insight.color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-medium text-gray-800 text-sm">{insight.title}</h4>
              </button>
            )
          })}
        </div>
      </div>

      <div className={`${currentInsight.bgColor} rounded-3xl p-6 space-y-6`}>
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${currentInsight.color} flex items-center justify-center`}>
            <currentInsight.icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-800">{currentInsight.title}</h3>
            <p className="text-sm text-gray-600">Personalized reflection</p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed font-lora">
            "{currentInsight.content}"
          </p>
          
          <div className="bg-white/60 rounded-2xl p-4">
            <h4 className="font-medium text-gray-800 mb-2">Gentle Suggestion</h4>
            <p className="text-sm text-gray-700">
              {currentInsight.suggestion}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white/60 rounded-2xl p-6 backdrop-blur-sm space-y-4">
        <h3 className="text-lg font-medium text-gray-800">Your Progress</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Emotional Awareness</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-2 bg-gray-200 rounded-full">
                <div className="w-20 h-2 bg-lavender-400 rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-gray-700">85%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Self-Compassion</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-2 bg-gray-200 rounded-full">
                <div className="w-18 h-2 bg-softBlue-400 rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-gray-700">75%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Boundary Setting</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-2 bg-gray-200 rounded-full">
                <div className="w-16 h-2 bg-peach-400 rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-gray-700">65%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-lavender-100 to-softBlue-100 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-medium text-gray-800">Remember</h3>
        <p className="text-gray-700 leading-relaxed">
          "Your healing journey is unique and beautiful. Every step forward, no matter how small, is a victory. You are stronger than you know, and your capacity for growth is limitless."
        </p>
      </div>
    </div>
  )
}

export default AIReflection 