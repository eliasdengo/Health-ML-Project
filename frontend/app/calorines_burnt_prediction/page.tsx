// app/page.tsx
'use client';

import React, { useState } from 'react';
import { Activity, Thermometer, Heart, User, Ruler, Scale, Clock } from 'lucide-react';

interface PredictionData {
  Gender: number;
  Age: number;
  Height: number;
  Weight: number;
  Duration: number;
  Heart_Rate: number;
  Body_Temp: number;
}

interface ApiResponse {
  calories_burnt?: number;
  prediction?: number;
  error?: string;
}

export default function HomePage() {
  const [formData, setFormData] = useState<PredictionData>({
    Gender: 1,
    Age: 68,
    Height: 190.0,
    Weight: 94.0,
    Duration: 29.0,
    Heart_Rate: 105.0,
    Body_Temp: 40.8
  });

  const [prediction, setPrediction] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'Gender' ? parseInt(value) : parseFloat(value) || 0
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const response = await fetch('http://localhost:8000/calorie-predict', {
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

      // Handle both response formats
      const predictedCalories = data.calories_burnt || data.prediction;
      if (predictedCalories !== undefined) {
        setPrediction(predictedCalories);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      Gender: 1,
      Age: 68,
      Height: 190.0,
      Weight: 94.0,
      Duration: 29.0,
      Heart_Rate: 105.0,
      Body_Temp: 40.8
    });
    setPrediction(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Activity className="w-10 h-10 text-green-600" />
            <h1 className="text-4xl font-bold text-gray-800">Calorie Burn Predictor</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Predict calories burnt during exercise based on your biometrics
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <User className="w-6 h-6" />
              Enter Your Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Gender */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">Gender</label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="Gender"
                      value="1"
                      checked={formData.Gender === 1}
                      onChange={handleChange}
                      className="h-5 w-5 text-green-600"
                    />
                    <span className="text-gray-700">Male</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="Gender"
                      value="0"
                      checked={formData.Gender === 0}
                      onChange={handleChange}
                      className="h-5 w-5 text-green-600"
                    />
                    <span className="text-gray-700">Female</span>
                  </label>
                </div>
              </div>

              {/* Age */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age (years)
                </label>
                <input
                  type="number"
                  name="Age"
                  value={formData.Age}
                  onChange={handleChange}
                  min="1"
                  max="120"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Height and Weight */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Ruler className="w-4 h-4" />
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    name="Height"
                    value={formData.Height}
                    onChange={handleChange}
                    step="0.1"
                    min="50"
                    max="250"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Scale className="w-4 h-4" />
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    name="Weight"
                    value={formData.Weight}
                    onChange={handleChange}
                    step="0.1"
                    min="20"
                    max="300"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Exercise Duration (minutes)
                </label>
                <input
                  type="number"
                  name="Duration"
                  value={formData.Duration}
                  onChange={handleChange}
                  step="0.1"
                  min="1"
                  max="300"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Heart Rate and Body Temp */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    Heart Rate (bpm)
                  </label>
                  <input
                    type="number"
                    name="Heart_Rate"
                    value={formData.Heart_Rate}
                    onChange={handleChange}
                    step="0.1"
                    min="40"
                    max="200"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Thermometer className="w-4 h-4" />
                    Body Temperature (°C)
                  </label>
                  <input
                    type="number"
                    name="Body_Temp"
                    value={formData.Body_Temp}
                    onChange={handleChange}
                    step="0.1"
                    min="35"
                    max="42"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Predicting...
                    </span>
                  ) : (
                    'Predict Calories Burnt'
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* Results Section */}
          <div className="space-y-8">
            {/* Prediction Display */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Predicted Calories Burnt</h3>
              
              {prediction !== null ? (
                <div className="text-center">
                  <div className="text-7xl font-bold mb-4">{prediction.toFixed(1)}</div>
                  <div className="text-2xl font-semibold mb-6">calories</div>
                  <div className="text-green-100">
                    Based on your biometric data and exercise duration
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Activity className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-xl text-green-100">
                    Enter your details and click predict to see your calorie burn estimation
                  </p>
                </div>
              )}
            </div>

            {/* User Summary */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Your Input Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Gender</div>
                  <div className="font-semibold">{formData.Gender === 1 ? 'Male' : 'Female'}</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Age</div>
                  <div className="font-semibold">{formData.Age} years</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Height</div>
                  <div className="font-semibold">{formData.Height} cm</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Weight</div>
                  <div className="font-semibold">{formData.Weight} kg</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Duration</div>
                  <div className="font-semibold">{formData.Duration} min</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Heart Rate</div>
                  <div className="font-semibold">{formData.Heart_Rate} bpm</div>
                </div>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-red-700">
                  <div className="w-5 h-5">⚠️</div>
                  <span className="font-semibold">Error</span>
                </div>
                <p className="text-red-600 mt-1">{error}</p>
              </div>
            )}

            {/* Information */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-800 mb-3">How It Works</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• The model predicts calories burnt based on exercise parameters</li>
                <li>• Ensure all fields are filled accurately for best results</li>
                <li>• Heart rate and body temperature should be measured during exercise</li>
                <li>• Results are estimates and may vary based on individual factors</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Calorie Prediction System • Data is processed locally</p>
        </footer>
      </div>
    </div>
  );
}