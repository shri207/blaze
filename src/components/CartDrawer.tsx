import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Flame, ShieldAlert, Sparkles } from 'lucide-react';
import { BottleRender } from './BottleRender';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    discount,
    shippingFee,
    total,
    freeShippingThreshold,
    freeShippingProgress,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    openCheckout
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    setTimeout(() => setPromoFeedback(null), 3500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="w-screen max-w-md bg-[#0a0a0a] border-l border-white/15 flex flex-col justify-between shadow-2xl relative"
            >
              {/* Cart Drawer Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#050505]">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#C41616]/20 flex items-center justify-center text-[#C41616]">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-black text-[#F2EEE8] uppercase tracking-wide">
                      YOUR BLAZE CART
                    </h2>
                    <span className="text-[10px] font-mono tracking-widest text-[#8E8A85] uppercase block">
                      {items.reduce((sum, i) => sum + i.quantity, 0)} ITEMS SELECTED
                    </span>
                  </div>
                </div>

                <button
                  onClick={closeCart}
                  className="p-2 text-[#8E8A85] hover:text-[#F2EEE8] hover:bg-white/5 rounded-full transition-colors"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress Indicator */}
              <div className="px-6 py-3.5 bg-[#111111] border-b border-white/5">
                <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                  <span className="text-[#8E8A85]">
                    {subtotal >= freeShippingThreshold ? (
                      <span className="text-[#C41616] font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> FREE EXPRESS SHIPPING UNLOCKED!
                      </span>
                    ) : (
                      `ADD ₹${freeShippingThreshold - subtotal} MORE FOR FREE SHIPPING`
                    )}
                  </span>
                  <span className="text-xs font-bold text-[#F2EEE8]">
                    {Math.round(freeShippingProgress)}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-black rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C41616] transition-all duration-300 shadow-[0_0_8px_#C41616]"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Items Scroll Container */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-16">
                    <Flame className="w-12 h-12 text-[#8E8A85]/40 mb-3" />
                    <p className="font-display text-2xl font-bold text-[#8E8A85] uppercase mb-2">
                      YOUR CART IS COLD.
                    </p>
                    <p className="text-xs text-[#8E8A85] max-w-xs mb-6">
                      Add a bottle of BLAZE Chili Oil to put some fire on your food.
                    </p>
                    <button
                      onClick={closeCart}
                      className="px-6 py-3 bg-[#C41616] text-black font-display text-lg font-black tracking-wider uppercase"
                    >
                      EXPLORE PRODUCTS
                    </button>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-[#121212] border border-white/10 p-4 rounded-sm flex space-x-4 items-center justify-between"
                    >
                      {/* Product Mini Visual */}
                      <div className="w-16 h-20 bg-black rounded-sm border border-white/5 flex items-center justify-center shrink-0 overflow-hidden relative">
                        <div className="scale-60">
                          <BottleRender size="sm" interactiveTilt={false} />
                        </div>
                      </div>

                      {/* Info & Quantity Controls */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-lg font-black text-[#F2EEE8] uppercase truncate">
                          {item.product.name}
                        </h4>
                        <span className="text-[10px] font-mono text-[#C41616] block mb-2">
                          {item.product.volume} • ₹{item.product.price} each
                        </span>

                        {/* Quantity Stepper */}
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center border border-white/20 bg-black rounded-sm">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 text-[#8E8A85] hover:text-[#F2EEE8]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-display text-xs font-bold text-[#F2EEE8] px-2 select-none">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 text-[#8E8A85] hover:text-[#F2EEE8]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-[#8E8A85] hover:text-[#C41616] transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Total Line Price */}
                      <div className="text-right">
                        <span className="font-display text-xl font-black text-[#F2EEE8]">
                          ₹{item.product.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Promo Code & Subtotal Footer */}
              {items.length > 0 && (
                <div className="p-6 border-t border-white/10 bg-[#050505] space-y-4">
                  {/* Promo Input */}
                  <form onSubmit={handleApplyPromo} className="flex space-x-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="PROMO CODE (TRY 'FIRE20')"
                      className="flex-1 bg-[#111111] border border-white/15 px-3 py-2 text-xs font-mono uppercase text-[#F2EEE8] placeholder-[#8E8A85] focus:outline-none focus:border-[#C41616]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-white/10 hover:bg-[#C41616] hover:text-black text-[#F2EEE8] text-xs font-mono font-bold tracking-wider uppercase transition-colors"
                    >
                      APPLY
                    </button>
                  </form>

                  {/* Promo Feedback or Applied Badge */}
                  {promoFeedback && (
                    <div
                      className={`text-[11px] font-mono ${
                        promoFeedback.success ? 'text-emerald-400' : 'text-[#C41616]'
                      }`}
                    >
                      {promoFeedback.message}
                    </div>
                  )}

                  {appliedPromo && (
                    <div className="flex items-center justify-between text-xs bg-[#C41616]/15 border border-[#C41616]/40 px-3 py-1.5 rounded-sm">
                      <span className="text-[#C41616] font-mono font-bold">
                        ACTIVE: {appliedPromo} (-₹{discount})
                      </span>
                      <button
                        onClick={removePromoCode}
                        className="text-xs text-[#8E8A85] hover:text-[#F2EEE8]"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {/* Calculations Breakdown */}
                  <div className="space-y-1.5 text-xs font-mono border-t border-white/10 pt-3">
                    <div className="flex justify-between text-[#8E8A85]">
                      <span>SUBTOTAL</span>
                      <span className="text-[#F2EEE8]">₹{subtotal}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-[#C41616]">
                        <span>HEAT DISCOUNT</span>
                        <span>-₹{discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#8E8A85]">
                      <span>EXPRESS SHIPPING</span>
                      <span className="text-[#F2EEE8]">
                        {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-[#F2EEE8] pt-2 border-t border-white/10">
                      <span className="font-display text-xl uppercase">TOTAL</span>
                      <span className="font-display text-2xl text-[#C41616]">₹{total}</span>
                    </div>
                  </div>

                  {/* Checkout & Continue Buttons */}
                  <div className="space-y-2 pt-2">
                    <button
                      onClick={openCheckout}
                      className="w-full py-4 bg-[#C41616] hover:bg-[#a11212] text-black font-display text-2xl font-black tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-3 shadow-[0_0_25px_rgba(196,22,22,0.4)]"
                      data-cursor="cta"
                    >
                      <span>PROCEED TO CHECKOUT</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button
                      onClick={closeCart}
                      className="w-full py-2.5 text-center text-xs font-mono tracking-widest text-[#8E8A85] hover:text-[#F2EEE8] uppercase transition-colors"
                    >
                      KEEP SHOPPING
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
