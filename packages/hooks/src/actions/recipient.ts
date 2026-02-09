import { useStoreRecipient } from '@repo/libraries/zustand/stores/recipient';
import { useStoreSession } from '@repo/libraries/zustand/stores/session';
import { RecipientGet } from '@repo/types/models/recipient';
import { Status, SyncStatus } from '@repo/types/models/enums';
import { generateUUID } from '@repo/utilities/generators';
import { useNotification } from '@repo/hooks/notification';
import { Variant } from '@repo/types/enums';

export const useRecipientActions = () => {
  const { session } = useStoreSession();
  const { addRecipient, updateRecipient, deleteRecipient } =
    useStoreRecipient();
  const { showNotification } = useNotification();

  const recipientCreate = (params: Partial<RecipientGet>) => {
    if (!session) return;

    const id = generateUUID();
    const now = new Date();

    const newRecipient: RecipientGet = {
      id: params.id || id,
      name: params.name || '',
      phone: params.phone || '',
      till: params.till || '',
      payBill: params.payBill || '',
      accountNo: params.accountNo || '',
      status: params.status || Status.ACTIVE,
      sync_status: SyncStatus.PENDING,
      created_at: new Date(params.created_at || now).toISOString() as any,
      updated_at: new Date(params.updated_at || now).toISOString() as any,
    };

    addRecipient(newRecipient);
    showNotification({
      variant: Variant.SUCCESS,
      title: 'Recipient Added',
      desc: `'${newRecipient.name}' has been added`,
    });
  };

  const recipientUpdate = (params: RecipientGet) => {
    if (!session) return;

    const now = new Date();

    const newRecipient: RecipientGet = {
      ...params,
      sync_status: SyncStatus.PENDING,
      created_at: new Date(params.created_at).toISOString() as any,
      updated_at: new Date(now).toISOString() as any,
    };

    updateRecipient(newRecipient);
    showNotification({
      variant: Variant.SUCCESS,
      title: 'Recipient Updated',
      desc: `'${newRecipient.name}' has been updated`,
    });
  };

  const recipientDelete = (params: RecipientGet) => {
    if (!session) return;

    const now = new Date();

    deleteRecipient({
      ...params,
      sync_status: SyncStatus.DELETED,
      created_at: new Date(params.created_at).toISOString() as any,
      updated_at: new Date(now).toISOString() as any,
    });
  };

  return { recipientCreate, recipientUpdate, recipientDelete };
};
