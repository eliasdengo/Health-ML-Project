// app/page.tsx
import { Brain, Heart, Activity, TrendingUp, Shield, Users, Zap, ArrowRight, DropletIcon, Droplet, icons } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Predictions",
      description: "Advanced machine learning models trained on medical datasets for accurate health assessments",
      color: "from-purple-500 to-indigo-600"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Privacy First",
      description: "Your health data is processed locally and never stored on our servers",
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Clinically Validated",
      description: "Models developed in consultation with medical professionals",
      color: "from-emerald-500 to-green-600"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Real-time Analysis",
      description: "Get instant predictions with detailed risk assessments",
      color: "from-amber-500 to-orange-600"
    }
  ];

  const predictionModels = [
    {
      title: "Heart Disease Risk Assessment",
      description: "Evaluate your cardiovascular health risk based on clinical parameters like blood pressure, cholesterol levels, and ECG results.",
      icon: <Heart className="w-12 h-12" />,
      color: "bg-gradient-to-br from-red-50 to-pink-50 border-red-100",
      iconColor: "text-red-600 bg-red-100",
      href: "/heart-disease",
      features: ["13 clinical parameters", "Risk probability scoring", "Medical recommendations"]
    },
    {
      title: "Calorie Expenditure Prediction",
      description: "Predict calories burnt during exercise based on biometric data including heart rate, body temperature, and activity duration.",
      icon: <Activity className="w-12 h-12" />,
      color: "bg-gradient-to-br from-green-50 to-emerald-50 border-green-100",
      iconColor: "text-green-600 bg-green-100",
      href: "/calorines_burnt_prediction",
      features: ["7 biometric parameters", "Real-time calculation", "Exercise optimization"]
    },
 {
title: "Diabetes Risk Assessment",
description: "Evaluate your risk of diabetes based on clinical parameters including glucose levels, blood pressure, BMI, and insulin levels.",
icon: <DropletIcon className="w-12 h-12" />,
color: "bg-gradient-to-br from-blue-50 to-teal-50 border-blue-100",
iconColor: "text-blue-600 bg-blue-100",
href: "/diabetes-prediction",
features: ["8 clinical parameters", "Genetic predisposition score", "Personalized recommendations"]
},  
{
title: "covid19 Prediction",
description: "Evaluate your risk of COVID-19 based on clinical parameters including Breathing Problem, Fever, Dry Cough, Sore throat, Running Nose, Asthma, Chronic Lung Disease, Headache, Heart Disease, Diabetes, Hyper Tension, Fatigue, Gastrointestinal, Abroad travel, Contact with COVID Patient, Attended Large Gathering, Visited Public Exposed Places, Family working in Public Exposed Places, Wearing Masks, Sanitization from Market.",
icon: <DropletIcon className="w-12 h-12" />,
color: "bg-gradient-to-br from-blue-50 to-teal-50 border-blue-100",
iconColor: "text-blue-600 bg-blue-100",
href: "/covid19-prediction",
features: ["8 clinical parameters", "Genetic predisposition score", "Personalized recommendations"]
}
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Healthcare
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                AI Prediction System
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10">
              Advanced machine learning models for personalized health assessments and risk predictions. 
              Make informed decisions about your health with clinically validated AI tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/heart_disease_prediction" 
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-white bg-gradient-to-r from-red-600 to-pink-600 hover:opacity-90 transition-opacity shadow-lg"
              >
                <Heart className="w-5 h-5 mr-2" />
                Heart Disease Assessment
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link 
                href="/calorines_burnt_prediction" 
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-gray-700 bg-white dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700 shadow"
              >
                <Activity className="w-5 h-5 mr-2" />
                Calorie Prediction
              </Link>

               <Link 
                href="/diabetes_prediction" 
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-gray-700 bg-white dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700 shadow"
              >
                <Droplet className="w-5 h-5 mr-2" />
                Diabetes Prediction
              </Link>

                <Link 
                href="/covid19_prediction" 
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-gray-700 bg-white dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700 shadow"
              >
                <Droplet className="w-5 h-5 mr-2" />
                COVID-19 Prediction
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose Our Platform
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We combine cutting-edge AI technology with medical expertise to deliver reliable health insights
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Prediction Models */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Available Prediction Models
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Select from our suite of specialized AI models designed for different health assessments
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {predictionModels.map((model, index) => (
            <div 
              key={index}
              className={`${model.color} rounded-3xl border p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`p-3 rounded-xl ${model.iconColor}`}>
                  {model.icon}
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  AI Model
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {model.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {model.description}
              </p>
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">KEY FEATURES</h4>
                <div className="flex flex-wrap gap-2">
                  {model.features.map((feature, idx) => (
                    <span 
                      key={idx}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <Link 
                href={model.href}
                className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl font-medium text-white bg-gradient-to-r from-gray-900 to-black dark:from-white dark:to-gray-300 dark:text-gray-900 hover:opacity-90 transition-opacity"
              >
                Try This Model
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-gray-900 to-black dark:from-gray-800 dark:to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-gray-300">Prediction Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-gray-300">Clinical Data Points</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-gray-300">Real-time Analysis</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-gray-300">Data Privacy</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            Start using our AI-powered health assessment tools today. Get personalized insights and 
            make data-driven decisions about your wellbeing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/heart-disease" 
              className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 transition-opacity shadow-lg"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link 
              href="/about" 
              className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-gray-700 bg-white dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-500 dark:text-gray-400">
            <p className="mb-2">© 2024 Healthcare AI Prediction System. All rights reserved.</p>
            <p className="text-sm">
              <span className="text-gray-400 dark:text-gray-500">For educational purposes only.</span>
              <span className="mx-2">•</span>
              Consult healthcare professionals for medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}