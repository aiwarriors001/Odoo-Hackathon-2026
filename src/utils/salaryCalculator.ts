import { SalaryStructure } from '../types/employee';

export function calculateSalaryStructure(monthlyWage: number): SalaryStructure {
  const basicSalary = Math.round(monthlyWage * 0.50);
  const hra = Math.round(basicSalary * 0.50);
  const standardAllowance = Math.round(monthlyWage * 0.08334); // ~4167 on 50k
  const performanceBonus = Number((basicSalary * 0.0833).toFixed(2)); // ~2082.50
  const lta = Number((basicSalary * 0.0833).toFixed(2)); // ~2082.50
  
  const subtotal = basicSalary + hra + standardAllowance + performanceBonus + lta;
  const fixedAllowance = Math.max(0, Number((monthlyWage - subtotal).toFixed(2)));
  
  const pfContribution = Math.round(basicSalary * 0.12);
  const professionalTax = 200;

  return {
    monthlyWage,
    yearlyWage: monthlyWage * 12,
    workingDaysPerWeek: 5,
    breakTimeHours: 1,
    basicSalary,
    hra,
    standardAllowance,
    performanceBonus,
    lta,
    fixedAllowance,
    pfContribution,
    professionalTax,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}
