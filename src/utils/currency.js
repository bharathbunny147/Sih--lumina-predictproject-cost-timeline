// Indian currency formatting utilities
export const formatIndianCurrency = (amount) => {
  if (amount === null || amount === undefined) return '₹0'
  
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
  
  return formatter.format(amount)
}

export const formatIndianCurrencyWithDecimals = (amount) => {
  if (amount === null || amount === undefined) return '₹0.00'
  
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  
  return formatter.format(amount)
}

export const formatIndianNumber = (number) => {
  if (number === null || number === undefined) return '0'
  
  return new Intl.NumberFormat('en-IN').format(number)
}

// Convert to Indian number system (lakhs, crores)
export const formatIndianUnits = (amount) => {
  if (amount >= 10000000) { // 1 crore
    return `₹${(amount / 10000000).toFixed(1)} Cr`
  } else if (amount >= 100000) { // 1 lakh
    return `₹${(amount / 100000).toFixed(1)} L`
  } else {
    return formatIndianCurrency(amount)
  }
}
