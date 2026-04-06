'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

// ✅ LOCAL PRODUCT TYPE (NO SUPABASE)
type Product = {
  id: string;
  name: string;
  price: number;
  image_url: string;
};

// ✅ STATIC PRODUCT
const product: Product & {
  description: string;
  stock: number;
} = {
  id: 'tshirt-001',
  name: 'Minimal Black T-Shirt',
  price: 499,
  image_url: '/tshirt.png',
  description:
    'Premium cotton t-shirt. Comfortable, breathable, perfect for everyday wear.',
  stock: 20,
};

export default function Home() {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const handleAddToCart = () => {
    // ✅ Pass only required fields (no DB type)
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url,
      },
      quantity
    );

    toast({
      title: 'Added to cart',
      description: `${quantity} item(s) added to your cart`,
    });
  };

  const handleBuyNow = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url,
      },
      quantity
    );

    router.push('/checkout');
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">

          {/* IMAGE */}
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            <Badge className="absolute top-4 left-4 bg-green-600">
              In Stock
            </Badge>
          </div>

          {/* DETAILS */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <span className="text-sm text-gray-600">
                  (4.9/5 from 128 reviews)
                </span>
              </div>

              <h1 className="text-4xl font-bold">{product.name}</h1>
              <p className="text-3xl font-bold text-green-600">
                ₹{product.price}
              </p>
            </div>

            <p className="text-lg text-gray-700">{product.description}</p>

            {/* QUANTITY */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  -
                </button>

                <span className="px-6 py-2 font-semibold border-x">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              <span className="text-sm text-gray-600">
                {product.stock} items available
              </span>
            </div>

            {/* ACTIONS */}
            <div className="space-y-3">
              <Button
                onClick={handleBuyNow}
                size="lg"
                className="w-full text-lg h-14"
              >
                Buy Now
              </Button>

              <Button
                onClick={handleAddToCart}
                variant="outline"
                size="lg"
                className="w-full text-lg h-14"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
            </div>

            {/* TRUST */}
            <div className="grid gap-4 pt-6 border-t">
              <div className="flex gap-3">
                <Truck className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold">Free Shipping</h3>
                  <p className="text-sm text-gray-600">
                    On orders above ₹499
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <RefreshCw className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold">Easy Returns</h3>
                  <p className="text-sm text-gray-600">
                    7-day return policy
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Shield className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold">Secure Payment</h3>
                  <p className="text-sm text-gray-600">
                    100% secure transactions
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}