"use strict";
// src/index.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateTip = calculateTip;
exports.calculateTotal = calculateTotal;
exports.splitBill = splitBill;
exports.suggestTipPercentage = suggestTipPercentage;
exports.formatCurrency = formatCurrency;
function calculateTip(billAmount, tipPercentage) {
    const tip = billAmount * (tipPercentage / 100);
    return Math.round(tip * 100) / 100; // Redondear a 2 decimales
}
function calculateTotal(billAmount, tipPercentage) {
    const tip = calculateTip(billAmount, tipPercentage);
    return Math.round((billAmount + tip) * 100) / 100;
}
function splitBill(totalAmount, numberOfPeople) {
    if (numberOfPeople <= 0) {
        throw new Error('El número de personas debe ser mayor a 0');
    }
    return Math.round((totalAmount / numberOfPeople) * 100) / 100;
}
function suggestTipPercentage(serviceQuality) {
    const suggestions = {
        bad: 10,
        ok: 15,
        good: 18,
        excellent: 25
    };
    return suggestions[serviceQuality];
}
function formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(amount);
}
