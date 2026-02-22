let resultEl = document.getElementById("result-el")
let clickBtn = document.getElementById("click-btn")

let count = 0

clickBtn.addEventListener("click", function(){

    count ++;
    resultEl.textContent = "clicked "+ count + " times "
})