const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const startBtn = document.getElementById("startBtn");
const homeBtn = document.getElementById("homeBtn");
const countdownBtn = document.getElementById("countdownBtn");
const secondsInput = document.getElementById("secondsInput");
const timeDisplay = document.getElementById("timeDisplay");
const screenSetup = document.getElementById("screenSetup");
const setupBtn = document.getElementById("setupBtn");
const homeBtnSetup = document.getElementById("homeBtnSetup");

const screenHello = document.getElementById("screenHello");
const exclamationBtn = document.querySelector("#screen1 button:nth-child(3)");
const homeBtnHello = document.getElementById("homeBtnHello");

let countdownInterval;

// START <--
setupBtn.onclick = () => 
{
  screen1.style.display = "none";
  screenSetup.style.display = "block";
};
homeBtnSetup.onclick = () => 
{
  screenSetup.style.display = "none";
  screen1.style.display = "block";
};
// SET UP <--
startBtn.onclick = () => 
{
  screen1.style.display = "none";
  screen2.style.display = "block";
};
homeBtn.onclick = () => 
{
  clearInterval(countdownInterval);
  timeDisplay.textContent = "0";
  secondsInput.value = "";
  screen2.style.display = "none";
  screen1.style.display = "block";
};
// INFORMATION <--
exclamationBtn.onclick = () => 
{
  screen1.style.display = "none";
  screenHello.style.display = "block";
};
homeBtnHello.onclick = () => 
{
  screenHello.style.display = "none";
  screen1.style.display = "block";
};
// Đếm ngược
countdownBtn.onclick = () => 
{
  let seconds = parseInt(secondsInput.value);
  if (isNaN(seconds) || seconds <= 0) return;
  
  clearInterval(countdownInterval); 
  timeDisplay.textContent = seconds;

  countdownInterval = setInterval(() => 
  {
    seconds--;
    timeDisplay.textContent = seconds;
    if (seconds < 0) 
    {
      clearInterval(countdownInterval);
      timeDisplay.textContent = 0;
      alert(" Time out ! ! ! 🔥🔥🔥 ");
    }
  }, 1000);
};


