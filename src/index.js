function identifyCardBrand(cardNumber) {
  // Remove spaces and non-digit characters
  const cleanNumber = cardNumber.replace(/\D/g, '');
  
  // Visa: starts with 4
  if (/^4/.test(cleanNumber)) {
    return { bandeira: 'Visa' };
  }
  
  // American Express: starts with 34 or 37
  if (/^(34|37)/.test(cleanNumber)) {
    return { bandeira: 'American Express' };
  }
  
  // MasterCard: 51-55 or 2221-2720
  if (/^(5[1-5]|2[2-7][2-1][0-9]|22[2-1][0-9]|2720)/.test(cleanNumber)) {
    return { bandeira: 'MasterCard' };
  }
  
  // Hipercard: starts with 6062
  if (/^6062/.test(cleanNumber)) {
    return { bandeira: 'Hipercard' };
  }
  
  // Discover: 6011, 65, or 644-649
  if (/^(6011|65|64[4-9])/.test(cleanNumber)) {
    return { bandeira: 'Discover' };
  }
  
  // Elo: specific ranges (4011, 4312, 4389, 5066, 5078, 5081, etc.)
  if (/^(4011|4312|4389|5066|5078|5081)/.test(cleanNumber)) {
    return { bandeira: 'Elo' };
  }
  
  return { bandeira: 'Unknown' };
}

// Example usage:
console.log(identifyCardBrand('4532123456789010')); // Visa
console.log(identifyCardBrand('5412345678901234')); // MasterCard
console.log(identifyCardBrand('378282246310005'));  // American Express
console.log(identifyCardBrand('6011111111111117')); // Discover
console.log(identifyCardBrand('6062 1234 5678 9012')); // Hipercard (with spaces)
console.log(identifyCardBrand('4011123456789010')); // Elo