import DetailsArea from "@/components/Details/DetailsArea";
import FormArea from "@/components/Form/FormArea";
import Header from "@/components/Header";
import ListArea from "@/components/ListItens/ListArea";
import { FinancialProvider } from "@/contexts/FInancialContext";

export default function Home() {
  return (

    <div className="w-full min-h-screen bg-white">
      <Header/>
      <FinancialProvider>
        <div className="bg-white rounded-lg shadow-md p-4 max-w-7xl mx-auto mt-10 relative z-10 ">
          <DetailsArea/>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 w-full max-w-7xl mx-auto mt-5 relative z-10">
          <FormArea/>
          <ListArea/>
        </div>
      </FinancialProvider>


    </div>
  );
}
