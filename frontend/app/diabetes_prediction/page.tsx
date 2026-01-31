'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface PredictionData {
  Pregnancies: number
  Glucose: number
  BloodPressure: number
  SkinThickness: number
  Insulin: number
  BMI: number
  DiabetesPedigreeFunction: number
  Age: number
}

const Page = () => {
  const [formData, setFormData] = useState<PredictionData>({
    Pregnancies: 0,
    Glucose: 0,
    BloodPressure: 0,
    SkinThickness: 0,
    Insulin: 0,
    BMI: 0,
    DiabetesPedigreeFunction: 0,
    Age: 0
  })

  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setPrediction(null)

    try {
      const response = await fetch('http://localhost:8000/diabetes-predict', {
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
      Pregnancies: 0,
      Glucose: 0,
      BloodPressure: 0,
      SkinThickness: 0,
      Insulin: 0,
      BMI: 0,
      DiabetesPedigreeFunction: 0,
      Age: 0
    })
    setPrediction(null)
    setError(null)
  }

  // Function to test with sample data
  const loadSampleData = () => {
    setFormData({
      Pregnancies: 6,
      Glucose: 148,
      BloodPressure: 72,
      SkinThickness: 35,
      Insulin: 0,
      BMI: 33.6,
      DiabetesPedigreeFunction: 0.627,
      Age: 50
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Diabetes Prediction API
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real-time diabetes prediction using machine learning. Enter patient health metrics below.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                Patient Health Metrics
              </h2>
              <button
                type="button"
                onClick={loadSampleData}
                className="px-4 py-2 text-sm bg-blue-100 text-blue-700 font-medium rounded-lg hover:bg-blue-200 transition-colors duration-200"
              >
                Load Sample Data
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Pregnancies
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="Pregnancies"
                    value={formData.Pregnancies}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                  <p className="text-xs text-gray-500">Number of times pregnant</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Glucose
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="Glucose"
                    value={formData.Glucose}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                  <p className="text-xs text-gray-500">Plasma glucose concentration (mg/dL)</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Blood Pressure
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="BloodPressure"
                    value={formData.BloodPressure}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                  <p className="text-xs text-gray-500">Diastolic blood pressure (mm Hg)</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Skin Thickness
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="SkinThickness"
                    value={formData.SkinThickness}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                  <p className="text-xs text-gray-500">Triceps skin fold thickness (mm)</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Insulin
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="Insulin"
                    value={formData.Insulin}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                  <p className="text-xs text-gray-500">2-Hour serum insulin (mu U/ml)</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    BMI
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    name="BMI"
                    value={formData.BMI}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                  <p className="text-xs text-gray-500">Body mass index (weight in kg/(height in m)²)</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Diabetes Pedigree Function
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.001"
                    name="DiabetesPedigreeFunction"
                    value={formData.DiabetesPedigreeFunction}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                  <p className="text-xs text-gray-500">Diabetes likelihood based on family history</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Age
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="Age"
                    value={formData.Age}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                  <p className="text-xs text-gray-500">Age in years</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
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
                      Predicting...
                    </>
                  ) : 'Predict Diabetes Risk'}
                </button>
                
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Clear Form
                </button>
              </div>
            </form>

            {/* API Details */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-medium text-gray-700 mb-3">API Details</h3>
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-gray-500">Endpoint:</span>
                  <code className="ml-2 text-sm bg-gray-100 px-2 py-1 rounded">POST http://localhost:8000/diabetes-predict</code>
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
          </motion.div>

          {/* Right Column - Results */}
          <div className="space-y-8">
            {/* Prediction Result */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
            >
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
                  
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                    <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">
                    No Prediction Yet
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Enter patient data and click Predict Diabetes Risk to get real API response
                  </p>
                  <p className="text-sm text-gray-400">
                    Your data will be sent to: http://localhost:8000/diabetes-predict
                  </p>
                </div>
              )}
            </motion.div>

            {/* API Test Console */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl p-6"
            >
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
                    API endpoint: POST http://localhost:8000/diabetes-predict
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page