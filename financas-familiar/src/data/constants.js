export const MONTHS = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];

export const CATEGORIES_INCOME = ["Salário","Freelance","Investimentos","Aluguel","Outros"];

export const CATEGORIES_EXPENSE = [
  "Moradia","Alimentação","Transporte","Saúde",
  "Educação","Lazer","Vestuário","Serviços","Outros"
];

export const CHART_COLORS = [
  "#4F87FF","#34D399","#F59E0B","#EF4444",
  "#A78BFA","#FB923C","#60A5FA","#F472B6","#2DD4BF"
];

export const CURRENT_MONTH = new Date().getMonth();
export const CURRENT_YEAR  = new Date().getFullYear();

export const INITIAL_STATE = {
  users: [
    { id: 1, name: "Admin", email: "admin@familia.com", password: "1234", role: "admin", avatar: "A" }
  ],
  members: [
    { id: 1, name: "Admin", role: "admin" }
  ],
  transactions: [
    { id: 1,  type: "income",  category: "Salário",      description: "Salário Março",   amount: 5000, date: "2026-03-05", month: 2, year: 2026, memberId: 1 },
    { id: 2,  type: "expense", category: "Moradia",      description: "Aluguel",         amount: 1200, date: "2026-03-01", month: 2, year: 2026, memberId: 1 },
    { id: 3,  type: "expense", category: "Alimentação",  description: "Supermercado",    amount: 650,  date: "2026-03-03", month: 2, year: 2026, memberId: 1 },
    { id: 4,  type: "expense", category: "Transporte",   description: "Combustível",     amount: 300,  date: "2026-03-04", month: 2, year: 2026, memberId: 1 },
    { id: 5,  type: "income",  category: "Freelance",    description: "Projeto Web",     amount: 1500, date: "2026-03-10", month: 2, year: 2026, memberId: 1 },
    { id: 6,  type: "expense", category: "Lazer",        description: "Cinema + Jantar", amount: 220,  date: "2026-03-07", month: 2, year: 2026, memberId: 1 },
    { id: 7,  type: "expense", category: "Saúde",        description: "Farmácia",        amount: 180,  date: "2026-03-08", month: 2, year: 2026, memberId: 1 },
    { id: 8,  type: "income",  category: "Salário",      description: "Salário Fev",     amount: 5000, date: "2026-02-05", month: 1, year: 2026, memberId: 1 },
    { id: 9,  type: "expense", category: "Moradia",      description: "Aluguel",         amount: 1200, date: "2026-02-01", month: 1, year: 2026, memberId: 1 },
    { id: 10, type: "expense", category: "Alimentação",  description: "Mercado",         amount: 580,  date: "2026-02-10", month: 1, year: 2026, memberId: 1 },
  ],
  budgets: [
    { id: 1, category: "Moradia",     limit: 1500, month: 2, year: 2026 },
    { id: 2, category: "Alimentação", limit: 800,  month: 2, year: 2026 },
    { id: 3, category: "Transporte",  limit: 400,  month: 2, year: 2026 },
    { id: 4, category: "Lazer",       limit: 300,  month: 2, year: 2026 },
    { id: 5, category: "Saúde",       limit: 250,  month: 2, year: 2026 },
  ],
};