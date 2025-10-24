var mySelect = document.querySelector("#mySelect");
var optionValue = 0;

function tipCalculation(amount, optionValue, numberOfPeople) {
    var tip = Math.floor((amount / numberOfPeople) * optionValue);
    return "Tip: $" + tip + " each person";
}

document.querySelector(".btn-cal").addEventListener("click", function () {
    var amount = document.querySelector('.amount').value;
    var numberOfPeople = document.querySelector(".people").value;
    var message = tipCalculation(amount, optionValue, numberOfPeople);

    document.querySelector("#total-tip").innerHTML = message;
});

mySelect.addEventListener("change", function () {
    var index = this.selectedIndex;
    var option = this.options[index];
    optionValue = option.value;
});





