function bitcoingTrade(arr) {
  let bitcoinBought = 0;
  let firstBitcoinDay = 0;
  let money = 0;
  let day = 1;

  for (let gold of arr) {
    if (day % 3 === 0) {
      gold *= 0.7;
    }
    money += gold * 67.51;

    while (money >= 11949.16) {
      bitcoinBought++;
      money -= 11949.16;

      if (bitcoinBought === 1) {
        firstBitcoinDay = day;
      }
    }

    day++;
  }

  console.log(`Bought bitcoins: ${bitcoinBought}`);
  if (bitcoinBought > 0) {
    console.log(`Day of the first purchased bitcoin: ${firstBitcoinDay}`);
  }
  console.log(`left money: ${money.toFixed(2)}lv.`);
}
bitcoingTrade([100, 200, 300]);
