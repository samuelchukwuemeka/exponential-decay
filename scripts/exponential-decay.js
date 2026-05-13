/*
    Copyright 2018 - Samuel Dominic Chukwuemeka (Samdom For Peace)
    www.samuelchukwuemeka.com
    www.chukwuemekasamuel.com
    www.chukwuemeka-samuel.appspot.com
    www.exponential-growth.appspot.com
    www.exponential-decay.appspot.com
    www.exponents-logarithms.appspot.com
*/

"use strict";

// Solutions to the Questions
function solutions(solution) {
    var e = document.getElementById(solution);
    if (e.style.display === 'block' || e.style.display ==='') e.style.display = 'none';
    else e.style.display = 'block';
}


function toggle(id) {
    var e = document.getElementById(id);
    if (e.style.display === 'none')
        e.style.display = 'inline-block';
    else
        e.style.display = 'none';
}


// Given: initial amount, half-life, time
// Calculate other details
document.getElementById("decay1").addEventListener("submit", decay1);

function decay1(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialAmount1 = parseFloat(document.getElementById("initialAmount1").value, 10) || 0,
        halfLife1 = parseFloat(document.getElementById("halfLife1").value, 10) || 0,
        time1 = parseFloat(document.getElementById("time1").value, 10) || 0,
        factor1,
        remainingAmount1,
        decayedAmount1,
        decayConstant1;

       factor1 = time1 / halfLife1;
       
       remainingAmount1 = initialAmount1 / Math.pow(2, factor1);
       
       decayedAmount1 = initialAmount1 - remainingAmount1;
       
       decayConstant1 = Math.LN2 / halfLife1;
                
    document.getElementById("remainingAmount1").innerHTML = "The remaining amount is " + remainingAmount1;
    document.getElementById("decayedAmount1").innerHTML = "The total decayed amount is " + decayedAmount1;
    document.getElementById("decayConstant1").innerHTML = "The decay constant is " + decayConstant1;
}


// Given: initial amount, remaining amount, time
// Calculate other details
document.getElementById("decay2").addEventListener("submit", decay2);

function decay2(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialAmount2 = parseFloat(document.getElementById("initialAmount2").value, 10) || 0,
        remainingAmount2 = parseFloat(document.getElementById("remainingAmount2").value, 10) || 0,
        time2 = parseFloat(document.getElementById("time2").value, 10) || 0,
        decayedAmount2,
        halfLife2,
        decayConstant2;

       decayedAmount2 = initialAmount2 - remainingAmount2;
       
       halfLife2 = (-1 * time2 * Math.LN2) / (Math.log(remainingAmount2 / initialAmount2));
       
       decayConstant2 = Math.LN2 / halfLife2;
                
    document.getElementById("decayedAmount2").innerHTML = "The total decayed amount is " + decayedAmount2;
    document.getElementById("halfLife2").innerHTML = "The half life is " + halfLife2;
    document.getElementById("decayConstant2").innerHTML = "The decay constant is " + decayConstant2;
}


// Given: remaining amount, half-life, time
// Calculate other details
document.getElementById("decay3").addEventListener("submit", decay3);

function decay3(event) {
    event.preventDefault();
    event.stopPropagation();

    var remainingAmount3 = parseFloat(document.getElementById("remainingAmount3").value, 10) || 0,
        halfLife3 = parseFloat(document.getElementById("halfLife3").value, 10) || 0,
        time3 = parseFloat(document.getElementById("time3").value, 10) || 0,
        factor3,
        initialAmount3,
        decayedAmount3,
        decayConstant3;

       factor3 = (-1 * time3 * Math.LN2) / halfLife3;
       
       initialAmount3 = remainingAmount3 / Math.pow(Math.E, factor3);
       
       decayedAmount3 = initialAmount3 - remainingAmount3;
       
       decayConstant3 = Math.LN2 / halfLife3;
                
    document.getElementById("initialAmount3").innerHTML = "The initial amount is " + initialAmount3;
    document.getElementById("decayedAmount3").innerHTML = "The total decayed amount is " + decayedAmount3;
    document.getElementById("decayConstant3").innerHTML = "The decay constant is " + decayConstant3;
}


// Given: initial amount, remaining amount, half-life
// Calculate other details
document.getElementById("decay4").addEventListener("submit", decay4);

function decay4(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialAmount4 = parseFloat(document.getElementById("initialAmount4").value, 10) || 0,
        remainingAmount4 = parseFloat(document.getElementById("remainingAmount4").value, 10) || 0,
        halfLife4 = parseFloat(document.getElementById("halfLife4").value, 10) || 0,
        decayedAmount4,
        time4,
        decayConstant4;

       decayedAmount4 = initialAmount4 - remainingAmount4;
       
       time4 = (-1 * halfLife4 * Math.log(remainingAmount4 / initialAmount4)) / Math.LN2;
       
       decayConstant4 = Math.LN2 / halfLife4;
                
    document.getElementById("decayedAmount4").innerHTML = "The total decayed amount is " + decayedAmount4;
    document.getElementById("time4").innerHTML = "The time is " + time4;
    document.getElementById("decayConstant4").innerHTML = "The decay constant is " + decayConstant4;
}