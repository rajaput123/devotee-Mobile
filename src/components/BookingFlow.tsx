import { useState } from 'react';
import { Temple, Seva, FamilyMember } from '@/types/temple';
import { mockFamilyMembers, gotraOptions, rashiOptions, nakshatraOptions } from '@/data/mockData';
import { ArrowLeft, Calendar, Clock, User, Users, ChevronRight, Plus, Check, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface BookingFlowProps {
  temple: Temple;
  seva: Seva;
  onBack: () => void;
  onComplete: () => void;
}

type BookingStep = 'date' | 'details' | 'payment' | 'confirmation';

export function BookingFlow({ temple, seva, onBack, onComplete }: BookingFlowProps) {
  const [step, setStep] = useState<BookingStep>('date');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [gotra, setGotra] = useState('');
  const [rashi, setRashi] = useState('');
  const [nakshatra, setNakshatra] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState('');

  // Generate next 7 days
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return {
      date: date.toISOString().split('T')[0],
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      dateNum: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' }),
    };
  });

  const totalAmount = seva.price * Math.max(selectedMembers.length, 1);

  const handleNext = () => {
    if (step === 'date') setStep('details');
    else if (step === 'details') {
      if (!showOTP) {
        setShowOTP(true);
      } else {
        setStep('payment');
      }
    }
    else if (step === 'payment') setStep('confirmation');
  };

  const toggleMember = (id: string) => {
    setSelectedMembers(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const stepIndicator = (
    <div className="flex items-center justify-center gap-2 mb-6">
      {(['date', 'details', 'payment', 'confirmation'] as BookingStep[]).map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all",
            step === s ? "bg-accent text-accent-foreground" :
            (['date', 'details', 'payment', 'confirmation'].indexOf(step) > i) 
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          )}>
            {(['date', 'details', 'payment', 'confirmation'].indexOf(step) > i) ? (
              <Check className="w-4 h-4" />
            ) : (
              i + 1
            )}
          </div>
          {i < 3 && <div className={cn(
            "w-8 h-0.5",
            (['date', 'details', 'payment', 'confirmation'].indexOf(step) > i) 
              ? "bg-primary" 
              : "bg-muted"
          )} />}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border safe-area-top">
        <div className="flex items-center gap-3 px-4 py-3">
          <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-serif font-semibold text-foreground">Book Seva</h1>
            <p className="text-xs text-muted-foreground">{seva.name}</p>
          </div>
        </div>
        {step !== 'confirmation' && stepIndicator}
      </div>

      <div className="p-4">
        {step === 'date' && (
          <div className="animate-fade-in">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Select Date & Time</h2>
            <p className="text-muted-foreground text-sm mb-6">Choose your preferred slot for the seva</p>

            {/* Date Selection */}
            <div className="mb-6">
              <Label className="text-sm font-medium text-foreground mb-3 block">Select Date</Label>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {dates.map((d) => (
                  <button
                    key={d.date}
                    onClick={() => setSelectedDate(d.date)}
                    className={cn(
                      "flex flex-col items-center p-3 rounded-xl min-w-[70px] transition-all",
                      selectedDate === d.date
                        ? "bg-primary text-primary-foreground shadow-card"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    <span className="text-xs font-medium opacity-80">{d.day}</span>
                    <span className="text-xl font-bold">{d.dateNum}</span>
                    <span className="text-xs">{d.month}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            <div>
              <Label className="text-sm font-medium text-foreground mb-3 block">Select Time</Label>
              <div className="grid grid-cols-3 gap-2">
                {seva.timings.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "flex items-center justify-center gap-1.5 p-3 rounded-xl text-sm font-medium transition-all",
                      selectedTime === time
                        ? "bg-accent text-accent-foreground shadow-gold"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    <Clock className="w-4 h-4" />
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 'details' && !showOTP && (
          <div className="animate-fade-in">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Devotee Details</h2>
            <p className="text-muted-foreground text-sm mb-6">Add family members and ritual information</p>

            {/* Family Members */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <Label className="text-sm font-medium text-foreground">Select Family Members</Label>
                <Button variant="ghost" size="sm" className="text-accent">
                  <Plus className="w-4 h-4 mr-1" /> Add New
                </Button>
              </div>
              <div className="space-y-2">
                {mockFamilyMembers.map((member) => (
                  <button
                    key={member.id}
                    onClick={() => toggleMember(member.id)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                      selectedMembers.includes(member.id)
                        ? "bg-accent/10 border-2 border-accent"
                        : "bg-secondary border-2 border-transparent"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      selectedMembers.includes(member.id) ? "bg-accent text-accent-foreground" : "bg-muted"
                    )}>
                      <User className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium text-foreground">{member.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{member.relationship}</p>
                    </div>
                    {selectedMembers.includes(member.id) && (
                      <Check className="w-5 h-5 text-accent" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Ritual Details */}
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-foreground mb-2 block">Gotra</Label>
                <Select value={gotra} onValueChange={setGotra}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select Gotra" />
                  </SelectTrigger>
                  <SelectContent>
                    {gotraOptions.map((g) => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-sm font-medium text-foreground mb-2 block">Rashi</Label>
                  <Select value={rashi} onValueChange={setRashi}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {rashiOptions.map((r) => (
                        <SelectItem key={r} value={r}>{r}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-foreground mb-2 block">Nakshatra</Label>
                  <Select value={nakshatra} onValueChange={setNakshatra}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {nakshatraOptions.map((n) => (
                        <SelectItem key={n} value={n}>{n}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Phone */}
              <div>
                <Label className="text-sm font-medium text-foreground mb-2 block">Mobile Number</Label>
                <Input 
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter your mobile number"
                  className="h-11"
                />
              </div>
            </div>
          </div>
        )}

        {step === 'details' && showOTP && (
          <div className="animate-fade-in text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
              <span className="text-3xl">📱</span>
            </div>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Verify Your Number</h2>
            <p className="text-muted-foreground text-sm mb-6">
              We've sent a 6-digit OTP to<br />
              <span className="font-medium text-foreground">+91 {phoneNumber}</span>
            </p>
            <div className="flex justify-center gap-2 mb-6">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Input
                  key={i}
                  type="text"
                  maxLength={1}
                  value={otp[i] || ''}
                  onChange={(e) => {
                    const newOtp = otp.split('');
                    newOtp[i] = e.target.value;
                    setOtp(newOtp.join(''));
                    // Auto-focus next
                    if (e.target.value && e.target.nextElementSibling) {
                      (e.target.nextElementSibling as HTMLInputElement).focus();
                    }
                  }}
                  className="w-12 h-14 text-center text-xl font-bold"
                />
              ))}
            </div>
            <Button variant="link" className="text-accent">Resend OTP</Button>
          </div>
        )}

        {step === 'payment' && (
          <div className="animate-fade-in">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Payment</h2>
            <p className="text-muted-foreground text-sm mb-6">Choose your preferred payment method</p>

            {/* Order Summary */}
            <div className="bg-secondary/50 rounded-xl p-4 mb-6">
              <h3 className="font-medium text-foreground mb-3">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{seva.name}</span>
                  <span className="text-foreground">₹{seva.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Devotees</span>
                  <span className="text-foreground">× {Math.max(selectedMembers.length, 1)}</span>
                </div>
                <div className="border-t border-border pt-2 mt-2 flex justify-between font-semibold">
                  <span className="text-foreground">Total Amount</span>
                  <span className="text-accent">₹{totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3">
              {['UPI / Google Pay', 'Credit / Debit Card', 'Net Banking', 'Wallet'].map((method, i) => (
                <button 
                  key={method}
                  className="w-full flex items-center gap-3 p-4 bg-card rounded-xl border border-border hover:border-accent transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    {i === 0 && '💳'}
                    {i === 1 && '💳'}
                    {i === 2 && '🏦'}
                    {i === 3 && '👛'}
                  </div>
                  <span className="font-medium text-foreground">{method}</span>
                  <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'confirmation' && (
          <div className="animate-fade-in text-center py-4">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center animate-scale-in">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Your seva has been successfully booked
            </p>

            {/* QR Code */}
            <div className="bg-card rounded-2xl p-6 mb-6 shadow-card">
              <div className="w-48 h-48 mx-auto mb-4 bg-secondary rounded-xl flex items-center justify-center">
                <QrCode className="w-32 h-32 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground mb-2">Booking ID</p>
              <p className="font-mono font-bold text-foreground">TS-2024-{Math.random().toString().slice(2, 8)}</p>
            </div>

            {/* Booking Details */}
            <div className="bg-secondary/50 rounded-xl p-4 text-left">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Temple</p>
                  <p className="font-medium text-foreground">{temple.name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Seva</p>
                  <p className="font-medium text-foreground">{seva.name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium text-foreground">{selectedDate}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Time</p>
                  <p className="font-medium text-foreground">{selectedTime}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border p-4 safe-area-bottom">
        {step !== 'confirmation' ? (
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Total Amount</p>
              <p className="text-xl font-bold text-accent">₹{totalAmount}</p>
            </div>
            <Button 
              variant="gold" 
              size="lg" 
              onClick={handleNext}
              disabled={step === 'date' && (!selectedDate || !selectedTime)}
              className="flex-1"
            >
              {step === 'date' && 'Continue'}
              {step === 'details' && (showOTP ? 'Verify & Continue' : 'Get OTP')}
              {step === 'payment' && 'Pay Now'}
            </Button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={onComplete}>
              Back to Home
            </Button>
            <Button variant="gold" className="flex-1">
              Share Booking
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
