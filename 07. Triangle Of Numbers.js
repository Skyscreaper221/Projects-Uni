function printNumsAndSum(start, end) {
  let sum = 0;
  let allNums = "";

  for (let num = start; num <= end; num++) {
    allNums += num + " ";
    sum += num;
  }

  console.log(allNums);
  console.log(`Sum: ${sum}`);
}

printNumsAndSum(5, 10);
