'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart } from '@/store/cartSlice';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { RootState } from '@/store/store';

const Cart = () => {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state: RootState) => state.cart);

  const subtotal = cartItems
    .reduce((acc, item) => acc + item.attributes.price * item.quantity, 0)
    .toFixed(2);

  const handleRemove = (id: string) => {
    dispatch(removeFromCart({ id }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8 text-center">Your Cart</h2>

      <Card className="shadow-lg">
        <CardHeader className="border-b border-gray-200">
          <CardTitle className="text-xl font-semibold">Cart Items</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-500">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center justify-between hover:bg-gray-50 p-4 rounded-md transition-colors"
              >
                <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
                  <img
                    src={item.images}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-md shadow-md"
                  />
                  <div className="text-center md:text-left">
                    <p className="text-lg font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                    <p className="text-sm text-gray-400">
                      Unit Price: ${item.attributes.price}
                    </p>
                    <Button
                      variant="destructive"
                      size="sm"
                      className="mt-2"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>

                <p className="text-lg font-semibold text-gray-700 mt-4 md:mt-0">
                  ${(item.attributes.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))
          )}

          {cartItems.length > 0 && (
            <>
              <Separator />
              <div className="flex flex-col md:flex-row justify-between text-lg font-bold">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>

              <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white">
                Proceed to Checkout
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Cart;
