// Simple working timer
document.getElementById("startButton").addEventListener("click", () => {
  const food = document.getElementById("foodName").value;
  const mins = parseInt(document.getElementById("minutes").value);
  const display = document.getElementById("timerDisplay");

  if (!food || isNaN(mins) || mins <= 0) {
    alert("Please enter valid food name and time!");
    return;
  }

  let timeLeft = mins * 60;
  display.textContent = `Cooking ${food} for ${mins} minutes...`;

  const interval = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(interval);
      alert(`${food} is ready! 🍽️`);
      display.textContent = `${food} is cooked!`;
      addToHistory(food,mins);
    } else {
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;
      display.textContent = `${food}: ${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
      timeLeft--;
    }
  }, 1000);
});

function addToHistory(food,mins){
    const historyList=document.getElementById("historyList");
    const item =document.createElement("div");
    item.className="history-item";
    const now =new Date();
    item.textContent=`${food} (${mins}min)- Completed at ${now.toLocaleTimeString()}`;
    historyList.prepend(item);

    if (historyList.children.length > 10){
        historyList.removeChild(historyList.lastChild);
    }
}

// Open the popup
document.getElementById("openHistory").addEventListener("click", () => {
  document.getElementById("historyPopup").style.display = "block";
});

// Close the popup
document.getElementById("closePopup").addEventListener("click", () => {
  document.getElementById("historyPopup").style.display = "none";
});
