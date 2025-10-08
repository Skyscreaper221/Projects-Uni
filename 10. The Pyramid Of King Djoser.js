function calculatePyramidResources(base, increment) {
  let stone = 0;
  let marble = 0;
  let lapis = 0;
  let gold = 0;
  let height = 0;
  let step = 0;
  while (base > 0) {
    step++;
    height += increment;
    if (base === 1 || base === 2) {
      gold += base * base;
      base -= 2;
      continue;
    }
    let outerLayer = base * 4 - 4;
    let innerLayer = (base - 2) * (base - 2);
    stone += innerLayer;
    if (step % 5 === 0) {
      lapis += outerLayer;
    } else {
      marble += outerLayer;
    }
    base -= 2;
  }
  console.log(`Stone required: ${Math.ceil(stone * increment)}`);
  console.log(`Marble required: ${Math.ceil(marble * increment)}`);
  console.log(`Lapis Lazuli required: ${Math.ceil(lapis * increment)}`);
  console.log(`Gold required: ${Math.ceil(gold * increment)}`);
  console.log(`Final pyramid height: ${Math.ceil(height)}`);
}
calculatePyramidResources(11, 1);
