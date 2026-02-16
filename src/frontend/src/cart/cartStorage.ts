import type { CartItem } from './cartTypes';

const CART_STORAGE_KEY = 'cart_items';
const CART_VERSION = '1';

interface StoredCart {
  version: string;
  items: Array<{
    id: string;
    name: string;
    price: string;
    quantity: number;
  }>;
}

export function saveCart(items: CartItem[]): void {
  try {
    const storedCart: StoredCart = {
      version: CART_VERSION,
      items: items.map((item) => ({
        id: item.id.toString(),
        name: item.name,
        price: item.price.toString(),
        quantity: item.quantity,
      })),
    };
    sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(storedCart));
  } catch (error) {
    console.error('Failed to save cart:', error);
  }
}

export function loadCart(): CartItem[] {
  try {
    const stored = sessionStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];

    const storedCart: StoredCart = JSON.parse(stored);
    if (storedCart.version !== CART_VERSION) {
      sessionStorage.removeItem(CART_STORAGE_KEY);
      return [];
    }

    return storedCart.items.map((item) => ({
      id: BigInt(item.id),
      name: item.name,
      price: BigInt(item.price),
      quantity: item.quantity,
    }));
  } catch (error) {
    console.error('Failed to load cart:', error);
    return [];
  }
}

export function clearCart(): void {
  try {
    sessionStorage.removeItem(CART_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear cart:', error);
  }
}
