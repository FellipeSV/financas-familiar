export const fmt = (value) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

export const fmtDate = (dateStr) =>
  new Date(dateStr + "T12:00:00").toLocaleDateString("pt-BR");

export const getMonthTransactions = (transactions, month, year) =>
  transactions.filter((t) => t.month === month && t.year === year);

export const sumByType = (transactions, type) =>
  transactions.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0);