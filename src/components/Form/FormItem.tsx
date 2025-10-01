import { FinancialContext } from "@/contexts/FInancialContext";
import categories, { CategoryKey } from "@/data/categories";
import { useContext, useState } from "react";

const FormItem = () => {
  const [date, setDate] = useState<string>("");
  const [category, setCategory] = useState<CategoryKey | "">("");
  const [title, setTitle] = useState<string>("");
  const [value, setValue] = useState<string>("");

  const financeCtx = useContext(FinancialContext);

  const handleAddFinance = () => {
    if (!category || Number(value) < 0) {
      alert("Selecione uma categoria válida e o valor não pode ser negativo");
      return;
    }

    const [year, month, day] = date.split("-").map(Number);
    const localDate = new Date(year, month - 1, day); // mês começa do zero

    financeCtx?.dispatch({
      type: "add",
      payload: {
        date: localDate,
        title: title,
        category: category,
        value: Number(value),
      },
    });

    setDate("");
    setCategory("");
    setTitle("");
    setValue("");
  };

  return (
    <div className="flex justify-around items-center gap-15 mb-2 text-black">
      <div className="w-1/5 text-center">
        <input
          type="date"
          className=" border rounded px-2 py-1 w-full"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>
      <div className="w-1/5 text-center">
        <select
          className="border rounded px-2 py-1 w-full"
          onChange={(e) => setCategory(e.target.value as CategoryKey)}
          value={category ?? ""}
          required
        >
          <option value="">Opções</option>
          {Object.entries(categories).map(([key, value]) => (
            <option key={key} value={key}>
              {value.title}
            </option>
          ))}
        </select>
      </div>
      <div className="w-1/5 text-center">
        <input
          type="text"
          placeholder="Título"
          value={title}
          className=" border rounded px-2 py-1 w-full"
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="w-1/5 text-center">
        <input
          type="number"
          placeholder="Valor"
          value={value}
          className=" border rounded px-2 py-1 w-full"
          onChange={(e) => setValue(e.target.value)}
          required
        />
      </div>
      <div className="w-1/5">
        <button
          type="button"
          className="border rounded px-2 py-1 bg-blue-300 w-30"
          onClick={() => handleAddFinance()}
        >
          Adicionar
        </button>
      </div>
    </div>
  );
};

export default FormItem;
