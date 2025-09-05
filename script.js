function convertTemp(){
    let tempInput = document.getElementById("tempInput").value;
    let temp = parseFloat(tempInput);
    let unit = document.getElementById("unitSelect").value;
    let resultBox =document.getElementById("result");



    resultBox.classList.add("hidden");


    let result = "";

    if (unit === "celsius"){
        result =`${temp}°C =${(temp * 9/5 + 32).toFixed(2)}°F | ${(temp+273.15).toFixed(2)}k`;
    }else if (unit === "fahrenheit"){
         result =`${temp}°F =${((temp - 32)*5/9).toFixed(2)}°C | ${(((temp-32)*5/9)+273.15).toFixed(2)}k`;
    }else if (unit === "kelvin"){
        result =`${temp}K =${(temp - 273.15).toFixed(2)}°C | ${(((temp - 273.15)*9/5)+32).toFixed(2)}°F`;
    }

    resultBox.textContent = result;
    resultBox.classList.remove("hidden");


    
}
