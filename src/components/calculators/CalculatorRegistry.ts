import type React from 'react';
import MortgageCalculator from './MortgageCalculator';
import AutoLoanCalculator from './AutoLoanCalculator';

export const CalculatorRegistry: Record<string, React.ComponentType<any>> = {
  'mortgage': MortgageCalculator,
  'auto-loan': AutoLoanCalculator,
};
