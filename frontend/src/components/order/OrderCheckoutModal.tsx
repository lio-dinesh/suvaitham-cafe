import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { OrderType, CustomerInfo, Order } from '../../types';
import { orderService } from '../../services/orderService';
import { OrderTypeSelector } from './OrderTypeSelector';
import { CustomerDetailsForm } from './CustomerDetailsForm';
import { OrderReview } from './OrderReview';
import { OrderConfirmation } from './OrderConfirmation';
import { Button } from '../ui/Button';
import { X, ArrowRight, ArrowLeft, Loader2, Sparkles, ShoppingBag } from 'lucide-react';
import { cn } from '../../utils/cn';

interface OrderCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CheckoutStep = 'details' | 'review' | 'confirmation';

export const OrderCheckoutModal: React.FC<OrderCheckoutModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { cart, clearCart, getCartTotal, getCartCount } = useCart();

  const [step, setStep] = useState<CheckoutStep>('details');
  const [orderType, setOrderType] = useState<OrderType>('DINE-IN');
  const [tableNumber, setTableNumber] = useState('1');
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    phone: '',
    email: '',
    specialInstructions: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const totalCount = getCartCount();
  const subtotal = getCartTotal();
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + taxes;

  const validateDetails = (): boolean => {
    const errs: { [key: string]: string } = {};

    if (!customerInfo.name || customerInfo.name.trim().length < 2) {
      errs.name = 'Please enter your name (at least 2 characters).';
    }

    const cleanPhone = customerInfo.phone.replace(/[\s\-]/g, '');
    const phoneRegex = /^(?:\+91|91)?[6-9]\d{9}$/;
    if (!cleanPhone) {
      errs.phone = 'Mobile number is required.';
    } else if (!phoneRegex.test(cleanPhone)) {
      errs.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (orderType === 'DINE-IN' && (!tableNumber || !tableNumber.trim())) {
      errs.tableNumber = 'Please select or enter your table number.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateDetails()) {
      setStep('review');
    }
  };

  const handleConfirmOrder = async () => {
    try {
      setIsSubmitting(true);
      setErrors({});

      const payload = {
        customerName: customerInfo.name.trim(),
        phone: customerInfo.phone.trim(),
        email: customerInfo.email?.trim() || undefined,
        orderType,
        tableNumber: orderType === 'DINE-IN' ? tableNumber.trim() : undefined,
        specialInstructions: customerInfo.specialInstructions?.trim() || undefined,
        items: cart.map(c => ({
          menuItemId: c.item.id,
          quantity: c.quantity,
        })),
      };

      const itemsDetail = cart.map(c => ({
        menuItemId: c.item.id,
        name: c.item.name,
        quantity: c.quantity,
        price: c.item.price,
        image: c.item.image,
      }));

      const res = await orderService.createOrder(payload, itemsDetail);

      if (res.success && res.data) {
        setCreatedOrder(res.data);
        clearCart();
        setStep('confirmation');
      } else {
        setErrors({ submit: res.error || 'Failed to place order. Please try again.' });
      }
    } catch (err: any) {
      setErrors({ submit: err.message || 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    if (step === 'confirmation') {
      // Reset state for next time
      setStep('details');
      setCreatedOrder(null);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-xl transition-opacity"
        onClick={handleCloseModal}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl bg-espresso-950/95 border border-white/15 rounded-3xl shadow-2xl backdrop-blur-2xl text-cafe-100 overflow-hidden flex flex-col max-h-[92vh] z-10">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between shrink-0 bg-espresso-900/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-copper-600 to-amber-500 flex items-center justify-center text-espresso-950 font-bold shadow-md shadow-copper-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white tracking-wide">
                {step === 'details' && 'Instant Order Checkout'}
                {step === 'review' && 'Review Your Order'}
                {step === 'confirmation' && 'Order Verification'}
              </h3>
              <p className="text-[11px] text-cafe-400">
                Suvaitham Café & Bakery • Tamil Nadu
              </p>
            </div>
          </div>

          <button
            onClick={handleCloseModal}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-cafe-300 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar (Only during details & review) */}
        {step !== 'confirmation' && (
          <div className="px-6 pt-3 pb-1 flex items-center justify-between border-b border-white/5 bg-espresso-950/50 text-xs">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold',
                  step === 'details'
                    ? 'bg-copper-500 text-espresso-950'
                    : 'bg-emerald-500 text-espresso-950'
                )}
              >
                1
              </span>
              <span className={step === 'details' ? 'text-white font-medium' : 'text-cafe-400'}>
                Details & Type
              </span>
            </div>

            <div className="w-12 h-px bg-white/15" />

            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold',
                  step === 'review'
                    ? 'bg-copper-500 text-espresso-950'
                    : 'bg-white/10 text-cafe-400'
                )}
              >
                2
              </span>
              <span className={step === 'review' ? 'text-white font-medium' : 'text-cafe-400'}>
                Final Review
              </span>
            </div>

            <div className="w-12 h-px bg-white/15" />

            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold bg-white/10 text-cafe-400">
                3
              </span>
              <span className="text-cafe-400">QR & WhatsApp</span>
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {errors.submit && (
            <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
              <span>{errors.submit}</span>
            </div>
          )}

          {/* STEP 1: Details & Order Type */}
          {step === 'details' && (
            <form onSubmit={handleNextToReview} className="space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-10">
                  <ShoppingBag className="w-12 h-12 text-cafe-500 mx-auto mb-3 opacity-50" />
                  <p className="text-sm text-cafe-300">Your tasting tray is empty.</p>
                  <Button variant="gold" size="sm" onClick={handleCloseModal} className="mt-4">
                    Explore Menu
                  </Button>
                </div>
              ) : (
                <>
                  <OrderTypeSelector
                    orderType={orderType}
                    tableNumber={tableNumber}
                    onOrderTypeChange={setOrderType}
                    onTableNumberChange={t => {
                      setTableNumber(t);
                      if (errors.tableNumber) {
                        setErrors(prev => ({ ...prev, tableNumber: '' }));
                      }
                    }}
                    tableError={errors.tableNumber}
                  />

                  <div className="border-t border-white/10 pt-5">
                    <CustomerDetailsForm
                      formData={customerInfo}
                      errors={errors}
                      onChange={(field, value) => {
                        setCustomerInfo(prev => ({ ...prev, [field]: value }));
                        if (errors[field]) {
                          setErrors(prev => ({ ...prev, [field]: '' }));
                        }
                      }}
                    />
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div className="text-xs">
                      <span className="text-cafe-400 block">Total ({totalCount} items)</span>
                      <span className="font-serif text-lg text-copper-400 font-bold">
                        ₹{total}
                      </span>
                    </div>

                    <Button
                      type="submit"
                      variant="gold"
                      size="md"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                      className="font-semibold px-6 shadow-lg shadow-copper-500/25"
                    >
                      Continue to Review
                    </Button>
                  </div>
                </>
              )}
            </form>
          )}

          {/* STEP 2: Review Order */}
          {step === 'review' && (
            <div className="space-y-6">
              <OrderReview
                cart={cart}
                orderType={orderType}
                tableNumber={tableNumber}
                customerInfo={customerInfo}
                subtotal={subtotal}
                taxes={taxes}
                total={total}
              />

              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setStep('details')}
                  leftIcon={<ArrowLeft className="w-4 h-4" />}
                  disabled={isSubmitting}
                >
                  Back
                </Button>

                <Button
                  variant="gold"
                  size="md"
                  onClick={handleConfirmOrder}
                  disabled={isSubmitting}
                  leftIcon={
                    isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )
                  }
                  className="font-semibold px-8 shadow-xl shadow-copper-500/30"
                >
                  {isSubmitting ? 'Confirming Order...' : 'Confirm Order ⚡'}
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: Order Confirmed + QR + WhatsApp */}
          {step === 'confirmation' && createdOrder && (
            <OrderConfirmation
              order={createdOrder}
              onClose={handleCloseModal}
              onResetOrder={() => {
                setStep('details');
                setCreatedOrder(null);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
