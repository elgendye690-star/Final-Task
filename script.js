document.getElementById("welcomeBtn").addEventListener("click", function() {
  document.getElementById("welcomeMsg").textContent = "أهلاً بيكي في موقعنا يا أجمل طالبة 🌸❤️ نورتينا!";
});

document.getElementById("themeBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});

document.getElementById("toggleBtn").addEventListener("click", function() {
  var section = document.getElementById("conclusion");
  if (section.style.display === "none") {
    section.style.display = "block";
  } else {
    section.style.display = "none";
  }
});

alert("أهلاً بيكي في موقع الذكاء الاصطناعي في التعليم 🌸");
