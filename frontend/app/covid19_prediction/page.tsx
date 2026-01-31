'use client'

import React, { useState } from 'react'

interface PredictionData {
  breathing_problem: number
  fever: number
  dry_cough: number
  sore_throat: number
  running_nose: number
  asthma: number
  chronic_lung_disease: number
  headache: number
  heart_disease: number
  diabetes: number
  hyper_tension: number
  fatigue: number
  gastrointestinal: number
  abroad_travel: number
  contact_with_covid_patient: number
  attended_large_gathering: number
  visited_public_exposed_places: number
  family_working_in_public_exposed_places: number
  wearing_masks: number
  sanitization_from_market: number
}

interface PredictionResponse {
  prediction: number
  probability: number
  risk_level: string
  symptoms_score: number
}

const Covid19PredictionPage = () => {
  const [formData, setFormData] = useState<PredictionData>({
    breathing_problem: 0,
    fever: 0,
    dry_cough: 0,
    sore_throat: 0,
    running_nose: 0,
    asthma: 0,
    chronic_lung_disease: 0,
    headache: 0,
    heart_disease: 0,
    diabetes: 0,
    hyper_tension: 0,
    fatigue: 0,
    gastrointestinal: 0,
    abroad_travel: 0,
    contact_with_covid_patient: 0,
    attended_large_gathering: 0,
    visited_public_exposed_places: 0,
    family_working_in_public_exposed_places: 0,
    wearing_masks: 0,
    sanitization_from_market: 0
  })

  const [prediction, setPrediction] = useState<PredictionResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // All symptoms with categories
  const symptomCategories = [
    {
      title: "Primary Symptoms",
      color: "red",
      items: [
        { id: 'breathing_problem', label: 'Breathing Problem' },
        { id: 'fever', label: 'Fever' },
        { id: 'dry_cough', label: 'Dry Cough' },
        { id: 'sore_throat', label: 'Sore Throat' },
        { id: 'running_nose', label: 'Running Nose' },
        { id: 'headache', label: 'Headache' },
        { id: 'fatigue', label: 'Fatigue' },
        { id: 'gastrointestinal', label: 'Gastrointestinal Issues' },
      ]
    },
    {
      title: "Pre-existing Conditions",
      color: "yellow",
      items: [
        { id: 'asthma', label: 'Asthma' },
        { id: 'chronic_lung_disease', label: 'Chronic Lung Disease' },
        { id: 'heart_disease', label: 'Heart Disease' },
        { id: 'diabetes', label: 'Diabetes' },
        { id: 'hyper_tension', label: 'Hypertension' },
      ]
    },
    {
      title: "Exposure Factors",
      color: "purple",
      items: [
        { id: 'abroad_travel', label: 'Recent Abroad Travel' },
        { id: 'contact_with_covid_patient', label: 'Contact with COVID Patient' },
        { id: 'attended_large_gathering', label: 'Attended Large Gathering' },
        { id: 'visited_public_exposed_places', label: 'Visited Public Exposed Places' },
        { id: 'family_working_in_public_exposed_places', label: 'Family in Public Exposed Places' },
      ]
    },
    {
      title: "Safety Precautions (Select if practiced)",
      color: "green",
      items: [
        { id: 'wearing_masks', label: 'Regularly Wearing Masks' },
        { id: 'sanitization_from_market', label: 'Sanitization from Market' },
      ]
    }
  ]

  const handleToggle = (name: keyof PredictionData) => {
    setFormData(prev => ({
      ...prev,
      [name]: prev[name] === 1 ? 0 : 1
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setPrediction(null)

    try {
      const response = await fetch('http://localhost:8000/covid19-predict', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      setPrediction(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while connecting to the API')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      breathing_problem: 0,
      fever: 0,
      dry_cough: 0,
      sore_throat: 0,
      running_nose: 0,
      asthma: 0,
      chronic_lung_disease: 0,
      headache: 0,
      heart_disease: 0,
      diabetes: 0,
      hyper_tension: 0,
      fatigue: 0,
      gastrointestinal: 0,
      abroad_travel: 0,
      contact_with_covid_patient: 0,
      attended_large_gathering: 0,
      visited_public_exposed_places: 0,
      family_working_in_public_exposed_places: 0,
      wearing_masks: 0,
      sanitization_from_market: 0
    })
    setPrediction(null)
    setError(null)
  }

  // Function to test with all symptoms
  const loadAllSymptoms = () => {
    setFormData({
      breathing_problem: 1,
      fever: 1,
      dry_cough: 1,
      sore_throat: 1,
      running_nose: 1,
      asthma: 1,
      chronic_lung_disease: 1,
      headache: 1,
      heart_disease: 1,
      diabetes: 1,
      hyper_tension: 1,
      fatigue: 1,
      gastrointestinal: 1,
      abroad_travel: 1,
      contact_with_covid_patient: 1,
      attended_large_gathering: 1,
      visited_public_exposed_places: 1,
      family_working_in_public_exposed_places: 1,
      wearing_masks: 1,
      sanitization_from_market: 1
    })
  }

  // Function to test with typical COVID symptoms
  const loadTypicalSymptoms = () => {
    setFormData({
      breathing_problem: 1,
      fever: 1,
      dry_cough: 1,
      sore_throat: 0,
      running_nose: 0,
      asthma: 0,
      chronic_lung_disease: 0,
      headache: 1,
      heart_disease: 0,
      diabetes: 0,
      hyper_tension: 0,
      fatigue: 1,
      gastrointestinal: 0,
      abroad_travel: 0,
      contact_with_covid_patient: 1,
      attended_large_gathering: 1,
      visited_public_exposed_places: 1,
      family_working_in_public_exposed_places: 0,
      wearing_masks: 0,
      sanitization_from_market: 0
    })
  }

  // Function to test with no symptoms
  const loadNoSymptoms = () => {
    setFormData({
      breathing_problem: 0,
      fever: 0,
      dry_cough: 0,
      sore_throat: 0,
      running_nose: 0,
      asthma: 0,
      chronic_lung_disease: 0,
      headache: 0,
      heart_disease: 0,
      diabetes: 0,
      hyper_tension: 0,
      fatigue: 0,
      gastrointestinal: 0,
      abroad_travel: 0,
      contact_with_covid_patient: 0,
      attended_large_gathering: 0,
      visited_public_exposed_places: 0,
      family_working_in_public_exposed_places: 0,
      wearing_masks: 1,
      sanitization_from_market: 1
    })
  }

  // Calculate statistics
  const totalSymptoms = Object.values(formData).filter(value => value === 1).length
  const riskFactors = Object.entries(formData)
    .filter(([key, value]) => !['wearing_masks', 'sanitization_from_market'].includes(key) && value === 1)
    .length
  const precautionsTaken = Object.entries(formData)
    .filter(([key, value]) => ['wearing_masks', 'sanitization_from_market'].includes(key) && value === 1)
    .length

  const getColorClass = (color: string) => {
    switch(color) {
      case 'red': return 'bg-red-500';
      case 'yellow': return 'bg-yellow-500';
      case 'purple': return 'bg-purple-500';
      case 'green': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  }

  const getToggleColor = (color: string, isActive: boolean) => {
    if (!isActive) return 'bg-gray-300'
    switch(color) {
      case 'red': return 'bg-red-500';
      case 'yellow': return 'bg-yellow-500';
      case 'purple': return 'bg-purple-500';
      case 'green': return 'bg-green-500';
      default: return 'bg-blue-500';
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            COVID-19 Risk Assessment System
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Machine learning-based COVID-19 risk prediction. Select symptoms and risk factors below.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                Symptoms & Risk Factors
              </h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={loadAllSymptoms}
                  className="px-3 py-1.5 text-xs bg-red-100 text-red-700 font-medium rounded-lg hover:bg-red-200 transition-colors duration-200"
                >
                  All Symptoms
                </button>
                <button
                  type="button"
                  onClick={loadTypicalSymptoms}
                  className="px-3 py-1.5 text-xs bg-yellow-100 text-yellow-700 font-medium rounded-lg hover:bg-yellow-200 transition-colors duration-200"
                >
                  Typical COVID
                </button>
                <button
                  type="button"
                  onClick={loadNoSymptoms}
                  className="px-3 py-1.5 text-xs bg-green-100 text-green-700 font-medium rounded-lg hover:bg-green-200 transition-colors duration-200"
                >
                  No Symptoms
                </button>
              </div>
            </div>

            {/* Stats Summary */}
            <div className="mb-6 grid grid-cols-3 gap-3">
              <div className="bg-blue-50 p-3 rounded-lg text-center">
                <div className="text-lg font-bold text-blue-600">{totalSymptoms}</div>
                <div className="text-xs text-blue-700">Total Selected</div>
              </div>
              <div className="bg-red-50 p-3 rounded-lg text-center">
                <div className="text-lg font-bold text-red-600">{riskFactors}</div>
                <div className="text-xs text-red-700">Risk Factors</div>
              </div>
              <div className="bg-green-50 p-3 rounded-lg text-center">
                <div className="text-lg font-bold text-green-600">{precautionsTaken}</div>
                <div className="text-xs text-green-700">Precautions</div>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {symptomCategories.map((category, index) => (
                <div key={index} className="mb-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${getColorClass(category.color)}`}></div>
                    {category.title}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {category.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                        <span className="font-medium text-gray-700">{item.label}</span>
                        <button
                          type="button"
                          onClick={() => handleToggle(item.id as keyof PredictionData)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${getToggleColor(category.color, formData[item.id as keyof PredictionData] === 1)}`}
                        >
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData[item.id as keyof PredictionData] === 1 ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </>
                  ) : 'Predict COVID-19 Risk'}
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Clear All
                </button>
              </div>
            </form>

            {/* API Details */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-medium text-gray-700 mb-3">API Details</h3>
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-gray-500">Endpoint:</span>
                  <code className="ml-2 text-sm bg-gray-100 px-2 py-1 rounded">POST http://localhost:8000/covid19-predict</code>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Headers:</span>
                  <div className="mt-1 text-sm">
                    <code className="bg-gray-100 px-2 py-1 rounded">accept: application/json</code>
                    <code className="ml-2 bg-gray-100 px-2 py-1 rounded">Content-Type: application/json</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="space-y-8">
            {/* Prediction Result */}
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Live API Response
              </h2>

              {error ? (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="text-red-700 font-medium">Connection Error</span>
                  </div>
                  <p className="mt-2 text-red-600">{error}</p>
                  <p className="mt-2 text-sm text-red-500">
                    Make sure your backend server is running at http://localhost:8000
                  </p>
                </div>
              ) : prediction ? (
                <div className="space-y-6">
                  {/* Status Card */}
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-green-700 font-medium">API Response Received Successfully</span>
                    </div>
                    <p className="mt-2 text-sm text-green-600">
                      Status: 200 OK • Response time: {new Date().toLocaleTimeString()}
                    </p>
                  </div>

                  {/* Raw JSON Response */}
                  <div>
                    <h4 className="font-medium text-gray-700 mb-3">Raw JSON Response</h4>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm font-mono whitespace-pre-wrap">
                        {JSON.stringify(prediction, null, 2)}
                      </pre>
                    </div>
                  </div>

                  {/* Formatted Results */}
                  <div>
                    <h4 className="font-medium text-gray-700 mb-3">Prediction Results</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className={`p-4 rounded-lg ${prediction.prediction === 1 ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
                        <div className="text-sm font-medium text-gray-600">Prediction</div>
                        <div className={`text-2xl font-bold ${prediction.prediction === 1 ? 'text-red-600' : 'text-green-600'}`}>
                          {prediction.prediction === 1 ? 'HIGH RISK' : 'LOW RISK'}
                        </div>
                      </div>
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="text-sm font-medium text-gray-600">Probability</div>
                        <div className="text-2xl font-bold text-blue-600">
                          {(prediction.probability * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>

                    {/* Risk Level */}
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium text-gray-600">Risk Level</div>
                          <div className="text-xl font-bold text-gray-800">{prediction.risk_level}</div>
                        </div>
                        <div className={`px-3 py-1 rounded-full ${prediction.risk_level === 'HIGH RISK' ? 'bg-red-100 text-red-800' : prediction.risk_level === 'MEDIUM RISK' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                          {prediction.risk_level === 'HIGH RISK' ? '⚠️ High Alert' : 
                           prediction.risk_level === 'MEDIUM RISK' ? '⚠️ Caution' : '✅ Low Risk'}
                        </div>
                      </div>
                    </div>

                    {/* Symptoms Score */}
                    <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="text-sm font-medium text-gray-600">Symptoms Score</div>
                      <div className="flex items-center mt-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(prediction.symptoms_score * 10, 100)}%` }}
                          ></div>
                        </div>
                        <div className="ml-4 text-xl font-bold text-purple-600">{prediction.symptoms_score}</div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                      <div className="text-sm font-medium text-gray-600 mb-2">Recommendations</div>
                      <ul className="space-y-2 text-sm text-gray-700">
                        {prediction.risk_level === 'HIGH RISK' && (
                          <>
                            <li className="flex items-start">
                              <span className="text-red-500 mr-2">⚠️</span>
                              <span>Seek immediate medical attention</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-red-500 mr-2">🏥</span>
                              <span>Get tested for COVID-19 immediately</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-red-500 mr-2">🚨</span>
                              <span>Isolate yourself and inform close contacts</span>
                            </li>
                          </>
                        )}
                        {prediction.risk_level === 'MEDIUM RISK' && (
                          <>
                            <li className="flex items-start">
                              <span className="text-yellow-500 mr-2">📞</span>
                              <span>Consult with a healthcare provider</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-yellow-500 mr-2">🧪</span>
                              <span>Consider getting tested</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-yellow-500 mr-2">🏠</span>
                              <span>Self-monitor and limit social interactions</span>
                            </li>
                          </>
                        )}
                        {prediction.risk_level === 'LOW RISK' && (
                          <>
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">✅</span>
                              <span>Continue practicing safety measures</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">😷</span>
                              <span>Wear masks in crowded places</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">🧼</span>
                              <span>Maintain good hygiene practices</span>
                            </li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                    <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">
                    No Prediction Yet
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Select symptoms and click Predict COVID-19 Risk to get real API response
                  </p>
                  <p className="text-sm text-gray-400">
                    Your data will be sent to: http://localhost:8000/covid19-predict
                  </p>
                </div>
              )}
            </div>

            {/* API Test Console */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-medium text-gray-700 mb-4">API Test Console</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Request Payload</span>
                    <button
                      onClick={() => navigator.clipboard.writeText(JSON.stringify(formData, null, 2))}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      Copy JSON
                    </button>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <pre className="text-sm text-gray-800 overflow-x-auto font-mono">
                      {JSON.stringify(formData, null, 2)}
                    </pre>
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  <div className="flex items-center mb-2">
                    <div className={`w-3 h-3 rounded-full mr-2 ${loading ? 'bg-yellow-500 animate-pulse' : prediction ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span>
                      {loading ? 'Calling API...' : prediction ? 'Last call successful' : 'Ready to make API call'}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    API endpoint: POST http://localhost:8000/covid19-predict
                  </div>
                </div>

                {/* Test Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={loadTypicalSymptoms}
                    className="px-3 py-2 text-xs bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-lg transition-colors"
                  >
                    Typical Case
                  </button>
                  <button
                    onClick={loadNoSymptoms}
                    className="px-3 py-2 text-xs bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors"
                  >
                    Safe Case
                  </button>
                  <button
                    onClick={loadAllSymptoms}
                    className="px-3 py-2 text-xs bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                  >
                    All Symptoms
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Covid19PredictionPage