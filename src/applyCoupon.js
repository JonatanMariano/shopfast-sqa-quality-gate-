class InsufficientBalanceError extends Error {
  constructor() {
    super("Insufficient balance for this transaction");
  }
}

class InvalidCouponError extends Error {
  constructor() {
    super("Invalid coupon");
  }
}

function validateCoupon(coupon) {
  return coupon === "BLACK50";
}

function applyDiscount(amount, coupon) {
  if (!validateCoupon(coupon)) {
    throw new InvalidCouponError();
  }

  return amount * 0.5;
}

function validateBalance(finalAmount, balance) {
  if (balance < finalAmount) {
    throw new InsufficientBalanceError();
  }
}

function processPurchase({ amount, coupon, balance }) {
  const discountedAmount = applyDiscount(amount, coupon);
  validateBalance(discountedAmount, balance);

  return {
    originalAmount: amount,
    finalAmount: discountedAmount,
    approved: true,
  };
}

module.exports = {
  processPurchase,
  InvalidCouponError,
  InsufficientBalanceError,
};
