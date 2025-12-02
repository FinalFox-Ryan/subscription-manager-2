export enum BillingCycle {
  MONTHLY = 'Monthly',
  YEARLY = 'Yearly'
}

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  currency: string;
  cycle: BillingCycle;
  startDate: Date;
  endDate?: Date | null;
  color: string;
  autoRenew: boolean;
  order: number;
  type: 'service' | 'category';
}