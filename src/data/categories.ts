export type CategoryKey = 'salary' | 'food' | 'health' | 'others' | 'freelancer'; 

export type Category = {
  title: string;
  expense: boolean;
};

const categories: Record<CategoryKey, Category> = {
  food: { title: 'Alimentação', expense: true },
  salary: { title: 'Salário', expense: false },
  freelancer: { title: 'freelancer', expense: false },
  health: { title: 'Saúde', expense: true },
  others: { title: 'Outros', expense: true },

};

export default categories;