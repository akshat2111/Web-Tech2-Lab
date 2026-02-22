let inputEl = document.getElementById("input-el")
let resultEl = document.getElementById("result-el")
let checkBtn = document.getElementById("check-btn")

checkBtn.addEventListener("click", function(){

    const number = Number(inputEl.value);
    if(inputEl.value === ""){
        alert("please enter a number")
    }
    else if(number % 2 === 0){
        resultEl.textContent = "Even"
    }
    else{
        resultEl.textContent = "Odd"
    }
})
