"use client";

import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { items, totalPrice, removeFromCart, updateQuantity } = useCart();

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {items.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="border rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <h2 className="font-semibold">{item.product.name}</h2>
                <p>₹{item.product.price}</p>

                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        item.quantity - 1
                      )
                    }
                    className="px-2 border"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        item.quantity + 1
                      )
                    }
                    className="px-2 border"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.product.id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="text-xl font-bold mt-6">
            Total: ₹{totalPrice}
          </div>
        </div>
      )}
    </div>
  );
}