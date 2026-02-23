"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ChevronRight,
  MapPin,
  Star,
  Calendar,
  Users,
  BedDouble,
  ShieldCheck,
  CheckCircle,
  Clock,
  CreditCard,
  Lock,
  Wallet,
  Building2,
} from "lucide-react";

const steps = [
  { num: 1, label: "Review" },
  { num: 2, label: "Payment" },
  { num: 3, label: "Confirmation" },
];

const paymentMethods = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "paypal", label: "PayPal", icon: Wallet },
  { id: "bank", label: "Bank Transfer", icon: Building2 },
];

export default function PaymentPage() {
  const [activeStep] = useState(2);
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [billingAddress, setBillingAddress] = useState({
    address: "",
    city: "",
    zip: "",
    country: "",
  });
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardData({ ...cardData, [e.target.name]: e.target.value });
  };

  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setBillingAddress({ ...billingAddress, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar solid />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-hotel-muted mb-6">
        <Link href="/hotels" className="hover:underline">Hotels</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/hotels/checkout" className="hover:underline">Checkout</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-hotel-text font-medium">Payment</span>
      </nav>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-0 mb-10">
        {steps.map((step, i) => (
          <div key={step.num} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                  activeStep >= step.num
                    ? "bg-hotel text-white"
                    : "bg-hotel-border text-hotel-muted"
                }`}
              >
                {activeStep > step.num ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  step.num
                )}
              </div>
              <span
                className={`text-sm font-semibold hidden sm:block ${
                  activeStep >= step.num ? "text-hotel-text" : "text-hotel-muted"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`w-16 sm:w-24 h-0.5 mx-3 ${
                  activeStep > step.num ? "bg-hotel" : "bg-hotel-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Payment Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Payment Method Selection */}
          <div className="bg-white rounded-xl border border-hotel-border p-6 md:p-8">
            <h2 className="text-xl font-black text-hotel-text mb-1">Payment Method</h2>
            <p className="text-sm text-hotel-muted mb-6">Choose how you&apos;d like to pay.</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                    selectedMethod === method.id
                      ? "border-hotel bg-hotel/5"
                      : "border-hotel-border hover:border-hotel/50"
                  }`}
                >
                  <method.icon
                    className={`w-5 h-5 ${
                      selectedMethod === method.id ? "text-hotel" : "text-hotel-muted"
                    }`}
                  />
                  <span
                    className={`text-sm font-bold ${
                      selectedMethod === method.id ? "text-hotel-text" : "text-hotel-muted"
                    }`}
                  >
                    {method.label}
                  </span>
                  {selectedMethod === method.id && (
                    <CheckCircle className="w-4 h-4 text-hotel ml-auto" />
                  )}
                </button>
              ))}
            </div>

            {/* Card Form */}
            {selectedMethod === "card" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                    Card Number *
                  </label>
                  <div className="relative">
                    <input
                      name="number"
                      value={cardData.number}
                      onChange={handleCardChange}
                      type="text"
                      maxLength={19}
                      required
                      className="w-full px-4 py-3 pl-12 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                      placeholder="1234 5678 9012 3456"
                    />
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-hotel-muted" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                    Cardholder Name *
                  </label>
                  <input
                    name="name"
                    value={cardData.name}
                    onChange={handleCardChange}
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                      Expiry Date *
                    </label>
                    <input
                      name="expiry"
                      value={cardData.expiry}
                      onChange={handleCardChange}
                      type="text"
                      maxLength={5}
                      required
                      className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                      placeholder="MM / YY"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                      CVV *
                    </label>
                    <div className="relative">
                      <input
                        name="cvv"
                        value={cardData.cvv}
                        onChange={handleCardChange}
                        type="password"
                        maxLength={4}
                        required
                        className="w-full px-4 py-3 pr-10 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                        placeholder="•••"
                      />
                      <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-hotel-muted" />
                    </div>
                  </div>
                </div>

                {/* Card brand logos placeholder */}
                <div className="flex items-center gap-3 pt-2">
                  <div className="px-3 py-1.5 bg-hotel-bg rounded border border-hotel-border text-xs font-bold text-hotel-muted">VISA</div>
                  <div className="px-3 py-1.5 bg-hotel-bg rounded border border-hotel-border text-xs font-bold text-hotel-muted">Mastercard</div>
                  <div className="px-3 py-1.5 bg-hotel-bg rounded border border-hotel-border text-xs font-bold text-hotel-muted">AMEX</div>
                  <div className="flex items-center gap-1 text-xs text-hotel-muted ml-auto">
                    <Lock className="w-3 h-3" /> Secured by 256-bit SSL
                  </div>
                </div>
              </div>
            )}

            {/* PayPal */}
            {selectedMethod === "paypal" && (
              <div className="text-center py-10 space-y-4">
                <Wallet className="w-16 h-16 text-hotel mx-auto" />
                <h3 className="text-lg font-bold text-hotel-text">Pay with PayPal</h3>
                <p className="text-sm text-hotel-muted max-w-sm mx-auto">
                  You&apos;ll be redirected to PayPal to complete your payment securely.
                </p>
                <button className="bg-[#0070BA] text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-[#005EA6] transition-colors">
                  Continue with PayPal
                </button>
              </div>
            )}

            {/* Bank Transfer */}
            {selectedMethod === "bank" && (
              <div className="text-center py-10 space-y-4">
                <Building2 className="w-16 h-16 text-hotel mx-auto" />
                <h3 className="text-lg font-bold text-hotel-text">Bank Transfer</h3>
                <p className="text-sm text-hotel-muted max-w-sm mx-auto">
                  Complete your booking with a direct bank transfer. Details will be provided after confirmation.
                </p>
              </div>
            )}
          </div>

          {/* Billing Address */}
          {selectedMethod === "card" && (
            <div className="bg-white rounded-xl border border-hotel-border p-6 md:p-8">
              <h2 className="text-xl font-black text-hotel-text mb-1">Billing Address</h2>
              <p className="text-sm text-hotel-muted mb-6">Enter the address associated with your payment method.</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                    Street Address *
                  </label>
                  <input
                    name="address"
                    value={billingAddress.address}
                    onChange={handleBillingChange}
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                    placeholder="123 Main Street"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                      City *
                    </label>
                    <input
                      name="city"
                      value={billingAddress.city}
                      onChange={handleBillingChange}
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                      placeholder="London"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                      Postal Code *
                    </label>
                    <input
                      name="zip"
                      value={billingAddress.zip}
                      onChange={handleBillingChange}
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                      placeholder="SW1A 1AA"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                      Country *
                    </label>
                    <select
                      name="country"
                      value={billingAddress.country}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all appearance-none"
                    >
                      <option value="">Select</option>
                      <option value="gb">United Kingdom</option>
                      <option value="us">United States</option>
                      <option value="au">Australia</option>
                      <option value="ca">Canada</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Terms */}
          <div className="bg-white rounded-xl border border-hotel-border p-6 md:p-8">
            <label className="flex items-start gap-3 cursor-pointer">
              <div
                className={`w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                  agreeTerms ? "bg-hotel border-hotel" : "border-hotel-border"
                }`}
                onClick={() => setAgreeTerms(!agreeTerms)}
              >
                {agreeTerms && <CheckCircle className="w-3.5 h-3.5 text-white" />}
              </div>
              <p className="text-sm text-hotel-muted leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-hotel font-bold hover:underline">Terms & Conditions</a>,{" "}
                <a href="#" className="text-hotel font-bold hover:underline">Privacy Policy</a>, and{" "}
                <a href="#" className="text-hotel font-bold hover:underline">Cancellation Policy</a>. I understand
                that my card will be charged{" "}
                <span className="font-bold text-hotel-text">$1,627</span> upon confirmation.
              </p>
            </label>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/hotels/checkout"
              className="text-sm font-semibold text-hotel hover:underline"
            >
              ← Back to review
            </Link>
            <Link
              href="/hotels/confirmation"
              className="w-full sm:w-auto bg-hotel text-white px-10 py-4 rounded-xl font-black text-base shadow-lg shadow-hotel/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Pay $1,627
            </Link>
          </div>
        </div>

        {/* Right: Booking Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="bg-white rounded-xl shadow-xl shadow-hotel/5 border border-hotel/10 overflow-hidden">
              {/* Hotel Image */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80"
                  alt="The Savoy"
                  fill
                  className="object-cover"
                  sizes="400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="flex items-center gap-1 mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <h3 className="text-white font-bold text-lg">The Savoy</h3>
                  <div className="flex items-center gap-1 text-white/80 text-xs">
                    <MapPin className="w-3 h-3" />
                    Strand, London
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-hotel shrink-0" />
                    <span className="text-hotel-muted">Oct 24 – Oct 27, 2023</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-4 h-4 text-hotel shrink-0" />
                    <span className="font-bold text-hotel-text">3 nights</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Users className="w-4 h-4 text-hotel shrink-0" />
                    <span className="font-bold text-hotel-text">2 Adults</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <BedDouble className="w-4 h-4 text-hotel shrink-0" />
                    <span className="font-bold text-hotel-text">Deluxe King Room</span>
                  </div>
                </div>

                <div className="border-t border-hotel-border pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-hotel-muted">Room ($495 × 3)</span>
                    <span className="font-bold text-hotel-text">$1,485</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-hotel-muted">Taxes & Fees</span>
                    <span className="font-bold text-hotel-text">$142</span>
                  </div>
                  <div className="flex justify-between text-lg font-black border-t border-hotel-border pt-3">
                    <span className="text-hotel-text">Total</span>
                    <span className="text-hotel">$1,627</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-hotel/5 rounded-xl p-4 border border-hotel/20 flex gap-3 items-start">
              <ShieldCheck className="w-5 h-5 text-hotel shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-hotel-text">100% Secure Payment</p>
                <p className="text-xs text-hotel-muted">PCI DSS compliant. Your card information is never stored on our servers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
      <Footer />
    </main>
  );
}
