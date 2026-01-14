// Income Tax Calculator for India - FY 2025-26

document.addEventListener('DOMContentLoaded', function() {
    // Toggle deductions section based on tax regime
    const taxRegimeSelect = document.getElementById('taxRegime');
    const deductionsSection = document.getElementById('deductionsSection');
    
    if (taxRegimeSelect) {
        taxRegimeSelect.addEventListener('change', function() {
            if (this.value === 'new') {
                deductionsSection.style.display = 'none';
            } else {
                deductionsSection.style.display = 'block';
            }
        });
    }
});

function calculateIncomeTax() {
    // Get input values
    const annualIncome = parseFloat(document.getElementById('annualIncome').value) || 0;
    const taxRegime = document.getElementById('taxRegime').value;
    const age = document.getElementById('age').value;
    
    // Get deductions (only for old regime)
    const section80C = taxRegime === 'old' ? (parseFloat(document.getElementById('section80C').value) || 0) : 0;
    const section80D = taxRegime === 'old' ? (parseFloat(document.getElementById('section80D').value) || 0) : 0;
    const hra = taxRegime === 'old' ? (parseFloat(document.getElementById('hra').value) || 0) : 0;
    const homeLoanInterest = taxRegime === 'old' ? (parseFloat(document.getElementById('homeLoanInterest').value) || 0) : 0;
    
    // Standard deduction (applicable in both regimes)
    const standardDeduction = 50000;
    
    // Calculate total deductions
    let totalDeductions = standardDeduction;
    if (taxRegime === 'old') {
        totalDeductions += Math.min(section80C, 150000); // Max 1.5 lakhs
        totalDeductions += Math.min(section80D, 50000); // Max 50k
        totalDeductions += hra;
        totalDeductions += Math.min(homeLoanInterest, 200000); // Max 2 lakhs
    }
    
    // Calculate taxable income
    const taxableIncome = Math.max(0, annualIncome - totalDeductions);
    
    // Calculate tax based on regime and age
    let incomeTax = 0;
    
    if (taxRegime === 'new') {
        // New Tax Regime FY 2025-26
        if (taxableIncome <= 300000) {
            incomeTax = 0;
        } else if (taxableIncome <= 700000) {
            incomeTax = (taxableIncome - 300000) * 0.05;
        } else if (taxableIncome <= 1000000) {
            incomeTax = 20000 + (taxableIncome - 700000) * 0.10;
        } else if (taxableIncome <= 1200000) {
            incomeTax = 50000 + (taxableIncome - 1000000) * 0.15;
        } else if (taxableIncome <= 1500000) {
            incomeTax = 80000 + (taxableIncome - 1200000) * 0.20;
        } else {
            incomeTax = 140000 + (taxableIncome - 1500000) * 0.30;
        }
        
        // Section 87A rebate for new regime
        if (taxableIncome <= 700000) {
            incomeTax = Math.max(0, incomeTax - 25000);
        }
    } else {
        // Old Tax Regime
        let basicExemption = 250000;
        if (age === '60to80') {
            basicExemption = 300000; // Senior citizen
        } else if (age === 'above80') {
            basicExemption = 500000; // Super senior citizen
        }
        
        if (taxableIncome <= basicExemption) {
            incomeTax = 0;
        } else if (taxableIncome <= 500000) {
            incomeTax = (taxableIncome - basicExemption) * 0.05;
        } else if (taxableIncome <= 1000000) {
            incomeTax = (500000 - basicExemption) * 0.05 + (taxableIncome - 500000) * 0.20;
        } else {
            incomeTax = (500000 - basicExemption) * 0.05 + 500000 * 0.20 + (taxableIncome - 1000000) * 0.30;
        }
        
        // Section 87A rebate for old regime
        if (taxableIncome <= 500000) {
            incomeTax = Math.max(0, incomeTax - 12500);
        }
    }
    
    // Calculate cess (4%)
    const cess = incomeTax * 0.04;
    const totalTax = incomeTax + cess;
    const monthlyTax = totalTax / 12;
    const netIncome = annualIncome - totalTax;
    
    // Display results
    displayResults(annualIncome, totalDeductions, taxableIncome, incomeTax, cess, totalTax, monthlyTax, netIncome);
}

function displayResults(grossIncome, totalDeductions, taxableIncome, incomeTax, cess, totalTax, monthlyTax, netIncome) {
    document.getElementById('result').style.display = 'block';
    
    document.getElementById('grossIncome').textContent = formatCurrency(grossIncome);
    document.getElementById('totalDeductions').textContent = formatCurrency(totalDeductions);
    document.getElementById('taxableIncome').textContent = formatCurrency(taxableIncome);
    document.getElementById('incomeTax').textContent = formatCurrency(incomeTax);
    document.getElementById('cess').textContent = formatCurrency(cess);
    document.getElementById('totalTax').textContent = formatCurrency(totalTax);
    document.getElementById('monthlyTax').textContent = formatCurrency(monthlyTax);
    document.getElementById('netIncome').textContent = formatCurrency(netIncome);
    
    // Scroll to result
    document.getElementById('result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN', {
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
    });
}

function resetForm() {
    document.getElementById('annualIncome').value = '800000';
    document.getElementById('taxRegime').value = 'old';
    document.getElementById('section80C').value = '0';
    document.getElementById('section80D').value = '0';
    document.getElementById('hra').value = '0';
    document.getElementById('homeLoanInterest').value = '0';
    document.getElementById('age').value = 'below60';
    document.getElementById('result').style.display = 'none';
    document.getElementById('deductionsSection').style.display = 'block';
}
