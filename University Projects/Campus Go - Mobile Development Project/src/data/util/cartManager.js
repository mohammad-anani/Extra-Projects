//Combination of product, its size and extras
export function getConfigurationKey(productId, size, extras = []) {
  const normalizedExtras = [...extras].sort();

  return JSON.stringify({
    productId,
    size,
    extras: normalizedExtras,
  });
}

// Compare 2 combinations
export function isSameConfiguration(item, productId, size, extras) {
  return item.configurationKey === getConfigurationKey(productId, size, extras);
}

export function addToCart(
  cart,
  product,
  store,
  quantity,
  size = null,
  extras = [],
) {
  const configurationKey = getConfigurationKey(product.id, size, extras);

  const existingItem = cart.items.find(
    (item) => item.configurationKey === configurationKey,
  );

  let newItems;

  if (existingItem) {
    newItems = cart.items.map((item) =>
      item.configurationKey === configurationKey
        ? { ...item, quantity: item.quantity + quantity }
        : item,
    );
  } else {
    newItems = [
      ...cart.items,
      {
        product,
        quantity,
        size,
        extras: [...extras],
        configurationKey,
      },
    ];
  }

  const updatedCart = {
    ...cart,
    items: newItems,
    store,
  };

  return updatedCart;
}

export function addToPrintingCart(
  printingCart,
  documentName,
  pages,
  copies,
  printColor,
  sides,
  binding,
) {
  const newItem = { documentName, pages, copies, printColor, sides, binding };

  if (printingCart.items.length === 0) {
    return { ...printingCart, items: [newItem] };
  }

  const existingItem = printingCart.items.find(
    (t) => t.documentName === documentName,
  );

  if (existingItem)
    return {
      ...printingCart,
      items: printingCart.items.map((item) =>
        item.documentName === documentName ? newItem : item,
      ),
    };

  return { ...printingCart, items: [...printingCart.items, newItem] };
}

export function removeFromPrintingCart(printingCart, documentName) {
  const newItems = printingCart.items.filter(
    (item) => item.documentName !== documentName,
  );

  const updatedCart = {
    ...printingCart,
    items: newItems,
  };

  return updatedCart;
}

export function removeFromCart(cart, productId, size = null, extras = []) {
  const newItems = cart.items.filter(
    (item) => !isSameConfiguration(item, productId, size, extras),
  );

  const updatedCart = {
    ...cart,
    store: newItems?.length === 0 ? { id: -1 } : cart.store,
    items: newItems,
  };

  return updatedCart;
}

//Calculate item total price by its price, size price, extras price
export function getItemUnitPrice(item) {
  const product = item.product;

  const sizePrice =
    product.sizes?.find((size) => size.name === item.size)?.price ?? 0;

  const extrasPrice = (item.extras ?? []).reduce((total, extraName) => {
    const extra = product.extras?.find((option) => option.name === extraName);

    return total + (extra?.price ?? 0);
  }, 0);

  return product.price + sizePrice + extrasPrice;
}

export function clearCart() {
  const updatedCart = {
    store: { id: -1 },
    items: [],
  };

  return updatedCart;
}

export function clearPrintingCart() {
  const updatedCart = {
    items: [],
  };

  return updatedCart;
}

export const PRINTING_PRICES = {
  bw: 0.05,
  color: 0.25,
  spiral: 1.5,
};

//Calculate printing item total price by its pages, copies, print color and binding
export function getPrintingItemPrice(item) {
  const pricePerPage = PRINTING_PRICES[item.printColor];
  const bindingPrice = item.binding === "spiral" ? PRINTING_PRICES.spiral : 0;

  return item.pages * item.copies * pricePerPage + bindingPrice * item.copies;
}
