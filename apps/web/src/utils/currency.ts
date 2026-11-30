/**
 * AURAStays Centralized Financial Currency Utility
 * Ensures uniform Indian Rupee (₹ INR) formatting across all modules,
 * folios, rate plans, banquet orders, and statutory tax invoices.
 */

export const formatCurrency = (
  amount: number | string | null | undefined,
  options?: { showDecimals?: boolean; fallback?: string }
): string => {
  if (amount === null || amount === undefined || amount === '') {
    return options?.fallback || '₹0';
  }

  const num = typeof amount === 'number' ? amount : parseFloat(amount);
  if (isNaN(num)) {
    return options?.fallback || '₹0';
  }

  const formatted = num.toLocaleString('en-IN', {
    minimumFractionDigits: options?.showDecimals ? 2 : 0,
    maximumFractionDigits: options?.showDecimals ? 2 : 0,
  });

  return `₹${formatted}`;
};

export const formatINR = (amount: number | string | null | undefined): string => {
  return formatCurrency(amount, { showDecimals: false });
};

export const formatINRDecimals = (amount: number | string | null | undefined): string => {
  return formatCurrency(amount, { showDecimals: true });
};
