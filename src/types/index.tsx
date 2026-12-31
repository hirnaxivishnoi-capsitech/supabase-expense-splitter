export interface User {
  id: string;
  email: string | null;
  phone?: string | null;
  name: string;
  created_at: string;
}

export interface Group {
  id: string;
  name: string;
  created_by: string;
  created_at: string;
  archived_at?: string | null;
}

export interface GroupMember {
  id: string;
  group_id: string;
  user_id: string;
  joined_at: string;
}

export interface Expense {
  id: string;
  group_id: string;
  payer_id: string;
  amount: number;
  description: string;
  date: string;
  created_at: string;
}

export interface ExpenseParticipant {
  id: string;
  expense_id: string;
  user_id: string;
  amount_owed: number;
}

export interface GroupMemberWithUser extends GroupMember {
  user: User;
}

export interface ExpenseWithParticipants extends Expense {
  participants: ExpenseParticipant[];
}

export interface Balance {
  userId: string;
  userName: string;
  balance: number;
}

export interface Settlement {
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  toUserName: string;
  amount: number;
}

export interface RecordedSettlement {
  id: string;
  group_id: string;
  from_user_id: string;
  to_user_id: string;
  amount: number;
  note?: string | null;
  settled_at: string;
  created_by: string;
}