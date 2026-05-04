const goalName = document.getElementById('goal-name');
const goalPrice = document.getElementById('goal-price');
const dailyRange = document.getElementById('daily-range');
const rangeVal = document.getElementById('range-val');
const resultDisplay = document.getElementById('result-display');
const progressFill = document.getElementById('progress');

function calculate() {
    const name = goalName.value || "il tuo obiettivo";
    const price = parseFloat(goalPrice.value);
    const daily = parseFloat(dailyRange.value);

    rangeVal.innerText = daily;

    if (price > 0) {
        const days = Math.ceil(price / daily);
        let timeText = "";

        if (days < 30) {
            timeText = `Mancano solo <strong>${days} giorni</strong>!`;
        } else {
            const months = (days / 30).toFixed(1);
            timeText = `Ci vorranno circa <strong>${months} mesi</strong> (${days} giorni).`;
        }

        resultDisplay.innerHTML = `Per <strong>${name}</strong>:<br>${timeText}`;
        progressFill.style.width = "100%";
    } else {
        resultDisplay.innerHTML = "<p style='color:#bdc3c7'>Inserisci un importo per vedere il piano</p>";
        progressFill.style.width = "0%";
    }
}

[goalName, goalPrice, dailyRange].forEach(el => {
    el.addEventListener('input', calculate);
});
