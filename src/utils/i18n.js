// Internationalization utilities for multi-language support
export const languages = {
  en: 'English',
  hi: 'हिंदी',
  te: 'తెలుగు',
  ta: 'தமிழ்',
  bn: 'বাংলা',
  mr: 'मराठी',
  gu: 'ગુજરાતી',
  kn: 'ಕನ್ನಡ',
  ml: 'മലയാളം',
  pa: 'ਪੰਜਾਬੀ'
}

export const translations = {
  en: {
    // Navigation
    dashboard: 'Dashboard',
    projects: 'Projects',
    whatIfAnalysis: 'What-If Analysis',
    settings: 'Settings',
    logout: 'Sign Out',
    
    // Dashboard
    projectDashboard: 'Project Dashboard',
    monitorAndPredict: 'Monitor and predict project risks across PowerGrid infrastructure',
    totalProjects: 'Total Projects',
    highRiskProjects: 'High Risk Projects',
    totalPlannedCost: 'Total Planned Cost',
    avgDelayRisk: 'Avg Delay Risk',
    riskDistribution: 'Risk Distribution',
    quickActions: 'Quick Actions',
    whatIfAnalysis: 'What-If Analysis',
    testDifferentScenarios: 'Test different scenarios',
    riskAlert: 'Risk Alert',
    reviewHighRiskProjects: 'Review high-risk projects',
    
    // Project Cards
    projectName: 'Project Name',
    projectId: 'Project ID',
    region: 'Region',
    plannedCost: 'Planned Cost',
    plannedEnd: 'Planned End',
    delayProbability: 'Delay Probability',
    expectedDelay: 'Expected Delay',
    costVariance: 'Cost Variance',
    status: 'Status',
    viewDetails: 'View Details',
    
    // Risk Levels
    highRisk: 'HIGH RISK',
    mediumRisk: 'MEDIUM RISK',
    lowRisk: 'LOW RISK',
    
    // Status
    inProgress: 'IN PROGRESS',
    planning: 'PLANNING',
    completed: 'COMPLETED',
    
    // What-If Analysis
    whatIfAnalysisTitle: 'What-If Analysis',
    testDifferentScenarios: 'Test different scenarios and see their impact on project outcomes',
    scenarioBuilder: 'Scenario Builder',
    scenarioName: 'Scenario Name',
    vendor: 'Vendor',
    manpowerIncrease: 'Manpower Increase',
    projectStartDate: 'Project Start Date',
    expeditePermitProcess: 'Expedite permit process (reduces delay risk)',
    addWeatherProtection: 'Add weather protection measures',
    runAnalysis: 'Run Analysis',
    analyzing: 'Analyzing...',
    
    // Results
    analysisResults: 'Analysis Results',
    beforeVsAfter: 'Before vs After Comparison',
    impactAnalysis: 'Impact Analysis',
    recommendations: 'Recommendations',
    
    // Common
    search: 'Search',
    filter: 'Filter',
    export: 'Export',
    save: 'Save',
    cancel: 'Cancel',
    submit: 'Submit',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Information',
    
    // New Features
    weatherForecast: 'Weather Forecast',
    aiAssistant: 'AI Assistant',
    autoReplan: 'Auto-Replan',
    patternDetective: 'Pattern Detective',
    geoRiskMap: 'Geo-Risk Map',
    procurementPredictor: 'Procurement Predictor',
    delayAlarm: 'Delay Alarm',
    newProjectAnalysis: 'New Project Analysis',
    riskLevel: 'Risk Level',
    confidenceLevel: 'Confidence Level',
    delayRisk: 'Delay Risk',
    costOverrunRisk: 'Cost Overrun Risk',
    nextWeek: 'Next Week',
    nextMonth: 'Next Month',
    nextQuarter: 'Next Quarter',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    veryHigh: 'Very High',
    critical: 'Critical'
  },
  
  hi: {
    // Navigation
    dashboard: 'डैशबोर्ड',
    projects: 'परियोजनाएं',
    whatIfAnalysis: 'व्हाट-इफ विश्लेषण',
    settings: 'सेटिंग्स',
    logout: 'साइन आउट',
    
    // Dashboard
    projectDashboard: 'परियोजना डैशबोर्ड',
    monitorAndPredict: 'पावरग्रिड इन्फ्रास्ट्रक्चर में परियोजना जोखिमों की निगरानी और भविष्यवाणी',
    totalProjects: 'कुल परियोजनाएं',
    highRiskProjects: 'उच्च जोखिम परियोजनाएं',
    totalPlannedCost: 'कुल नियोजित लागत',
    avgDelayRisk: 'औसत देरी जोखिम',
    riskDistribution: 'जोखिम वितरण',
    quickActions: 'त्वरित कार्य',
    whatIfAnalysis: 'व्हाट-इफ विश्लेषण',
    testDifferentScenarios: 'विभिन्न परिदृश्यों का परीक्षण',
    riskAlert: 'जोखिम अलर्ट',
    reviewHighRiskProjects: 'उच्च जोखिम परियोजनाओं की समीक्षा',
    
    // Project Cards
    projectName: 'परियोजना नाम',
    projectId: 'परियोजना आईडी',
    region: 'क्षेत्र',
    plannedCost: 'नियोजित लागत',
    plannedEnd: 'नियोजित समाप्ति',
    delayProbability: 'देरी की संभावना',
    expectedDelay: 'अपेक्षित देरी',
    costVariance: 'लागत भिन्नता',
    status: 'स्थिति',
    viewDetails: 'विवरण देखें',
    
    // Risk Levels
    highRisk: 'उच्च जोखिम',
    mediumRisk: 'मध्यम जोखिम',
    lowRisk: 'कम जोखिम',
    
    // Status
    inProgress: 'प्रगति में',
    planning: 'योजना',
    completed: 'पूर्ण',
    
    // What-If Analysis
    whatIfAnalysisTitle: 'व्हाट-इफ विश्लेषण',
    testDifferentScenarios: 'विभिन्न परिदृश्यों का परीक्षण करें और परियोजना परिणामों पर उनके प्रभाव को देखें',
    scenarioBuilder: 'परिदृश्य निर्माता',
    scenarioName: 'परिदृश्य नाम',
    vendor: 'विक्रेता',
    manpowerIncrease: 'कार्यबल वृद्धि',
    projectStartDate: 'परियोजना प्रारंभ तिथि',
    expeditePermitProcess: 'परमिट प्रक्रिया में तेजी लाएं (देरी जोखिम कम करता है)',
    addWeatherProtection: 'मौसम सुरक्षा उपाय जोड़ें',
    runAnalysis: 'विश्लेषण चलाएं',
    analyzing: 'विश्लेषण कर रहे हैं...',
    
    // Results
    analysisResults: 'विश्लेषण परिणाम',
    beforeVsAfter: 'पहले बनाम बाद में तुलना',
    impactAnalysis: 'प्रभाव विश्लेषण',
    recommendations: 'सिफारिशें',
    
    // Common
    search: 'खोजें',
    filter: 'फिल्टर',
    export: 'निर्यात',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    submit: 'जमा करें',
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफलता',
    warning: 'चेतावनी',
    info: 'जानकारी',
    
    // New Features
    weatherForecast: 'मौसम पूर्वानुमान',
    aiAssistant: 'AI सहायक',
    autoReplan: 'ऑटो-रीप्लान',
    patternDetective: 'पैटर्न डिटेक्टिव',
    geoRiskMap: 'भौगोलिक जोखिम मानचित्र',
    procurementPredictor: 'खरीद पूर्वानुमानकर्ता',
    delayAlarm: 'देरी अलार्म',
    newProjectAnalysis: 'नई परियोजना विश्लेषण',
    riskLevel: 'जोखिम स्तर',
    confidenceLevel: 'आत्मविश्वास स्तर',
    delayRisk: 'देरी जोखिम',
    costOverrunRisk: 'लागत अधिकता जोखिम',
    nextWeek: 'अगले सप्ताह',
    nextMonth: 'अगले महीने',
    nextQuarter: 'अगली तिमाही',
    low: 'कम',
    medium: 'मध्यम',
    high: 'उच्च',
    veryHigh: 'बहुत उच्च',
    critical: 'गंभीर'
  },
  
  te: {
    // Navigation
    dashboard: 'డ్యాష్‌బోర్డ్',
    projects: 'ప్రాజెక్టులు',
    whatIfAnalysis: 'వాట్-ఇఫ్ విశ్లేషణ',
    settings: 'సెట్టింగ్‌లు',
    logout: 'సైన్ అవుట్',
    
    // Dashboard
    projectDashboard: 'ప్రాజెక్ట్ డ్యాష్‌బోర్డ్',
    monitorAndPredict: 'పవర్‌గ్రిడ్ ఇన్‌ఫ్రాస్ట్రక్చర్‌లో ప్రాజెక్ట్ రిస్క్‌లను పర్యవేక్షించండి మరియు అంచనా వేయండి',
    totalProjects: 'మొత్తం ప్రాజెక్టులు',
    highRiskProjects: 'అధిక రిస్క్ ప్రాజెక్టులు',
    totalPlannedCost: 'మొత్తం ప్రణాళికాబద్ధమైన ఖర్చు',
    avgDelayRisk: 'సగటు ఆలస్యం రిస్క్',
    riskDistribution: 'రిస్క్ పంపిణీ',
    quickActions: 'త్వరిత చర్యలు',
    whatIfAnalysis: 'వాట్-ఇఫ్ విశ్లేషణ',
    testDifferentScenarios: 'విభిన్న దృశ్యాలను పరీక్షించండి',
    riskAlert: 'రిస్క్ అలర్ట్',
    reviewHighRiskProjects: 'అధిక రిస్క్ ప్రాజెక్టులను సమీక్షించండి',
    
    // Project Cards
    projectName: 'ప్రాజెక్ట్ పేరు',
    projectId: 'ప్రాజెక్ట్ ID',
    region: 'ప్రాంతం',
    plannedCost: 'ప్రణాళికాబద్ధమైన ఖర్చు',
    plannedEnd: 'ప్రణాళికాబద్ధమైన ముగింపు',
    delayProbability: 'ఆలస్యం సంభావ్యత',
    expectedDelay: 'అంచనా ఆలస్యం',
    costVariance: 'ఖర్చు వైవిధ్యం',
    status: 'స్థితి',
    viewDetails: 'వివరాలను చూడండి',
    
    // Risk Levels
    highRisk: 'అధిక రిస్క్',
    mediumRisk: 'మధ్యస్థ రిస్క్',
    lowRisk: 'తక్కువ రిస్క్',
    
    // Status
    inProgress: 'ప్రగతిలో',
    planning: 'ప్లానింగ్',
    completed: 'పూర్తయింది',
    
    // What-If Analysis
    whatIfAnalysisTitle: 'వాట్-ఇఫ్ విశ్లేషణ',
    testDifferentScenarios: 'విభిన్న దృశ్యాలను పరీక్షించండి మరియు ప్రాజెక్ట్ ఫలితాలపై వాటి ప్రభావాన్ని చూడండి',
    scenarioBuilder: 'దృశ్య నిర్మాత',
    scenarioName: 'దృశ్య పేరు',
    vendor: 'విక్రేత',
    manpowerIncrease: 'మానవశక్తి పెంపు',
    projectStartDate: 'ప్రాజెక్ట్ ప్రారంభ తేదీ',
    expeditePermitProcess: 'పర్మిట్ ప్రక్రియను వేగవంతం చేయండి (ఆలస్యం రిస్క్‌ను తగ్గిస్తుంది)',
    addWeatherProtection: 'వాతావరణ రక్షణ చర్యలను జోడించండి',
    runAnalysis: 'విశ్లేషణను అమలు చేయండి',
    analyzing: 'విశ్లేషిస్తోంది...',
    
    // Results
    analysisResults: 'విశ్లేషణ ఫలితాలు',
    beforeVsAfter: 'ముందు vs తర్వాత పోలిక',
    impactAnalysis: 'ప్రభావ విశ్లేషణ',
    recommendations: 'సిఫార్సులు',
    
    // Common
    search: 'వెతకండి',
    filter: 'ఫిల్టర్',
    export: 'ఎగుమతి',
    save: 'సేవ్',
    cancel: 'రద్దు',
    submit: 'సమర్పించండి',
    loading: 'లోడ్ అవుతోంది...',
    error: 'లోపం',
    success: 'విజయం',
    warning: 'హెచ్చరిక',
    info: 'సమాచారం',
    
    // New Features
    weatherForecast: 'వాతావరణ పూర్వానుమానం',
    aiAssistant: 'AI సహాయకుడు',
    autoReplan: 'ఆటో-రీప్లాన్',
    patternDetective: 'ప్యాటర్న్ డిటెక్టివ్',
    geoRiskMap: 'భౌగోళిక రిస్క్ మ్యాప్',
    procurementPredictor: 'కొనుగోలు పూర్వానుమానకర్త',
    delayAlarm: 'ఆలస్యం అలారమ్',
    newProjectAnalysis: 'కొత్త ప్రాజెక్ట్ విశ్లేషణ',
    riskLevel: 'రిస్క్ స్థాయి',
    confidenceLevel: 'విశ్వాస స్థాయి',
    delayRisk: 'ఆలస్యం రిస్క్',
    costOverrunRisk: 'ఖర్చు అధికత రిస్క్',
    nextWeek: 'తదుపరి వారం',
    nextMonth: 'తదుపరి నెల',
    nextQuarter: 'తదుపరి త్రైమాసికం',
    low: 'తక్కువ',
    medium: 'మధ్యస్థ',
    high: 'అధిక',
    veryHigh: 'చాలా అధిక',
    critical: 'క్లిష్టమైన'
  }
}

export const getTranslation = (key, language = 'en') => {
  return translations[language]?.[key] || key
}

export const formatCurrency = (amount, language = 'en') => {
  if (language === 'hi') {
    // Hindi number formatting
    return `₹${new Intl.NumberFormat('hi-IN').format(amount)}`
  }
  return `₹${new Intl.NumberFormat('en-IN').format(amount)}`
}
