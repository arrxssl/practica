export interface CartItem {
  id: number;
  title: string;
  price: number;
  discont_price: number | null;
  image: string;
  quantity: number;
}

const CART_COOKIE_NAME = 'cart';

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  
  const cookies = document.cookie.split(';');
  const cartCookie = cookies.find(cookie => cookie.trim().startsWith(`${CART_COOKIE_NAME}=`));
  
  if (!cartCookie) return [];
  
  try {
    const cartData = decodeURIComponent(cartCookie.split('=')[1]);
    return JSON.parse(cartData);
  } catch {
    return [];
  }
}

export function setCart(cart: CartItem[]): void {
  if (typeof window === 'undefined') return;
  
  const cartData = JSON.stringify(cart);
  const expires = new Date();
  expires.setTime(expires.getTime() + 30 * 24 * 60 * 60 * 1000); 
  document.cookie = `${CART_COOKIE_NAME}=${encodeURIComponent(cartData)};expires=${expires.toUTCString()};path=/`;
}

export function addToCart(product: Omit<CartItem, 'quantity'>): void {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  setCart(cart);
}

export function removeFromCart(productId: number): void {
  const cart = getCart();
  const filteredCart = cart.filter(item => item.id !== productId);
  setCart(filteredCart);
}

export function updateCartItemQuantity(productId: number, quantity: number): void {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);
  
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      setCart(cart);
    }
  }
}

export function getCartItemCount(): number {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotal(): number {
  const cart = getCart();
  return cart.reduce((total, item) => {
    const price = item.discont_price && item.discont_price < item.price 
      ? item.discont_price 
      : item.price;
    return total + (price * item.quantity);
  }, 0);
}

export function isInCart(productId: number): boolean {
  const cart = getCart();
  return cart.some(item => item.id === productId);
}

export function clearCart(): void {
  setCart([]);
}

