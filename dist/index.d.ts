export declare function calculateTip(billAmount: number, tipPercentage: number): number;
export declare function calculateTotal(billAmount: number, tipPercentage: number): number;
export declare function splitBill(totalAmount: number, numberOfPeople: number): number;
export declare function suggestTipPercentage(serviceQuality: 'bad' | 'ok' | 'good' | 'excellent'): number;
export declare function formatCurrency(amount: number, currency?: string): string;
