async function includeHTML() {
  let includeElements = document.querySelectorAll("[w3-include-html]");
  for (let i = 0; i < includeElements.length; i++) {
    const element = includeElements[i];
    file = element.getAttribute("w3-include-html"); // "includes/header.html"
    let resp = await fetch(file);
    if (resp.ok) {
      element.innerHTML = await resp.text();
    } else {
      element.innerHTML = "Page not found";
    }
  }
}

/*recipe-calculator*/

let ingredients = [
  "Spaghetti oder Tortellini",
  "Garnelen",
  "Tomate",
  "Knoblauchzehe(n)",
  "Butter",
  "Stängel Petersilie",
  "Salz und Pfeffer",
  "Parmesan, frisch geriebener",
];
let amount = ["100", "50", "2", "4", "50", "1"];
let newAmount = [];

function newresult() {
  let number = document.getElementById("inputField").value;
  newAmount = [];

  if (number <= 0) {
    alert("Bitte geben Sie eine Menge an.");
  } else {
    for (let i = 0; i < amount.length; i++) {
      let result = number * amount[i];
      newAmount.push(result);

      let postNewResult = document.getElementById(`td-container${[i]}`);
      postNewResult.innerHTML = `
      <pan>${newAmount[i]}</span>`;
    }
  }
}

let ingredients1 = [
  "Zehe(n) Knoblauch",
  "Zwiebel(n)",
  "Karotte(n)",
  "Rinderhackfleisch",
  "stückige Tomaten aus der Dose",
  "getrockneter Oregano",
  "ungsalzene Butter",
  "Mehl",
  "gemahlene Muskatnuss",
  "Lasagneplatten",
  "Parmesan",
  "Olivenöl",
  "Salz und Pfeffer",
];
let amount1 = [
  "0.25",
  "0.25",
  "0.5",
  "125",
  "200",
  "0.5",
  "12.5",
  "10",
  "0.125",
  "32.5",
  "15",
  "0.5",
];
let newAmount1 = [];

function newresult1() {
  let number = document.getElementById("inputField").value;
  newAmount1 = [];

  if (number <= 0) {
    alert("Bitte geben Sie eine Menge an.");
  } else {
    for (let i = 0; i < amount1.length; i++) {
      let result = number * amount1[i];
      newAmount1.push(result);

      let postNewResult1 = document.getElementById(`td-container${[i]}`);
      postNewResult1.innerHTML = `
      <pan>${newAmount1[i]}</span>`;
    }
  }
}

let ingredients2 = [
  "Schweinefleisch ohne Knochen (am besten Nackenfleisch)",
  "Gemüsezwiebel(n)",
  "Sonnenblumenöl",
  "geschälte Tomaten aus der Dose",
  "Knoblauchzehe(n)",
  "Essig",
  "Salz",
  "Cayennepfeffer",
];
let amount2 = ["250", "0.75", "25", "60", "0.5", "0.75", "0.75", "0.5"];
let newAmount2 = [];

function newresult2() {
  let number = document.getElementById("inputField").value;
  newAmount2 = [];

  if (number <= 0) {
    alert("Bitte geben Sie eine Menge an.");
  } else {
    for (let i = 0; i < amount2.length; i++) {
      let result = number * amount2[i];
      newAmount2.push(result);

      let postNewResult2 = document.getElementById(`td-container${[i]}`);
      postNewResult2.innerHTML = `
      <pan>${newAmount2[i]}</span>`;
    }
  }
}

let ingredients3 = [
  "Hokkaidokürbis",
  "Möhre(n)",
  "Zwiebel(n)",
  "Ingwer",
  "Butter",
  "Gemüsebrühe",
  "Kokosmilch",
  "Zitronensaft",
  "Petersilie",
];
let amount3 = ["100", "50", "2", "4", "50", "1", "125", "1"];
let newAmount3 = [];

function newresult3() {
  let number = document.getElementById("inputField").value;
  newAmount3 = [];

  if (number <= 0) {
    alert("Bitte geben Sie eine Menge an.");
  } else {
    for (let i = 0; i < amount3.length; i++) {
      let result = number * amount3[i];
      newAmount3.push(result);

      let postNewResult3 = document.getElementById(`td-container${[i]}`);
      postNewResult3.innerHTML = `
      <pan>${newAmount3[i]}</span>`;
    }
  }
}

/*contact form*/

function sendMail(event) {
  event.preventDefault();
  showFormStatus("");

  fetch("https://formspree.io/f/mrpkyron", {
    method: "POST",
    body: new FormData(event.target),
    headers: {
      Accept: "application/json",
    },
  })
    .then(handleSendResponse)
    .catch(handleSendError);
}

function handleSendResponse(response) {
  if (response.ok) {
    window.location.href = "./send_mail.html";
  } else {
    showFormStatus("Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.");
  }
}

function handleSendError() {
  showFormStatus("Keine Verbindung zum Server. Bitte prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.");
}

function showFormStatus(message) {
  document.getElementById("form-status").textContent = message;
}

/* script-mobile-menu*/
function slideIn() {
  document.getElementById("slide").classList.add("show-overlay-menu");
}
function closeMenu() {
  document.getElementById("slide").classList.remove("show-overlay-menu");
}
