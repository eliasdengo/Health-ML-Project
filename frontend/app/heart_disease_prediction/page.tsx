// app/page.tsx
'use client';

import React, { useState } from 'react';
import { Heart, Activity, Thermometer, User, AlertCircle, Stethoscope, TrendingDown, Brain, Droplets, Activity as HeartActivity } from 'lucide-react';

interface PredictionData {
  age: number;
  sex: number;
  cp: number;
  trestbps: number;
  chol: number;
  fbs: number;
  restecg: number;
  thalach: number;
  exang: number;
  oldpeak: number;
  slope: number;
  ca: number;
  thal: number;
}

interface ApiResponse {
  prediction?: number;
  probability?: number;
  risk_level?: string;
  message?: string;
  error?: string;
}

export default function HeartDiseasePredictionPage() {
  const [formData, setFormData] = useState<PredictionData>({
    age: 20,
    sex: 1,
    cp: 3,
    trestbps: 90,
    chol: 100,
    fbs: 1,
    restecg: 2,
    thalach: 60,
    exang: 1,
    oldpeak: 10,
    slope: 2,
    ca: 4,
    thal: 3
  });

  const [prediction, setPrediction] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chestPainOptions = [
    { value: 0, label: 'Typical Angina', description: 'Chest pain related to decreased blood supply to the heart' },
    { value: 1, label: 'Atypical Angina', description: 'Chest pain not meeting typical angina criteria' },
    { value: 2, label: 'Non-anginal Pain', description: 'Chest pain not caused by heart disease' },
    { value: 3, label: 'Asymptomatic', description: 'No chest pain experienced' }
  ];

  const ecgOptions = [
    { value: 0, label: 'Normal', description: 'Normal electrocardiogram' },
    { value: 1, label: 'ST-T Abnormality', description: 'Abnormal ST-T wave' },
    { value: 2, label: 'LV Hypertrophy', description: 'Left ventricular hypertrophy' }
  ];

  const slopeOptions = [
    { value: 0, label: 'Upsloping', description: 'Upsloping ST segment' },
    { value: 1, label: 'Flat', description: 'Flat ST segment' },
    { value: 2, label: 'Downsloping', description: 'Downsloping ST segment' }
  ];

  const thalOptions = [
    { value: 1, label: 'Normal', description: 'Normal blood flow' },
    { value: 2, label: 'Fixed Defect', description: 'Fixed perfusion defect' },
    { value: 3, label: 'Reversible Defect', description: 'Reversible perfusion defect' }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'sex' || name === 'fbs' || name === 'exang' || name === 'ca' 
        ? parseInt(value) 
        : parseFloat(value) || 0
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const response = await fetch('http://localhost:8000/heart-disease-predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data: ApiResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get prediction');
      }

      setPrediction(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      age: 20,
      sex: 1,
      cp: 3,
      trestbps: 90,
      chol: 100,
      fbs: 1,
      restecg: 2,
      thalach: 60,
      exang: 1,
      oldpeak: 10,
      slope: 2,
      ca: 4,
      thal: 3
    });
    setPrediction(null);
    setError(null);
  };

  const getRiskLevelColor = (risk: string) => {
    switch (risk?.toLowerCase()) {
      case 'low': return 'text-green-600 bg-green-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'high': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getPredictionResult = () => {
    if (!prediction) return null;
    
    const hasDisease = prediction.prediction === 1;
    const riskLevel = prediction.risk_level || (hasDisease ? 'High' : 'Low');
    const probability = prediction.probability || 0;
    
    return {
      hasDisease,
      riskLevel,
      probability: Math.round(probability * 100),
      message: prediction.message || 
        (hasDisease 
          ? 'Further medical evaluation is recommended.' 
          : 'No significant heart disease detected based on the provided parameters.')
    };
  };

  const result = getPredictionResult();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-12 h-12 text-red-600 animate-pulse" />
            <h1 className="text-4xl font-bold text-gray-800">Heart Disease Risk Assessment</h1>
          </div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Evaluate your risk of heart disease based on clinical parameters and biometric data
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section - 2 columns */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Stethoscope className="w-6 h-6 text-red-600" />
              Patient Clinical Data
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* First Row: Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Age (years)
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    min="1"
                    max="120"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sex
                  </label>
                  <select
                    name="sex"
                    value={formData.sex}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value={1}>Male</option>
                    <option value={0}>Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Chest Pain Type
                  </label>
                  <select
                    name="cp"
                    value={formData.cp}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    {chestPainOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Second Row: Blood Pressure & Cholesterol */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Resting BP (mm Hg)
                  </label>
                  <input
                    type="number"
                    name="trestbps"
                    value={formData.trestbps}
                    onChange={handleChange}
                    min="80"
                    max="200"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Normal: 120/80 mm Hg</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Droplets className="w-4 h-4" />
                    Cholesterol (mg/dl)
                  </label>
                  <input
                    type="number"
                    name="chol"
                    value={formData.chol}
                    onChange={handleChange}
                    min="100"
                    max="600"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Desirable: {'<'} 200 mg/dl</p>
                </div>
              </div>

              {/* Third Row: Heart & Exercise Data */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fasting Blood Sugar {'>'} 120
                  </label>
                  <select
                    name="fbs"
                    value={formData.fbs}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value={1}>True</option>
                    <option value={0}>False</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Resting ECG
                  </label>
                  <select
                    name="restecg"
                    value={formData.restecg}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    {ecgOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <HeartActivity className="w-4 h-4" />
                    Max Heart Rate
                  </label>
                  <input
                    type="number"
                    name="thalach"
                    value={formData.thalach}
                    onChange={handleChange}
                    min="60"
                    max="220"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Fourth Row: Exercise & ST Data */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Exercise Angina
                  </label>
                  <select
                    name="exang"
                    value={formData.exang}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value={1}>Yes</option>
                    <option value={0}>No</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ST Depression (oldpeak)
                  </label>
                  <input
                    type="number"
                    name="oldpeak"
                    value={formData.oldpeak}
                    onChange={handleChange}
                    step="0.1"
                    min="0"
                    max="10"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ST Slope
                  </label>
                  <select
                    name="slope"
                    value={formData.slope}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    {slopeOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Fifth Row: Advanced Data */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Major Vessels (0-3)
                  </label>
                  <select
                    name="ca"
                    value={formData.ca}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value={0}>0 vessels</option>
                    <option value={1}>1 vessel</option>
                    <option value={2}>2 vessels</option>
                    <option value={3}>3 vessels</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Thalassemia
                  </label>
                  <select
                    name="thal"
                    value={formData.thal}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    {thalOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-6 border-t">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-red-600 to-pink-600 text-white py-4 px-6 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Analyzing Risk...
                    </span>
                  ) : (
                    'Assess Heart Disease Risk'
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-8 py-4 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  Reset Form
                </button>
              </div>
            </form>
          </div>

          {/* Results Section - 1 column */}
          <div className="space-y-8">
            {/* Prediction Display */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl shadow-xl p-8 border border-red-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Heart className="w-6 h-6 text-red-600" />
                Risk Assessment Result
              </h3>
              
              {result ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full mb-4 ${result.hasDisease ? 'bg-red-100' : 'bg-green-100'}`}>
                      <Heart className={`w-16 h-16 ${result.hasDisease ? 'text-red-600' : 'text-green-600'}`} />
                    </div>
                    
                    <div className={`text-4xl font-bold mb-2 ${result.hasDisease ? 'text-red-600' : 'text-green-600'}`}>
                      {result.hasDisease ? 'AT RISK' : 'LOW RISK'}
                    </div>
                    
                    <div className={`inline-block px-4 py-2 rounded-full font-semibold ${getRiskLevelColor(result.riskLevel)}`}>
                      {result.riskLevel} Risk Level
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border">
                      <div className="text-sm text-gray-500 mb-1">Risk Probability</div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="w-full bg-gray-200 rounded-full h-4">
                            <div 
                              className={`h-4 rounded-full ${result.hasDisease ? 'bg-red-500' : 'bg-green-500'}`}
                              style={{ width: `${result.probability}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="text-2xl font-bold text-gray-800">
                          {result.probability}%
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                          <div className="font-semibold text-blue-800 mb-1">Recommendation</div>
                          <p className="text-blue-700 text-sm">{result.message}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Brain className="w-20 h-20 mx-auto mb-4 text-gray-300" />
                  <p className="text-xl text-gray-500 font-medium">
                    Fill in the clinical data and click Assess Risk to get your heart disease risk prediction
                  </p>
                </div>
              )}
            </div>

            {/* Parameter Summary */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Parameter Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-500">Age</div>
                  <div className="font-semibold">{formData.age} years</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-500">Sex</div>
                  <div className="font-semibold">{formData.sex === 1 ? 'Male' : 'Female'}</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-500">Blood Pressure</div>
                  <div className="font-semibold">{formData.trestbps} mmHg</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-500">Cholesterol</div>
                  <div className="font-semibold">{formData.chol} mg/dl</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-500">Heart Rate</div>
                  <div className="font-semibold">{formData.thalach} bpm</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-500">Chest Pain</div>
                  <div className="font-semibold">
                    {chestPainOptions.find(opt => opt.value === formData.cp)?.label}
                  </div>
                </div>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-semibold">Error</span>
                </div>
                <p className="text-red-600 mt-1">{error}</p>
              </div>
            )}

            {/* Medical Disclaimer */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <div className="flex items-start gap-2 text-yellow-800">
                <AlertCircle className="w-5 h-5 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">Important Medical Disclaimer</p>
                  <p className="text-yellow-700">
                    This tool provides a risk assessment based on statistical models and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider for any health concerns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200">
          <div className="text-center text-gray-500 text-sm">
            <p>© 2024 Heart Disease Risk Assessment Tool • For educational purposes only</p>
            <p className="mt-1">All medical data is processed locally and securely</p>
          </div>
        </footer>
      </div>
    </div>
  );
}