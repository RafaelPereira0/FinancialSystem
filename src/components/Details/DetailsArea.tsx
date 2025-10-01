import { useContext } from "react";
import { FinancialContext } from "@/contexts/FInancialContext";
import { format, addMonths, subMonths } from "date-fns";
import { ptBR } from "date-fns/locale";

const DetailsArea = () => {
  const context = useContext(FinancialContext);
  if (!context) return null;

  const { resumo, currentMonth, setCurrentMonth } = context;

  const saldo = resumo.receita - resumo.despesa;
  const saldoColor = saldo < 0 ? "text-red-600" : "text-green-600";

  const handlePrevMonth = () => {
    const [year, month] = currentMonth.split("-").map(Number);
    const prevDate = subMonths(new Date(year, month - 1, 1), 1); // subtrai 1 mês
    setCurrentMonth(
      `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(
        2,
        "0"
      )}`
    );
  };

  const handleNextMonth = () => {
    const [year, month] = currentMonth.split("-").map(Number);
    const nextDate = addMonths(new Date(year, month - 1, 1), 1); // adiciona 1 mês
    setCurrentMonth(
      `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(
        2,
        "0"
      )}`
    );
  };


  const [year, month] = currentMonth.split("-").map(Number);
  const monthLabel = format(new Date(year, month - 1, 1), "MMMM 'de' yyyy", {
    locale: ptBR,
  });

  return (
    <div className="flex flex-col md:flex-row justify-around items-center bg-white shadow-md rounded-lg p-4 mt-6 max-w-7xl mx-auto text-black">
      <div className="flex items-center space-x-4 mb-4 md:mb-0">
        <button
          onClick={handlePrevMonth}
          className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-500"
        >
          ←
        </button>
        <span className="text-lg font-semibold capitalize">{monthLabel}</span>
        <button
          onClick={handleNextMonth}
          className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-500"
        >
          →
        </button>
      </div>

      <div className="flex space-x-8 text-sm sm:text-base">
        <div>
          <p className="text-gray-600">Receitas</p>
          <p className="font-bold text-green-600">
            R$ {resumo.receita.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-gray-600">Despesas</p>
          <p className="font-bold text-red-600">
            R$ {resumo.despesa.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-gray-600">Balanço</p>
          <p className={`font-bold ${saldoColor}`}>R$ {saldo.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default DetailsArea;
