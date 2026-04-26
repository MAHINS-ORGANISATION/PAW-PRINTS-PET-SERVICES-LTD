export type OrderLine = {
  id: string;
  kind: 'product' | 'service';
  name: string;
  quantity: string;
  unit: string;
  detail?: string;
};
