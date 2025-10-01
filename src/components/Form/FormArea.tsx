import FormHeader from "./FormHeader";
import FormItem from "./FormItem";

const FormArea = () => {
  
  return (
    <div className="container mx-auto">
      <form action="" className="bg-gray-100 py-4 px-6 rounded-t-lg">
        <div className="flex justify-around items-center mb-2">
            <FormHeader tdForm="Data" />
            <FormHeader tdForm="Categoria" />
            <FormHeader tdForm="Título" />
            <FormHeader tdForm="Valor" />
            <FormHeader />
        </div>
        <div className="flex justify-around items-center mb-2">
            <FormItem/>
        </div>
        
      </form>
    </div>
  );
};

export default FormArea;
