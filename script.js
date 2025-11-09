function showTab(tabId) {
  document.querySelectorAll('section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(tabId).classList.remove('hidden');
}

async function askAI() {
  const question = document.getElementById("question").value.trim();
  const answerBox = document.getElementById("answer");
  answerBox.innerText = "Thinking...";

  if (question.toLowerCase() === "what makes your product sustainable?") {
    const text = "Our fermentation process reduces agricultural waste by 40% while improving feed quality.";
    await typeText(answerBox, text);
    return;
  }
}

async function typeText(element, text) {
  element.innerText = "";
  for (let i = 0; i < text.length; i++) {
    element.innerText += text.charAt(i);
    await new Promise(resolve => setTimeout(resolve, 30));
  }
}
