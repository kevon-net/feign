import { create } from 'zustand';
import type { RecipientGet } from '@repo/types/models/recipient';

export type RecipientsValue = RecipientGet[] | null | undefined;

interface RecipientState {
  recipients: RecipientsValue;
  deleted: RecipientGet[];
  setRecipients: (data: RecipientsValue) => void;
  setDeletedRecipients: (data: RecipientsValue) => void;
  clearRecipients: () => void;
  clearDeletedRecipients: () => void;
  addRecipient: (data: RecipientGet) => void;
  updateRecipient: (data: RecipientGet) => void;
  deleteRecipient: (data: RecipientGet) => void;
}

export const useStoreRecipient = create<RecipientState>((set) => ({
  recipients: undefined,
  deleted: [],

  setRecipients: (data) => {
    set({ recipients: data });
  },

  setDeletedRecipients: (data) => {
    set({ deleted: data || [] });
  },

  clearRecipients: () => {
    set({ recipients: [] });
  },

  clearDeletedRecipients: () => {
    set({ deleted: [] });
  },

  addRecipient: (data) => {
    set((state) => ({
      recipients: [...(state.recipients ?? []), data],
    }));
  },

  updateRecipient: (data) => {
    set((state) => ({
      recipients:
        state.recipients?.map((i) => (i.id === data.id ? { ...data } : i)) ??
        undefined,
    }));
  },

  deleteRecipient: (data) => {
    set((state) => ({
      deleted: [...state.deleted, data],
      recipients:
        state.recipients?.filter((i) => i.id !== data.id) ?? undefined,
    }));
  },
}));
