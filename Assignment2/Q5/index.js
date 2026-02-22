let resultEl = document.getElementById("result-el")
let clickBtn = document.getElementById("click-btn")

var date = new Date();
// get the date as a string
var n = date.toDateString();
// get the time as a string
var time = date.toLocaleTimeString();

clickBtn.addEventListener("click", function(){

    resultEl.textContent = `
                            ${n} 
                            ${time}
                            `
})