import { useState } from "react";
import { INITIAL_STATE } from "../data/constants";

export function useFinance() {
  const [data, setData] = useState(INITIAL_STATE);

  const setTransactions = (fn) =>
    setData((d) => ({ ...d, transactions: fn(d.transactions) }));
  const setBudgets = (fn) =>
    setData((d) => ({ ...d, budgets: fn(d.budgets) }));
  const setUsers = (fn) =>
    setData((d) => ({ ...d, users: fn(d.users) }));
  const setMembers = (fn) =>
    setData((d) => ({ ...d, members: fn(d.members) }));

  return { data, setTransactions, setBudgets, setUsers, setMembers };
}