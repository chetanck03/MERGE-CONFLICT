/**
 * Template Variable Validator for WalletX Email Templates
 * Helps debug template variable issues
 */

/**
 * Validate that all required template variables are present
 * @param {Object} templateParams - Template parameters object
 * @returns {Object} Validation results
 */
export const validateTemplateParams = (templateParams) => {
  const requiredVars = [
    'user_email',
    'transactionHash', 
    'recipientAddress',
    'amount',
    'currency',
    'network',
    'createdAt',
    'explorerUrl',
    'websiteUrl',
    'supportUrl',
    'whitepaperUrl',
    'currentYear'
  ]

  const results = {
    valid: true,
    missing: [],
    present: [],
    values: {}
  }

  requiredVars.forEach(varName => {
    if (templateParams.hasOwnProperty(varName) && templateParams[varName] !== undefined && templateParams[varName] !== null) {
      results.present.push(varName)
      results.values[varName] = templateParams[varName]
    } else {
      results.missing.push(varName)
      results.valid = false
    }
  })

  console.log('📋 Template Variable Validation:')
  console.log('✅ Present variables:', results.present)
  if (results.missing.length > 0) {
    console.log('❌ Missing variables:', results.missing)
  }
  console.log('📊 Variable values:', results.values)

  return results
}

/**
 * Check if email address is valid format
 * @param {string} email - Email address to validate
 * @returns {boolean} Is valid
 */
export const validateEmailFormat = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const isValid = emailRegex.test(email)
  
  console.log(`📧 Email validation for "${email}":`, isValid ? '✅ Valid' : '❌ Invalid')
  return isValid
}

// Make available in console for debugging
if (typeof window !== 'undefined') {
  window.validateTemplateParams = validateTemplateParams
  window.validateEmailFormat = validateEmailFormat
  
  console.log('🔧 Template validation functions available:')
  console.log('  - window.validateTemplateParams(params) - Validate template variables')
  console.log('  - window.validateEmailFormat(email) - Validate email format')
}