import { Item } from "@/types/Item";
import categories from "@/data/categories";
import { useContext } from "react";
import { FinancialContext } from "@/contexts/FInancialContext";

type Props = {
  item: Item;
};

const ListItem = ({ item }: Props) => {
  const isExpense = categories[item.category].expense;
  const financeCtx = useContext(FinancialContext);

  const handleDeleteFinance = (id: number) => {
    financeCtx?.dispatch({
      type: "remove",
      payload: { id },
    });
  };

  return (
    <div className="mt-5 text-black">
      <table className="w-full border border-gray-300 text-center ">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Data</th>
            <th className="border px-4 py-2">Categoria</th>
            <th className="border px-4 py-2">Título</th>
            <th className="border px-4 py-2">Valor (R$)</th>
            <th className="border px-4 py-2">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-gray-100">
            <td className="border px-4 py-2">
              {new Date(item.date).toLocaleDateString("pt-BR")}
            </td>
            <td className="border px-4 py-2">{item.category}</td>
            <td className="border px-4 py-2">{item.title}</td>
            <td
              className={`border px-4 py-2 font-semibold ${
                isExpense ? "text-red-600" : "text-green-600"
              }`}
            >
              {item.value.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </td>
            <td className="border px-4 py-2">
              <button
                className="bg-red-400 px-2 py-1 rounded-md hover:bg-red-300 hover:scale-105 transition transform cursor-pointer"
                onClick={() => handleDeleteFinance(item.id)}
              >
                Deletar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ListItem;
