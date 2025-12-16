import { countryList } from './codes.js';

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

const dropdowns = document.querySelectorAll(".dropdown select");
let msg = document.querySelector(".msg");
let msgRate = document.querySelector(".msg-rate");

const btn = document.querySelector("form button");
const fromCurrency = document.querySelector(".from select");
const toCurrency = document.querySelector(".to select");

for(let select of dropdowns) {
    for (let currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected";
        }else if(select.name === "to" && currCode === "INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    })
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector("form input");
    let amountVal = Number(amount.value);
    if(amountVal === 0 || amountVal < 0 || isNaN(amountVal)){
        alert("Please enter a valid amount");
        return;
    }
    const URL = `${BASE_URL}${fromCurrency.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data =  await response.json();
    let rate = data[fromCurrency.value.toLowerCase()][toCurrency.value.toLowerCase()];
    let convertedAmount = (amountVal * rate);

    msgRate.innerText = `1 ${fromCurrency.value} = ${rate} ${toCurrency.value}`;
    msg.innerText = `${amountVal} ${fromCurrency.value} = ${convertedAmount.toFixed(2)} ${toCurrency.value}`;
    

});
