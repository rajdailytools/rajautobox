import React from 'react';
import {
  FuelConsumptionCalculator,
  FuelCostCalculator,
  TripFuelCostCalculator,
  VehicleMileageCalculator,
} from './MileageFuelCalculators';
import {
  VehicleDepreciationCalculator,
  VehicleMaintenanceCalculator,
  VehicleOwnershipCalculator,
  VehicleResaleEstimator,
} from './OwnershipMaintenanceCalculators';
import {
  VehicleDownPaymentCalculator,
  VehicleInsuranceEstimator,
  VehicleLoanEmiCalculator,
  VehicleRunningCostCalculator,
} from './FinanceExpenseCalculators';
import {
  EvChargingCostCalculator,
  TyreSizeComparisonCalculator,
  VehicleComparisonCalculator,
} from './AdvancedAutoCalculators';

export function CalculatorBySlug({ slug }: { slug: string }) {
  switch (slug) {
    case 'car-mileage-calculator':
      return <VehicleMileageCalculator mode="car" />;
    case 'bike-mileage-calculator':
      return <VehicleMileageCalculator mode="bike" />;
    case 'fuel-cost-calculator':
      return <FuelCostCalculator />;
    case 'fuel-consumption-calculator':
      return <FuelConsumptionCalculator />;
    case 'trip-fuel-cost-calculator':
      return <TripFuelCostCalculator />;
    case 'car-ownership-cost-calculator':
      return <VehicleOwnershipCalculator mode="car" />;
    case 'bike-ownership-cost-calculator':
      return <VehicleOwnershipCalculator mode="bike" />;
    case 'vehicle-maintenance-cost-calculator':
      return <VehicleMaintenanceCalculator />;
    case 'vehicle-depreciation-calculator':
      return <VehicleDepreciationCalculator />;
    case 'vehicle-resale-value-estimator':
      return <VehicleResaleEstimator />;
    case 'car-loan-emi-calculator':
      return <VehicleLoanEmiCalculator mode="car" />;
    case 'bike-loan-emi-calculator':
      return <VehicleLoanEmiCalculator mode="bike" />;
    case 'vehicle-down-payment-calculator':
      return <VehicleDownPaymentCalculator />;
    case 'vehicle-insurance-cost-estimator':
      return <VehicleInsuranceEstimator />;
    case 'vehicle-running-cost-calculator':
      return <VehicleRunningCostCalculator />;
    case 'ev-charging-cost-calculator':
      return <EvChargingCostCalculator />;
    case 'vehicle-comparison-calculator':
      return <VehicleComparisonCalculator />;
    case 'tyre-size-comparison-calculator':
      return <TyreSizeComparisonCalculator />;
    default:
      return null;
  }
}
