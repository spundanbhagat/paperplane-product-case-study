'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepNames: string[];
  onStepClick?: (step: number) => void;
}

export default function StepIndicator({ currentStep, totalSteps, stepNames, onStepClick }: StepIndicatorProps) {
  const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto mb-8 px-4">
      {/* Progress Bar Track */}
      <div className="relative flex items-center justify-between mb-4">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-stone-200 -translate-y-1/2 -z-0 rounded-full">
          <div
            className="h-full bg-sage-600 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((stepNumber) => {
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          const isClickable = onStepClick && stepNumber < currentStep;

          return (
            <button
              key={stepNumber}
              disabled={!isClickable}
              onClick={() => isClickable && onStepClick(stepNumber)}
              className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                isCompleted
                  ? 'bg-sage-600 text-white hover:bg-sage-700 shadow-sm cursor-pointer'
                  : isCurrent
                  ? 'bg-stone-900 text-white ring-4 ring-sage-100 shadow-md scale-110'
                  : 'bg-paper-50 border-2 border-stone-300 text-stone-400 cursor-not-allowed'
              }`}
              title={stepNames[stepNumber - 1]}
            >
              {isCompleted ? <Check className="w-4 h-4" /> : stepNumber}
            </button>
          );
        })}
      </div>

      {/* Step Label */}
      <div className="flex items-center justify-between text-xs text-stone-500 font-medium">
        <span>Step {currentStep} of {totalSteps}</span>
        <span className="font-semibold text-stone-800">{stepNames[currentStep - 1]}</span>
      </div>
    </div>
  );
}
