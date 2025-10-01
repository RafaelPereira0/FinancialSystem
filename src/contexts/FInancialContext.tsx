import categories from "@/data/categories";
import { items } from "@/data/items";
import {
  FinancialReducer,
  FinancialsActions,
} from "@/reducers/FinancialReducer";
import { Item } from "@/types/Item";
import {
  createContext,
  Dispatch,
  ReactNode,
  useMemo,
  useReducer,
  useState,
} from "react";

type ResumoType = {
  receita: number;
  despesa: number;
};

type FinancialContextType = {
  itens: Item[];
  itensDoMes: Item[];
  dispatch: Dispatch<FinancialsActions>;
  resumo: ResumoType;
  currentMonth: string;
  setCurrentMonth: (month: string) => void;
};


export const FinancialContext = createContext<FinancialContextType | null>(
  null
);

export const FinancialProvider = ({ children }: { children: ReactNode }) => {
  const [itens, dispatch] = useReducer(FinancialReducer, items);

  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
      2,
      "0"
    )}`;
  });

  const itensDoMes = useMemo(() => {
  return itens.filter(item => item.date.slice(0, 7) === currentMonth);
}, [itens, currentMonth]);


  const resumo = useMemo(() => {
    let receita = 0;
    let despesa = 0;

    for (let item of itensDoMes) {
      if (categories[item.category]?.expense) {
        despesa += item.value;
      } else {
        receita += item.value;
      }
    }

    return { receita, despesa };
  }, [itensDoMes]);

  return (
    <FinancialContext.Provider
       value={{ itens, itensDoMes, dispatch, resumo, currentMonth, setCurrentMonth }}
    >
      {children}
    </FinancialContext.Provider>
  );
};
