import { useForm, UseFormReturnType } from '@mantine/form';

export enum PayType {
  PAYBILL = 'paybill',
  POCHI = 'pochi',
  TILL = 'till',
}

export type FormPayValues = {
  id: string;
  name: string;
  existing: string;
  phone: string;
  existingPhone: string;
  till: string;
  existingTill: string;
  payBill: string;
  existingPayBill: string;
  accountNo: string;
  existingAccountNo: string;
  amount: string;
};

export type FormPay = UseFormReturnType<
  FormPayValues,
  (values: FormPayValues) => FormPayValues
>;

export const useFormPay = () => {
  const form = useForm({
    initialValues: {
      id: 'UL3DJ4IZBM',
      name: '',
      existing: '',
      phone: '',
      existingPhone: '',
      till: '',
      existingTill: '',
      payBill: '',
      existingPayBill: '',
      accountNo: '',
      existingAccountNo: '',
      amount: '',
    },
  });

  return { form };
};
