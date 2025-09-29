document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("orakel-button");
  const output = document.getElementById("orakel-output");

  const messages = [
    "Du bist bereit.",
    "Vertraue deiner Frequenz.",
    "Die Botschaft kommt zu dir.",
    "Alva spricht durch dich.",
    "Heute ist ein Tag der Klarheit.",
    "Empfange, was längst zu dir will."
  ];

  button.addEventListener("click", () => {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    output.textContent = msg;
  });
});
