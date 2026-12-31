//===================================LOADER=====================================

window.addEventListener("load", function (){

    document.getElementById("loader").style.display = "none";
});

let startBtn = document.querySelector(".hero-content button");
startBtn.addEventListener("click", function() {
    alert("Cyber Investigation Started");
});
//====================================LOGIN SYSTEM===================================

let loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let agentId = document.getElementById("agentId").value;

    let password = document.getElementById("password").value;

    if (agentId.toLowerCase() === "cyberx"  && password === "1234") {
        alert("Access Granted Successfully");

        localStorage.setItem("agent", agentId);
        window.location.href = "#dashboard";
    }

    else {
        alert("Invalid Agent ID or Password");
    }
});


//===================================LIVE ALERTS==========================================

setTimeout(() => {
    alert("Warning : Malware Activity Detected");
}, 5000);


//====================================TERMINAL AFFECT=======================================

let terminalLines = [
    "Initializing Cyber Scan...",
    "Connecting To Secure Server...",
    "Scanning Dark Web...",
    "Tracking IP Address...",
    "Decrypting Files...",
    "Threat Succesfully Detected..."
];

let terminalBox = document.querySelector(".terminal-box");

terminalBox.innerHTML = "";
let index = 0;

function showTerminalLines () {
    if (index < terminalLines.length) {
        let p = document.createElement("p");

        p.textContent = terminalLines[index];

        terminalBox.appendChild(p);
        index++;

        setTimeout(showTerminalLines, 1000);
    }
}

showTerminalLines();


//=======================================SEARCH FUNCTION=========================================

let searchBtn = document.querySelector(".search-box button");
    searchBtn.addEventListener("click", function () {
        let serachInput = document.querySelector(".search-box input").value;

        if (serachInput === "") {
            alert("Please Enter Case ID");
        }
        else {
            alert("searching Database For : " + serachInput);
        }
    });


    //======================================UPLOAD BUTTON========================================

    let uploadBtn = document.querySelector(".upload-box button");

    uploadBtn.addEventListener("click", function (e) {
        e.preventDefault();
        alert("Evidence Uploaded Successfully");
    });


    //======================================REPORT GENERATOR============================================

    let reportBtn = document.querySelector(".report-box button");
    reportBtn.addEventListener("click", function () {
        alert("Generating PDF Investigation Report...");
    });

    
    //===================================CYBER ALERT POPUP===========================================

    setInterval(() => {
        console.log("Cyber Threat Monitoring Active");
    }, 3000);


    //====================================SAVE LAST LOGIN=======================================

    let savedAgent = localStorage.getItem("agent");

    if (savedAgent) {
        console.log("Last Logged In Agent : " + savedAgent);
    }


    //===================================BUTTON SOUND EFFECT=========================================

    let buttons = document.querySelectorAll("button");
    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {
            console.log("Button Hovered");
         });
    });


    //===================================THREAT LEVEL RANDOMIZER========================================

    let threatText = document.querySelector(".threat-box p");

    let threats = [
        "LOW Threat Detected",
        "MEDIUM Threat Detected",
        "HIGH Threat Detected",
        "CRITICAL Threat Detected"
    ];

    setInterval(() => {
        let randomThreat = threats[Math.floor(Math.random() * threats.length)];
        threatText.textContent = randomThreat;
    }, 4000);


    //=====================================CASE COUNTER EFFECT=========================================

    let caseCount = document.querySelector(".card p");
    let count = 0;
    let interval = setInterval(() => {
        count++;
        caseCount.textContent = count;
        if (count = 248) {
            clearInterval(interval);
        }
    }, 20);


    //======================================CURRENT DATE & TIME=============================================

    function updateTime() {
        let now = new Date();
        console.log(now.toLocaleString());
    }
    setInterval(updateTime, 1000);


    //======================================CYBER SECURITY MESSAGE==========================================

    console.log("Cyber Crime Tracker System Activated");


    //=======================================PAGE WELCOME==============================================

    alert("Welcome To Cyber Crime Tracker System");














