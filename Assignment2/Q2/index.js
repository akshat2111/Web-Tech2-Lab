let inputEl = document.getElementById("input-el")
let resultEl = document.getElementById("result-el")
let printBtn = document.getElementById("print-btn")

printBtn.addEventListener("click", function(){

    const number = Number(inputEl.value);
    if(inputEl.value === ""){
        alert("please enter a number")
    }
    else {
        resultEl.textContent = "Square: "+ (number*number) + " Cube: " + (number*number*number)
    }
})