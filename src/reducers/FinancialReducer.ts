import { CategoryKey } from "@/data/categories"
import { Item } from "@/types/Item"

type AddFinance = {
    type: 'add',
    payload: {
        date: Date | string,
        category: CategoryKey,
        title: string,
        value: number
    }
}

type RemoveFinance = {
    type: 'remove',
    payload: {
        id: number
    }
}

export type FinancialsActions = AddFinance | RemoveFinance

export const FinancialReducer = (items: Item[], action: FinancialsActions) => {
  switch (action.type) {
    case 'add':

      const dateStr =
        action.payload.date instanceof Date
          ? action.payload.date.toISOString().slice(0, 10)
          : action.payload.date;
      return [
        ...items,
        {
          id: items.length + 1,
          title: action.payload.title,
          category: action.payload.category,
          date: dateStr,
          value: action.payload.value,
        },
      ];

    case 'remove':
      return items.filter((p) => p.id !== action.payload.id);

    default:
      return items;
  }
};
