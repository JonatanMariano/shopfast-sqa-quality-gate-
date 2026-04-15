const {
  processPurchase,
  InvalidCouponError,
  InsufficientBalanceError,
} = require("../src/applyCoupon");

test("should apply 50% discount with valid coupon", () => {
  const result = processPurchase({
    amount: 1000,
    coupon: "BLACK50",
    balance: 600,
  });

  expect(result.finalAmount).toBe(500);
  expect(result.approved).toBe(true);
});

test("should fail with invalid coupon", () => {
  expect(() =>
    processPurchase({
      amount: 1000,
      coupon: "INVALID",
      balance: 1000,
    })
  ).toThrow(InvalidCouponError);
});

test("should fail if balance is insufficient", () => {
  expect(() =>
    processPurchase({
      amount: 1000,
      coupon: "BLACK50",
      balance: 100,
    })
  ).toThrow(InsufficientBalanceError);
});
