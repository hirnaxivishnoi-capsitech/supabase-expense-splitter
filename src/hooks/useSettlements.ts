import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabase-client";
import { useAuth } from "./useAuth";
import type { RecordedSettlement } from "../types";

export interface NewSettlement {
  group_id: string;
  from_user_id: string;
  to_user_id: string;
  amount: number;
  note?: string;
}

interface UseSettlementsResult {
  recordedSettlements: RecordedSettlement[];
  loading: boolean;
  error: string | null;
  recordSettlement: (settlement: NewSettlement) => Promise<boolean>;
  deleteSettlement: (settlementId: string) => Promise<boolean>;
}

export function useSettlements(groupId?: string): UseSettlementsResult {
  const { user } = useAuth();
  const [recordedSettlements, setRecordedSettlements] = useState<RecordedSettlement[]>([]);
  const [loading, setLoading] = useState(Boolean(groupId));
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!groupId) {
      setRecordedSettlements([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await supabase
      .from("settlements")
      .select("*")
      .eq("group_id", groupId)
      .order("settled_at", { ascending: false });
    setError(fetchError?.message ?? null);
    setRecordedSettlements((data as RecordedSettlement[]) ?? []);
    setLoading(false);
  }, [groupId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const recordSettlement = async (settlement: NewSettlement): Promise<boolean> => {
    if (!user) return false;
    setError(null);
    const { error: insertError } = await supabase
      .from("settlements")
      .insert([{
        group_id: settlement.group_id,
        from_user_id: settlement.from_user_id,
        to_user_id: settlement.to_user_id,
        amount: Math.round(settlement.amount * 100) / 100,
        note: settlement.note?.trim() || null,
        created_by: user.id,
      }]);

    if (insertError) {
      setError(insertError.message);
      return false;
    }

    await refresh();
    return true;
  };

  const deleteSettlement = async (settlementId: string): Promise<boolean> => {
    setError(null);
    const { error: deleteError } = await supabase
      .from("settlements")
      .delete()
      .eq("id", settlementId);

    if (deleteError) {
      setError(deleteError.message);
      return false;
    }

    await refresh();
    return true;
  };

  return {
    recordedSettlements,
    loading,
    error,
    recordSettlement,
    deleteSettlement,
  };
}
