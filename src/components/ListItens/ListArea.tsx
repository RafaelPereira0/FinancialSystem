import { useContext } from "react";
import { FinancialContext } from "@/contexts/FInancialContext";
import ListItem from "./ListItem";

const ListArea = () => {
  const financeCtx = useContext(FinancialContext);
  if (!financeCtx) return null;

  const { itensDoMes } = financeCtx;

  return (
    <div className="container mx-auto text-black">
      <h2 className="text-2xl m-3">Lista de entradas/saídas</h2>
      {itensDoMes.length > 0 ? (
        itensDoMes.map((item) => <ListItem key={item.id} item={item} />)
      ) : (
        <p className="text-center py-4">Sem finanças cadastradas</p>
      )}
    </div>
  );
};

export default ListArea;
