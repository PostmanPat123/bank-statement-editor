const math = require("mathjs");

const applyFormula = (transactions, formula) => {
  return transactions.map((t) => {
    return {
      ...t,
      balance: math.evaluate(formula.replace("x", t.balance))
    };
  });
};

module.exports = { applyFormula };
