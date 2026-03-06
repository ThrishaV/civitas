function generateYearReport(){
    const lastReport = yearReports[currentYear-1];
    if(!lastReport){ alert("No data for this year!"); return; }

    let text = `<h3>Year ${lastReport.year} Report</h3>`;
    text += `Economy Score: ${lastReport.economy}<br>`;
    text += `Environment Score: ${lastReport.environment}<br>`;
    text += `Health Score: ${lastReport.health}<br>`;
    text += `Health Budget: ${lastReport.healthBudget}%<br>`;
    text += `Education Budget: ${lastReport.educationBudget}%<br>`;
    text += `Infrastructure Budget: ${lastReport.infraBudget}%<br>`;
    text += `Citizen Satisfaction: ${lastReport.citizenSatisfaction}%<br>`;
    text += `Crisis Event: ${lastReport.crisis}<br>`;

    document.getElementById('reportOutput').innerHTML = text;
}

function generateFinalReport(){
    let text = `<h3>Final 5-Year Governance Report</h3>`;
    let totalSatisfaction = 0;

    yearReports.forEach(r=>{
        text += `<br><strong>Year ${r.year}</strong><br>`;
        text += `Economy: ${r.economy}<br>`;
        text += `Environment: ${r.environment}<br>`;
        text += `Health: ${r.health}<br>`;
        text += `Budgets - Health: ${r.healthBudget}%, Education: ${r.educationBudget}%, Infrastructure: ${r.infraBudget}%<br>`;
        text += `Crisis Event: ${r.crisis}<br>`;
        text += `Citizen Satisfaction: ${r.citizenSatisfaction}%<br>`;
        totalSatisfaction += parseFloat(r.citizenSatisfaction);
    });

    const avgSatisfaction = (totalSatisfaction / yearReports.length).toFixed(1);
    text += `<br><strong>Average Citizen Satisfaction: ${avgSatisfaction}%</strong>`;

    document.getElementById('reportOutput').innerHTML = text;
}