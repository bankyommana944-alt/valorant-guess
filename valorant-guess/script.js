const characters = [
  { name: "Jett", gender: "female", role: "duelist" },
  { name: "Sage", gender: "female", role: "sentinel" },
  { name: "Omen", gender: "male", role: "controller" },
  { name: "Sova", gender: "male", role: "initiator" },
  { name: "Reyna", gender: "female", role: "duelist" },
  { name: "Killjoy", gender: "female", role: "sentinel" }
];

let chosen;
let step = 0;

function startGame() {
  chosen = characters[Math.floor(Math.random() * characters.length)];
  step = 0;
  nextQuestion();
}

function nextQuestion() {
  if (step === 0) {
    document.getElementById("question").innerText = "ตัวละครเป็นผู้หญิงไหม?";
  } else if (step === 1) {
    document.getElementById("question").innerText = "เป็น Duelist ไหม?";
  } else if (step === 2) {
    document.getElementById("question").innerText = "เป็น Sentinel ไหม?";
  } else {
    document.getElementById("question").innerText = "ลองทายได้เลย!";
  }
}

function answer(ans) {
  if (step === 0) {
    alert((chosen.gender === "female") ? "ใช่" : "ไม่ใช่");
  }
  if (step === 1) {
    alert((chosen.role === "duelist") ? "ใช่" : "ไม่ใช่");
  }
  if (step === 2) {
    alert((chosen.role === "sentinel") ? "ใช่" : "ไม่ใช่");
  }
  step++;
  nextQuestion();
}

function guessCharacter() {
  const guess = document.getElementById("guess").value;
  if (guess.toLowerCase() === chosen.name.toLowerCase()) {
    alert("ทายถูก!");
  } else {
    alert("ทายผิด! ตัวละครคือ " + chosen.name);
  }
}