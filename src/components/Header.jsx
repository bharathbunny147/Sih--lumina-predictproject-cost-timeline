import { Bell, Search, User, Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

function Header() {
  const { language, changeLanguage, t } = useLanguage()

  const toggleLanguage = () => {
    changeLanguage(language === 'en' ? 'hi' : 'en')
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <h1 className="text-2xl font-semibold text-gray-900">PowerPredict</h1>
          <span className="ml-2 text-sm text-gray-500"> ML - Powered Project Cost & Timeline predictor</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder={t('search') + ' projects...'}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <button 
            onClick={toggleLanguage}
            className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            title="Toggle Language"
          >
            <Globe className="h-4 w-4" />
            <span className="text-sm font-medium">{language === 'en' ? 'हिंदी' : 'English'}</span>
          </button>
          
          <button className="relative p-2 text-gray-400 hover:text-gray-500">
            <Bell className="h-5 w-5" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-danger-500"></span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                <User className="h-4 w-4 text-primary-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Project Manager</p>
                <p className="text-xs text-gray-500">PowerGrid Corp</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
