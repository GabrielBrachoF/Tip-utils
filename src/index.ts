// src/index.ts

export function calculateTip(billAmount: number, tipPercentage: number): number {
    const tip = billAmount * (tipPercentage / 100);
    return Math.round(tip * 100) / 100; // Redondear a 2 decimales
}

export function calculateTotal(billAmount: number, tipPercentage: number): number {
    const tip = calculateTip(billAmount, tipPercentage);
    return Math.round((billAmount + tip) * 100) / 100;
}

export function splitBill(totalAmount: number, numberOfPeople: number): number {
    if (numberOfPeople <= 0) {
        throw new Error('El número de personas debe ser mayor a 0');
    }
    return Math.round((totalAmount / numberOfPeople) * 100) / 100;
}

export function suggestTipPercentage(serviceQuality: 'bad' | 'ok' | 'good' | 'excellent'): number {
    const suggestions: Record<string, number> = {
        bad: 10,
        ok: 15,
        good: 18,
        excellent: 25
    };
    return suggestions[serviceQuality];
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(amount);
}