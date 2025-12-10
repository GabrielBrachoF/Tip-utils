export declare function calculateTip(billAmount: number, tipPercentage: number): number;
export declare function calculateTotal(billAmount: number, tipPercentage: number): number;
export declare function splitBill(totalAmount: number, numberOfPeople: number): number;
export declare function suggestTipPercentage(serviceQuality: 'bad' | 'ok' | 'good' | 'excellent'): number;
export declare function formatCurrency(amount: number, currency?: string): string;
/**
 * Calcula propina rápida (redondea el total a un número "bonito")
 * @param billAmount - Monto de la cuenta
 * @param tipPercentage - Porcentaje de propina
 * @returns Total redondeado al siguiente múltiplo de 5
 */
export declare function quickTip(billAmount: number, tipPercentage: number): number;
