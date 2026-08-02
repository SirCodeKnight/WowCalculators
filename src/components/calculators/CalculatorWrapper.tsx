import React, { Suspense, lazy } from 'react';

const BloxFruitsCalculator = lazy(() => import('./BloxFruitsCalculator'));
const MortgageCalculator = lazy(() => import('./MortgageCalculator'));
const AutoLoanCalculator = lazy(() => import('./AutoLoanCalculator'));
const BmiCalculator = lazy(() => import('./BmiCalculator'));
const CalorieCalculator = lazy(() => import('./CalorieCalculator'));
const LoanCalculator = lazy(() => import('./LoanCalculator'));
const PercentageCalculator = lazy(() => import('./PercentageCalculator'));
const AgeCalculator = lazy(() => import('./AgeCalculator'));
const ScientificCalculator = lazy(() => import('./ScientificCalculator'));
const SalaryCalculator = lazy(() => import('./SalaryCalculator'));
const FractionCalculator = lazy(() => import('./FractionCalculator'));
const RandomNumberGenerator = lazy(() => import('./RandomNumberGenerator'));
const BodyFatCalculator = lazy(() => import('./BodyFatCalculator'));
const BmrCalculator = lazy(() => import('./BmrCalculator'));
const InterestCalculator = lazy(() => import('./InterestCalculator'));
const InvestmentCalculator = lazy(() => import('./InvestmentCalculator'));
const DateCalculator = lazy(() => import('./DateCalculator'));
const TimeCalculator = lazy(() => import('./TimeCalculator'));
const GpaCalculator = lazy(() => import('./GpaCalculator'));
const GradeCalculator = lazy(() => import('./GradeCalculator'));
const IdealWeightCalculator = lazy(() => import('./IdealWeightCalculator'));
const PaceCalculator = lazy(() => import('./PaceCalculator'));
const MacrosCalculator = lazy(() => import('./MacrosCalculator'));
const PaymentCalculator = lazy(() => import('./PaymentCalculator'));
const RetirementCalculator = lazy(() => import('./RetirementCalculator'));
const AmortizationCalculator = lazy(() => import('./AmortizationCalculator'));
const InflationCalculator = lazy(() => import('./InflationCalculator'));
const TriangleCalculator = lazy(() => import('./TriangleCalculator'));
const StandardDeviationCalculator = lazy(() => import('./StandardDeviationCalculator'));
const MarginCalculator = lazy(() => import('./MarginCalculator'));
const CompoundInterestCalculator = lazy(() => import('./CompoundInterestCalculator'));
const SalesTaxCalculator = lazy(() => import('./SalesTaxCalculator'));
const FourOhOneKCalculator = lazy(() => import('./FourOhOneKCalculator'));
const PregnancyCalculator = lazy(() => import('./PregnancyCalculator'));
const TdeeCalculator = lazy(() => import('./TdeeCalculator'));
const AreaCalculator = lazy(() => import('./AreaCalculator'));
const VolumeCalculator = lazy(() => import('./VolumeCalculator'));
const QuadraticCalculator = lazy(() => import('./QuadraticCalculator'));
const TipCalculator = lazy(() => import('./TipCalculator'));
const PasswordGenerator = lazy(() => import('./PasswordGenerator'));
const CurrencyCalculator = lazy(() => import('./CurrencyCalculator'));
const IncomeTaxCalculator = lazy(() => import('./IncomeTaxCalculator'));
const HouseAffordabilityCalculator = lazy(() => import('./HouseAffordabilityCalculator'));
const SavingsCalculator = lazy(() => import('./SavingsCalculator'));
const RentCalculator = lazy(() => import('./RentCalculator'));
const OvulationCalculator = lazy(() => import('./OvulationCalculator'));
const BloodPressureCalculator = lazy(() => import('./BloodPressureCalculator'));
const ProteinCalculator = lazy(() => import('./ProteinCalculator'));
const AverageCalculator = lazy(() => import('./AverageCalculator'));
const DistanceCalculator = lazy(() => import('./DistanceCalculator'));

const MolarMassCalculator = lazy(() => import('./MolarMassCalculator'));
const EmpiricalFormulaCalculator = lazy(() => import('./EmpiricalFormulaCalculator'));
const MoleCalculator = lazy(() => import('./MoleCalculator'));
const PercentYieldCalculator = lazy(() => import('./PercentYieldCalculator'));
const PhCalculator = lazy(() => import('./PhCalculator'));
const ElectronConfigurationCalculator = lazy(() => import('./ElectronConfigurationCalculator'));
const HalfLifeCalculator = lazy(() => import('./HalfLifeCalculator'));
const KinematicsCalculator = lazy(() => import('./KinematicsCalculator'));
const ProjectileMotionCalculator = lazy(() => import('./ProjectileMotionCalculator'));
const VelocityCalculator = lazy(() => import('./VelocityCalculator'));
const KineticEnergyCalculator = lazy(() => import('./KineticEnergyCalculator'));
const NewtonsSecondLawCalculator = lazy(() => import('./NewtonsSecondLawCalculator'));
const PotentialEnergyCalculator = lazy(() => import('./PotentialEnergyCalculator'));
const DensityCalculator = lazy(() => import('./DensityCalculator'));
const ScientificNotationCalculator = lazy(() => import('./ScientificNotationCalculator'));
const LogCalculator = lazy(() => import('./LogCalculator'));
const MatrixCalculator = lazy(() => import('./MatrixCalculator'));
const PValueCalculator = lazy(() => import('./PValueCalculator'));
const ZScoreCalculator = lazy(() => import('./ZScoreCalculator'));
const ExponentCalculator = lazy(() => import('./ExponentCalculator'));
const PermutationCombinationCalculator = lazy(() => import('./PermutationCombinationCalculator'));
const ConcreteVolumeCalculator = lazy(() => import('./ConcreteVolumeCalculator'));

const components: Record<string, React.LazyExoticComponent<any>> = {
  'blox-fruits-value-calculator': BloxFruitsCalculator,
  'mortgage-calculator': MortgageCalculator,
  'auto-loan-calculator': AutoLoanCalculator,
  'bmi-calculator': BmiCalculator,
  'calorie-calculator': CalorieCalculator,
  'loan-calculator': LoanCalculator,
  'percentage-calculator': PercentageCalculator,
  'age-calculator': AgeCalculator,
  'scientific-calculator': ScientificCalculator,
  'salary-calculator': SalaryCalculator,
  'fraction-calculator': FractionCalculator,
  'random-number-generator': RandomNumberGenerator,
  'body-fat-calculator': BodyFatCalculator,
  'bmr-calculator': BmrCalculator,
  'interest-calculator': InterestCalculator,
  'investment-calculator': InvestmentCalculator,
  'date-calculator': DateCalculator,
  'time-calculator': TimeCalculator,
  'gpa-calculator': GpaCalculator,
  'grade-calculator': GradeCalculator,
  'ideal-weight-calculator': IdealWeightCalculator,
  'pace-calculator': PaceCalculator,
  'macros-calculator': MacrosCalculator,
  'payment-calculator': PaymentCalculator,
  'retirement-calculator': RetirementCalculator,
  'amortization-calculator': AmortizationCalculator,
  'inflation-calculator': InflationCalculator,
  'triangle-calculator': TriangleCalculator,
  'standard-deviation-calculator': StandardDeviationCalculator,
  'margin-calculator': MarginCalculator,
  'compound-interest-calculator': CompoundInterestCalculator,
  'sales-tax-calculator': SalesTaxCalculator,
  '401k-calculator': FourOhOneKCalculator,
  'pregnancy-calculator': PregnancyCalculator,
  'tdee-calculator': TdeeCalculator,
  'area-calculator': AreaCalculator,
  'volume-calculator': VolumeCalculator,
  'quadratic-formula-calculator': QuadraticCalculator,
  'tip-calculator': TipCalculator,
  'password-generator': PasswordGenerator,
  'currency-calculator': CurrencyCalculator,
  'income-tax-calculator': IncomeTaxCalculator,
  'house-affordability-calculator': HouseAffordabilityCalculator,
  'savings-calculator': SavingsCalculator,
  'rent-calculator': RentCalculator,
  'ovulation-calculator': OvulationCalculator,
  'blood-pressure-calculator': BloodPressureCalculator,
  'protein-calculator': ProteinCalculator,
  'average-calculator': AverageCalculator,
  'distance-calculator': DistanceCalculator,
  'molar-mass-calculator': MolarMassCalculator,
  'empirical-formula-calculator': EmpiricalFormulaCalculator,
  'mole-calculator': MoleCalculator,
  'percent-yield-calculator': PercentYieldCalculator,
  'ph-calculator': PhCalculator,
  'electron-configuration-calculator': ElectronConfigurationCalculator,
  'half-life-calculator': HalfLifeCalculator,
  'kinematics-calculator': KinematicsCalculator,
  'projectile-motion-calculator': ProjectileMotionCalculator,
  'velocity-calculator': VelocityCalculator,
  'kinetic-energy-calculator': KineticEnergyCalculator,
  'newtons-second-law-calculator': NewtonsSecondLawCalculator,
  'potential-energy-calculator': PotentialEnergyCalculator,
  'density-calculator': DensityCalculator,
  'scientific-notation-calculator': ScientificNotationCalculator,
  'log-calculator': LogCalculator,
  'matrix-calculator': MatrixCalculator,
  'p-value-calculator': PValueCalculator,
  'z-score-calculator': ZScoreCalculator,
  'exponent-calculator': ExponentCalculator,
  'permutation-combination-calculator': PermutationCombinationCalculator,
  'concrete-volume-calculator': ConcreteVolumeCalculator,
};


export default function CalculatorWrapper({ slug }: { slug: string }) {
  const Component = components[slug];
  
  if (!Component) {
    return (
      <div className="p-12 text-center bg-gray-50 rounded-2xl border border-gray-200">
        <p className="text-gray-500">Calculator component for <code>{slug}</code> is not yet registered.</p>
      </div>
    );
  }

  return (
    <Suspense fallback={
      <div className="flex justify-center items-center p-24">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    }>
      <Component />
    </Suspense>
  );
}
