function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

let w1 = [[/* paste values */],[/* paste values */]];
let w2 = [[/* paste values */]];

function predict() {
  let a = Number(document.getElementById("a").value);
  let b = Number(document.getElementById("b").value);

  let h1 = sigmoid(a*w1[0][0] + b*w1[1][0]);
  let h2 = sigmoid(a*w1[0][1] + b*w1[1][1]);

  let output = sigmoid(h1*w2[0][0] + h2*w2[1][0]);

  document.getElementById("out").innerText = output.toFixed(3);
}
