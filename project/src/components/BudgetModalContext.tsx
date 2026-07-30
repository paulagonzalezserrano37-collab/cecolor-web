import { createContext, useContext } from 'react';

export interface BudgetModalContextValue {
  openModal: (service?: string) => void;
}

const BudgetModalContext = createContext<BudgetModalContextValue | null>(null);

export function useBudgetModal() {
  const ctx = useContext(BudgetModalContext);
  if (!ctx) {
    return { openModal: () => {} };
  }
  return ctx;
}

export default BudgetModalContext;
