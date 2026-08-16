import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { X, CheckCircle2, Flame, ShieldCheck, ArrowRight, Truck, CreditCard, Lock } from 'lucide-react';
import { BlazeEmblem } from './BlazeEmblem';

export const CheckoutModal: React.FC = () => {
  const { isCheckoutOpen, closeCheckout, items, total, subtotal, discount, shippingFee, clearCart } = useCart();
  
  const [formData, setFormData] = useState({
    name: 'Shrikanth',
    email: 'shrikanth2078@gmail.com',
    phone: '+91 98765 43210',
    address: 'Flat 402, Skyline Residency, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    paymentMethod: 'upi'
  });

  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const generatedId = `BLZ-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setIsSubmitting(false);
      setOrderConfirmed(true);
      clearCart();
    }, 1200);
  };

  const handleClose = () => {
    setOrderConfirmed(false);
    closeCheckout();
  };

  if (!isCheckoutOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-[#0d0d0d] border border-white/15 rounded-sm p-6 sm:p-10 shadow-2xl overflow-hidden my-8"
      >
        {/* Ambient Top Glow */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C41616] to-transparent shadow-[0_0_15px_#C41616]" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 text-[#8E8A85] hover:text-white rounded-full bg-white/5 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!orderConfirmed ? (
          <div>
            {/* Header */}
            <div className="flex items-center space-x-3 mb-6">
              <BlazeEmblem className="w-7 h-8 text-[#C41616]" glow={false} />
              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-black text-[#F2EEE8] uppercase tracking-wide">
                  EXPRESS CHECKOUT
                </h3>
                <span className="text-[10px] font-mono tracking-widest text-[#C41616] uppercase">
                  SECURE SSL ENCRYPTED BLAZE PORTAL
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {/* Customer Contact */}
              <div>
                <span className="text-xs font-mono text-[#8E8A85] uppercase tracking-widest block mb-2">
                  01. CONTACT DETAILS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="FULL NAME"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-black/60 border border-white/15 p-3 text-xs font-sans text-white focus:outline-none focus:border-[#C41616] rounded-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder="EMAIL ADDRESS"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-black/60 border border-white/15 p-3 text-xs font-sans text-white focus:outline-none focus:border-[#C41616] rounded-sm"
                  />
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <span className="text-xs font-mono text-[#8E8A85] uppercase tracking-widest block mb-2">
                  02. SHIPPING ADDRESS (INDIA)
                </span>
                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="STREET ADDRESS, APARTMENT / SUITE"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 p-3 text-xs font-sans text-white focus:outline-none focus:border-[#C41616] rounded-sm"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="CITY"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="bg-black/60 border border-white/15 p-3 text-xs font-sans text-white focus:outline-none focus:border-[#C41616] rounded-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="STATE"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="bg-black/60 border border-white/15 p-3 text-xs font-sans text-white focus:outline-none focus:border-[#C41616] rounded-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="PINCODE"
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                      className="bg-black/60 border border-white/15 p-3 text-xs font-sans text-white focus:outline-none focus:border-[#C41616] rounded-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <span className="text-xs font-mono text-[#8E8A85] uppercase tracking-widest block mb-2">
                  03. PAYMENT METHOD
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'upi', label: 'UPI / QR', desc: 'GPay, PhonePe, Paytm' },
                    { id: 'card', label: 'CARDS', desc: 'Visa, Master, Amex' },
                    { id: 'cod', label: 'CASH ON DELIV', desc: 'Pay at Doorstep' }
                  ].map((method) => (
                    <button
                      type="button"
                      key={method.id}
                      onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                      className={`p-3 text-left border rounded-sm transition-all ${
                        formData.paymentMethod === method.id
                          ? 'border-[#C41616] bg-[#C41616]/10 text-white'
                          : 'border-white/10 bg-black/40 text-[#8E8A85] hover:border-white/20'
                      }`}
                    >
                      <span className="font-display text-sm font-bold block">{method.label}</span>
                      <span className="text-[9px] text-[#8E8A85] block">{method.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Summary Line */}
              <div className="bg-black/80 border border-white/10 p-4 rounded-sm flex items-center justify-between text-xs font-mono">
                <div>
                  <span className="text-[#8E8A85] block">TOTAL PAYABLE AMOUNT:</span>
                  <span className="text-[10px] text-[#C41616]">INCLUDES DISCOUNTS & TAXES</span>
                </div>
                <span className="font-display text-3xl font-black text-[#F2EEE8]">
                  ₹{total}
                </span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#C41616] hover:bg-[#a61313] text-black font-display text-2xl font-black tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-3 shadow-[0_0_30px_rgba(196,22,22,0.5)] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>DISPATCHING ORDER ENCRYPTION...</span>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    <span>CONFIRM & BLAZE ORDER</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Order Confirmation View */
          <div className="text-center py-6 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#C41616]/20 border border-[#C41616] flex items-center justify-center text-[#C41616] mb-6 shadow-[0_0_30px_rgba(196,22,22,0.6)]">
              <Flame className="w-8 h-8 animate-pulse" />
            </div>

            <span className="text-xs font-mono tracking-[0.35em] text-[#C41616] font-bold uppercase mb-2">
              HEAT DISPATCH CONFIRMED
            </span>

            <h3 className="font-display text-4xl sm:text-5xl font-black text-[#F2EEE8] uppercase mb-3">
              YOUR FOOD WILL NEVER BE THE SAME.
            </h3>

            <p className="text-sm text-[#8E8A85] max-w-md mx-auto mb-6 leading-relaxed">
              Order <span className="text-[#F2EEE8] font-mono font-bold">{orderId}</span> is being hand-packed into custom insulated BLAZE shipping crates in our kitchen laboratory.
            </p>

            {/* Receipt Summary Card */}
            <div className="w-full bg-black/60 border border-white/10 p-4 rounded-sm text-left max-w-md mb-8 text-xs font-mono space-y-2">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-[#8E8A85]">DISPATCH TO:</span>
                <span className="text-[#F2EEE8] font-bold">{formData.name}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-[#8E8A85]">DESTINATION:</span>
                <span className="text-[#F2EEE8]">{formData.city}, {formData.pincode}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-[#8E8A85]">TOTAL CHARGED:</span>
                <span className="text-[#C41616] font-bold">₹{total}</span>
              </div>
              <div className="flex justify-between text-[11px] text-[#8E8A85] pt-1">
                <span>ESTIMATED DELIVERY:</span>
                <span className="text-emerald-400">2-3 BUSINESS DAYS</span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="px-8 py-4 bg-[#C41616] text-black font-display text-xl font-black tracking-wider uppercase hover:bg-[#a61313] transition-colors"
            >
              RETURN TO BLAZE
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
