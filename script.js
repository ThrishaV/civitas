let currentYear = 1;

// Budget sliders values
let healthBudget = 50;
let educationBudget = 50;
let infraBudget = 50;

// SDG scores
let economy = 50;
let environment = 50;
let health = 50;

// Citizen satisfaction
let citizenSatisfaction = 50;

// Year reports
let yearReports = [];

// Chart setup
const ctx = document.getElementById('sdgChart').getContext('2d');
const chart = new Chart(ctx,{
    type:'line',
    data:{
        labels:["Year1","Year2","Year3","Year4","Year5"],
        datasets:[
            {label:"Economy", data:[50,50,50,50,50], borderColor:"green", fill:false},
            {label:"Environment", data:[50,50,50,50,50], borderColor:"blue", fill:false},
            {label:"Health", data:[50,50,50,50,50], borderColor:"red", fill:false},
            {label:"Citizen Satisfaction", data:[50,50,50,50,50], borderColor:"orange", fill:false, borderDash:[5,5]}
        ]
    }
});

// Update slider values
function updateSliders(){
    healthBudget = parseInt(document.getElementById('healthSlider').value);
    educationBudget = parseInt(document.getElementById('educationSlider').value);
    infraBudget = parseInt(document.getElementById('infraSlider').value);

    document.getElementById('healthValue').innerText = healthBudget;
    document.getElementById('educationValue').innerText = educationBudget;
    document.getElementById('infraValue').innerText = infraBudget;
}

document.getElementById('healthSlider').addEventListener('input', updateSliders);
document.getElementById('educationSlider').addEventListener('input', updateSliders);
document.getElementById('infraSlider').addEventListener('input', updateSliders);

function startYear(){
    currentYear = parseInt(document.getElementById("yearSelect").value);
    document.getElementById("aiAdvice").innerText = "Year "+currentYear+" started. Choose a policy.";
}

function policyDecision(type){
    // Policy effects
    if(type==="economy"){ economy += 10; environment -= 5; }
    if(type==="environment"){ environment += 10; economy -= 5; }
    if(type==="health"){ health += 10; economy -= 3; }

    // Crisis event
    const crises = [
        {name:"Flood", impact:-10},
        {name:"Economic Recession", impact:-15},
        {name:"Epidemic", impact:-12},
        {name:"Political Scandal", impact:-8},
        {name:"None", impact:0}
    ];
    const crisis = crises[Math.floor(Math.random()*crises.length)];
    citizenSatisfaction += crisis.impact;

    // Budget effect on citizen satisfaction
    citizenSatisfaction += (healthBudget + educationBudget + infraBudget)/30 - 5;
    citizenSatisfaction += (economy+environment+health)/30;

    if(citizenSatisfaction>100) citizenSatisfaction=100;
    if(citizenSatisfaction<0) citizenSatisfaction=0;

    updateGraph();
    updateCitizenMeter();
    showAIAdvice(type, crisis.name);
    saveYearReport(crisis.name);
}

function updateGraph(){
    chart.data.datasets[0].data[currentYear-1]=economy;
    chart.data.datasets[1].data[currentYear-1]=environment;
    chart.data.datasets[2].data[currentYear-1]=health;
    chart.data.datasets[3].data[currentYear-1]=citizenSatisfaction;
    chart.update();
}

function showAIAdvice(type, crisis){
    let text="";
    if(type==="economy") text="AI: Economic growth improved but environment may suffer.";
    if(type==="environment") text="AI: Environment protection improved sustainability.";
    if(type==="health") text="AI: Healthcare investment improves citizen satisfaction.";
    if(crisis!=="None") text += ` Crisis Event: ${crisis} occurred!`;

    document.getElementById("aiAdvice").innerText=text;
}

function nextYear(){
    if(currentYear<5){
        currentYear++;
        document.getElementById("yearSelect").value=currentYear;
    } else {
        alert("Simulation completed. Check Final Report.");
    }
}

function updateCitizenMeter(){
    document.getElementById('citizenMeter').innerText = `Citizen Satisfaction: ${citizenSatisfaction.toFixed(1)}%`;
}

function saveYearReport(crisisName){
    yearReports[currentYear-1] = {
        year: currentYear,
        economy:economy,
        environment:environment,
        health:health,
        healthBudget:healthBudget,
        educationBudget:educationBudget,
        infraBudget:infraBudget,
        crisis: crisisName,
        citizenSatisfaction: citizenSatisfaction.toFixed(1)
    };
}

// Initialize
updateSliders();
updateCitizenMeter();