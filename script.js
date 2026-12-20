const slider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const pwdbox = document.getElementById("pwdbox");
const generate = document.getElementById("generate");
const pwdcopy = document.getElementById("pwdcopy");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+";

function getSecureRandomIndex(max) {
  const randomBuffer = new Uint32Array(1);
  const maxUint32 = 4294967296;
  const limit = maxUint32 - (maxUint32 % max);

  let randomNumber;
  do {
    crypto.getRandomValues(randomBuffer);
    randomNumber = randomBuffer[0];
  } while (randomNumber >= limit);

  return randomNumber % max;
}

lengthValue.textContent = slider.value;

slider.addEventListener("input", function () {
  lengthValue.textContent = slider.value;

  if (slider.value < 8) {
    console.log("Weak");
  }
});

generate.addEventListener("click", function () {
  let pool = "";

  if (uppercase.checked) {
    pool += upperChars;
  }

  if (lowercase.checked) {
    pool += lowerChars;
  }

  if (numbers.checked) {
    pool += numberChars;
  }

  if (symbols.checked) {
    pool += symbolChars;
  }

  if (pool === "") {
    alert("Please select at least one character type!");
    return;
  }

  let password = "";

  for (let i = 0; i < slider.value; i++) {
    const randomIndex = getSecureRandomIndex(pool.length);
    password += pool[randomIndex];
  }

  pwdbox.value = password;
});

pwdcopy.addEventListener("click", function () {
  if (pwdbox.value === "") return;

  navigator.clipboard.writeText(pwdbox.value);
  pwdcopy.textContent = "Copied!";

  setTimeout(function () {
    pwdcopy.textContent = "Copy";
  }, 1500);
});