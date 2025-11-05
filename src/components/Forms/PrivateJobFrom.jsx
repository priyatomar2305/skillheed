import React, { useState } from 'react'

export const PrivateJobFrom = () => {
    const [gender, setGender] = useState('Female');
    const [ageRange, setAgeRange] = useState({ min: 14, max: 56 });
    const [currentStep, setCurrentStep] = useState(1); 

    const steps = [
      { title: 'Campaign settings' },
      { title: 'Asset group' },
      { title: 'Confirmation' },
    ];
    return (
        <div>
            <div className="flex items-center justify-center space-x-6">
                {steps.map((step, index) => {
                    const isCompleted = index < currentStep;
                    const isActive = index === currentStep;

                    return (
                        <div key={index} className="flex items-center space-x-2">
                            <div
                                className={`w-8 h-8 flex items-center justify-center rounded-full font-semibold cursor-pointer
                ${isCompleted ? 'bg-green-500 text-white' :
                                        isActive ? 'border-2 border-blue-500 text-blue-500' :
                                            'bg-gray-300 text-gray-500'}
              `}
                                onClick={() => setCurrentStep(index)}
                            >
                                {isCompleted ? '✔' : index + 1}
                            </div>

                            <span
                                className={`text-sm ${isActive ? 'font-semibold text-black' :
                                    isCompleted ? 'text-gray-700' :
                                        'text-gray-400'}
              `}
                            >
                                {step.title}
                            </span>

                            {index < steps.length - 1 && (
                                <div className="w-12 h-px bg-gray-300"></div>
                            )}
                        </div>
                    );
                })}
            </div>
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="w-full max-w-4xl bg-white shadow-md rounded-lg p-6">
                    <div className="flex items-center space-x-2 text-gray-600 text-sm">
                        <span className="text-green-600 font-medium">✓ Campaign settings</span>
                        <span>{'>'}</span>
                        <span className="font-medium text-blue-600">2 Asset group</span>
                        <span>{'>'}</span>
                        <span className="text-gray-400">3 Confirmation</span>
                    </div>

                    <h2 className="text-2xl font-semibold mt-6">Asset group</h2>

                    <div className="mt-4 border border-gray-200 rounded-lg">
                        <div className="p-4 border-b">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="radio" checked className="form-radio text-blue-600" />
                                <span className="text-lg font-medium">My first asset group</span>
                            </label>
                        </div>

                        <div className="p-4 space-y-4">
                            {/* Asset Group Name */}
                            <div>
                                <label className="text-sm font-medium text-gray-600">Asset group name</label>
                                <p className="text-xs text-gray-400">Some instructions lorem ipsum is simply dummy text of printing.</p>
                                <input
                                    type="text"
                                    value="My first asset group"
                                    className="mt-2 w-full border border-gray-300 rounded-md p-2"
                                />
                            </div>

                            {/* Segments */}
                            <div>
                                <label className="text-sm font-medium text-gray-600">Segments</label>
                                <p className="text-xs text-gray-400">Some instructions lorem ipsum is simply dummy text of printing.</p>

                                <div className="mt-2 space-y-2">
                                    {['Categories', 'Margin', 'Recently added', 'Cash cows', 'Highest conversions'].map((segment) => (
                                        <div
                                            key={segment}
                                            className="flex items-center justify-between border border-gray-300 rounded-md p-2"
                                        >
                                            <span>{segment}</span>
                                            <button className="text-white bg-blue-600 px-4 py-1 rounded-md">Enable</button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Demographics */}
                            <div>
                                <label className="text-sm font-medium text-gray-600">Demographics</label>
                                <p className="text-xs text-gray-400">Some instructions lorem ipsum is simply dummy text of printing.</p>

                                {/* Gender */}
                                <div className="mt-2">
                                    <span className="text-sm font-medium text-gray-600">Gender</span>
                                    <div className="mt-2 flex space-x-2">
                                        {['Female', 'Male', 'Other'].map((option) => (
                                            <button
                                                key={option}
                                                className={`px-4 py-2 border rounded-md ${gender === option ? 'bg-blue-600 text-white' : 'bg-white border-gray-300'
                                                    }`}
                                                onClick={() => setGender(option)}
                                            >
                                                {option}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Age */}
                                <div className="mt-4">
                                    <span className="text-sm font-medium text-gray-600">Age</span>
                                    <div className="mt-2 flex items-center space-x-2">
                                        <select
                                            value={ageRange.min}
                                            onChange={(e) => setAgeRange({ ...ageRange, min: e.target.value })}
                                            className="border border-gray-300 rounded-md p-2"
                                        >
                                            {Array.from({ length: 100 }, (_, i) => (
                                                <option key={i} value={i + 1}>
                                                    {i + 1}
                                                </option>
                                            ))}
                                        </select>
                                        <span>-</span>
                                        <select
                                            value={ageRange.max}
                                            onChange={(e) => setAgeRange({ ...ageRange, max: e.target.value })}
                                            className="border border-gray-300 rounded-md p-2"
                                        >
                                            {Array.from({ length: 100 }, (_, i) => (
                                                <option key={i} value={i + 1}>
                                                    {i + 1}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Buttons */}
                    <div className="mt-6 flex items-center justify-between border-t pt-4">
                        <span className="text-xs text-gray-400 flex items-center space-x-1">
                            <span className="text-green-600">●</span>
                            <span>Saved just now</span>
                        </span>

                        <div className="space-x-2">
                            <button className="text-gray-500">Cancel</button>
                            <button className="bg-gray-300 text-gray-500 px-4 py-2 rounded-md cursor-not-allowed">
                                Continue
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}