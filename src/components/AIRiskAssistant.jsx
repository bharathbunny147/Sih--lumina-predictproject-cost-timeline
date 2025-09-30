import React, { useState, useRef, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  FileText, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Loader2
} from 'lucide-react'

const AIRiskAssistant = ({ projectId, onClose }) => {
  const { t } = useLanguage()
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef(null)
  const recognitionRef = useRef(null)

  // Sample AI responses based on common queries
  const aiResponses = {
    'bihar line project high risk': {
      type: 'analysis',
      content: 'Your Bihar line project is at high risk due to:\n\n• **Monsoon Impact (40%)**: Heavy rainfall expected in next 2 weeks\n• **Vendor Delays (25%)**: Primary contractor has 15% delay history in Bihar\n• **Permit Issues (20%)**: Forest clearance pending for 3 months\n• **Terrain Challenges (15%)**: Rocky terrain increases construction time by 30%\n\n**Recommendations:**\n1. Switch to monsoon-resistant materials\n2. Add backup vendor for critical components\n3. Expedite forest clearance through priority channels\n4. Consider modular construction approach',
      confidence: 0.87,
      riskLevel: 'high'
    },
    'switch vendors delay impact': {
      type: 'scenario',
      content: 'If you switch vendors for the Bihar project:\n\n**Current Vendor (ABC Corp):**\n• Delay Risk: 75%\n• Cost: ₹2.5 Cr\n• Timeline: 8 months\n\n**Alternative Vendor (XYZ Ltd):**\n• Delay Risk: 45%\n• Cost: ₹2.8 Cr (+12%)\n• Timeline: 6 months\n\n**Net Impact:**\n• **Time Saved**: 2 months\n• **Cost Increase**: ₹30 Lakhs\n• **Risk Reduction**: 30%\n\n**ROI Analysis:**\n• Early completion value: ₹50 Lakhs\n• Net benefit: ₹20 Lakhs\n• **Recommendation**: Switch vendors',
      confidence: 0.82,
      riskLevel: 'medium'
    },
    'reduce cost actions': {
      type: 'recommendations',
      content: 'Here are 3 proven actions to reduce project costs:\n\n**1. Material Optimization (Save ₹15-20 Lakhs)**\n• Use local suppliers within 50km radius\n• Bulk purchase for multiple projects\n• Negotiate 8-12% discount with volume commitment\n\n**2. Resource Sharing (Save ₹10-15 Lakhs)**\n• Share heavy machinery with nearby projects\n• Pool skilled labor resources\n• Coordinate equipment schedules\n\n**3. Process Efficiency (Save ₹8-12 Lakhs)**\n• Implement lean construction methods\n• Reduce rework through better planning\n• Use prefabricated components where possible\n\n**Total Potential Savings**: ₹33-47 Lakhs (13-18% of project cost)',
      confidence: 0.91,
      riskLevel: 'low'
    },
    'weather forecast': {
      type: 'forecast',
      content: '**7-Day Weather Risk Forecast for Bihar Project:**\n\n**High Risk Days (3):**\n• Wednesday: Heavy rain (85% delay risk)\n• Thursday: Thunderstorms (90% delay risk)\n• Friday: Continued rain (70% delay risk)\n\n**Medium Risk Days (2):**\n• Monday: Light rain (45% delay risk)\n• Tuesday: Cloudy (35% delay risk)\n\n**Low Risk Days (2):**\n• Saturday: Partly cloudy (20% delay risk)\n• Sunday: Sunny (15% delay risk)\n\n**Recommendations:**\n• Reschedule outdoor work to weekend\n• Prepare weather protection measures\n• Focus on indoor activities during high-risk days',
      confidence: 0.88,
      riskLevel: 'high'
    },
    'default': {
      type: 'general',
      content: 'I can help you with:\n\n• **Project Risk Analysis**: Why specific projects are at risk\n• **Scenario Planning**: Impact of different decisions\n• **Cost Optimization**: Ways to reduce project costs\n• **Weather Forecasting**: 7-day risk predictions\n• **Vendor Analysis**: Performance and reliability data\n• **Timeline Optimization**: How to meet deadlines\n\nWhat would you like to know about your PowerGrid projects?',
      confidence: 0.95,
      riskLevel: 'low'
    }
  }

  useEffect(() => {
    // Initialize with welcome message
    setMessages([{
      id: 1,
      type: 'ai',
      content: `Hello! I'm your AI Risk Assistant for PowerGrid projects. I can help you analyze project risks, suggest optimizations, and answer questions about your infrastructure projects. How can I assist you today?`,
      timestamp: new Date(),
      confidence: 0.95
    }])
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const getAIResponse = (query) => {
    const lowerQuery = query.toLowerCase()
    
    // Find matching response
    for (const [key, response] of Object.entries(aiResponses)) {
      if (key !== 'default' && lowerQuery.includes(key)) {
        return response
      }
    }
    
    return aiResponses.default
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI processing
    setTimeout(() => {
      const aiResponse = getAIResponse(inputMessage)
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: aiResponse.content,
        timestamp: new Date(),
        confidence: aiResponse.confidence,
        riskLevel: aiResponse.riskLevel,
        responseType: aiResponse.type
      }
      
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const startListening = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onstart = () => {
        setIsListening(true)
      }

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInputMessage(transcript)
        setIsListening(false)
      }

      recognitionRef.current.onerror = () => {
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'high': return <AlertTriangle className="w-4 h-4 text-red-500" />
      case 'medium': return <XCircle className="w-4 h-4 text-yellow-500" />
      case 'low': return <CheckCircle className="w-4 h-4 text-green-500" />
      default: return null
    }
  }

  const formatMessage = (content) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('• **') && line.includes('**')) {
        const parts = line.split('**')
        return (
          <div key={index} className="flex items-start space-x-2 my-1">
            <span className="text-blue-500 mt-1">•</span>
            <span className="font-semibold text-gray-900">{parts[1]}</span>
            <span className="text-gray-700">{parts[2]}</span>
          </div>
        )
      } else if (line.startsWith('**') && line.endsWith('**')) {
        return (
          <div key={index} className="font-bold text-lg text-gray-900 my-2">
            {line.replace(/\*\*/g, '')}
          </div>
        )
      } else if (line.startsWith('•')) {
        return (
          <div key={index} className="flex items-start space-x-2 my-1">
            <span className="text-blue-500 mt-1">•</span>
            <span className="text-gray-700">{line.substring(1)}</span>
          </div>
        )
      } else if (line.trim() === '') {
        return <br key={index} />
      } else {
        return (
          <div key={index} className="text-gray-700 my-1">
            {line}
          </div>
        )
      }
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{t('aiAssistant')}</h3>
              <p className="text-sm text-gray-500">AI-powered project risk analysis</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  message.type === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <div className="whitespace-pre-wrap">
                  {message.type === 'ai' ? formatMessage(message.content) : message.content}
                </div>
                
                {message.type === 'ai' && message.confidence && (
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center space-x-2">
                      {getRiskIcon(message.riskLevel)}
                      <span className="text-xs text-gray-500">
                        Confidence: {Math.round(message.confidence * 100)}%
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                  <span className="text-gray-600">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about project risks, cost optimization, or weather forecasts..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows="2"
              />
            </div>
            
            <button
              onClick={isListening ? stopListening : startListening}
              className={`p-3 rounded-lg transition-colors ${
                isListening 
                  ? 'bg-red-500 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
            
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          
          <div className="mt-2 text-xs text-gray-500">
            💡 Try asking: "Why is my Bihar project at high risk?" or "How can I reduce costs?"
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIRiskAssistant
