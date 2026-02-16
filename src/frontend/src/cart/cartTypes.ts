export interface CartItem {
  id: bigint;
  name: string;
  price: bigint;
  quantity: number;
}

export function calculateLineTotal(item: CartItem): bigint {
  return item.price * BigInt(item.quantity);
}

export function calculateSubtotal(items: CartItem[]): bigint {
  return items.reduce((sum, item) => sum + calculateLineTotal(item), BigInt(0));
}
