import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabase-client";
import type { Expense } from "../types";

export interface NewExpense {
  group_id: string;
  payer_id: string;
  amount: number;
  description: string;
  date?: string;
  participant_ids: string[];
}


interface UseExpensesResult {
  expenses: Expense[];
  loading: boolean;
  error: string | null;
  addExpense: (expense: NewExpense) => Promise<Expense | null>;
}

export function useExpenses(
  groupId?: string
): UseExpensesResult {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(Boolean(groupId));
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!groupId) {
      setExpenses([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    const { data, error: expenseError } = await supabase
      .from("expenses")
      .select("*")
      .eq("group_id", groupId)
      .order("date", { ascending: false });
    setError(expenseError?.message ?? null);
    setExpenses((data as Expense[]) ?? []);
    setLoading(false);
  }, [groupId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const addExpense = async (expense: NewExpense): Promise<Expense | null> => {
    const { participant_ids, ...expenseRow } = expense;
    setError(null);
    const { data, error: expenseError } = await supabase
      .from("expenses")
      .insert([{
        ...expenseRow,
        date: expenseRow.date ?? new Date().toISOString().slice(0, 10),
      }])
      .select("*")
      .single();

    if (expenseError || !data) {
      setError(expenseError?.message ?? "Unable to add expense");
      return null;
    }

    if (participant_ids.length > 0) {
      const totalCents = Math.round(Number(expense.amount) * 100);
      const baseCents = Math.floor(totalCents / participant_ids.length);
      const remainder = totalCents - baseCents * participant_ids.length;
      const participants = participant_ids.map((user_id, index) => ({
        expense_id: data.id,
        user_id,
        amount_owed: (baseCents + (index < remainder ? 1 : 0)) / 100,
      }));
      const { error: participantError } = await supabase
        .from("expense_participants")
        .insert(participants);
      if (participantError) {
        setError(participantError.message);
        await refresh();
        return null;
      }
    }

    await refresh();
    return data as Expense;
  };

  return {
    expenses,
    loading,
    error,
    addExpense,
  };
}