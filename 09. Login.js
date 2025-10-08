function login(input) {
  let username = input[0];
  let password = username.split("").reverse().join("");
  let attempts = 0;

  for (let i = 1; i < input.length; i++) {
    let currentPassword = input[i];
    if (currentPassword === password) {
      console.log(`User ${username} logged in.`);
      break;
    } else {
      attempts++;
      if (attempts === 4) {
        console.log(`User ${username} blocked!`);
        break;
      }
      console.log("Incorrect password. Try again.");
    }
  }
}
login(["Acer", "login", "go", "let me in", "recA"]);
