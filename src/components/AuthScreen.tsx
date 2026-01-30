import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Phone, MapPin, Shield, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';

interface AuthScreenProps {
  onComplete: () => void;
}

type AuthStep = 'phone' | 'otp' | 'location' | 'success';

export function AuthScreen({ onComplete }: AuthScreenProps) {
  const [step, setStep] = useState<AuthStep>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [locationStatus, setLocationStatus] = useState<'pending' | 'granted' | 'denied'>('pending');
  const [error, setError] = useState<string | null>(null);

  const handleSendOTP = async () => {
    if (phoneNumber.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError(null);
    setIsLoading(true);
    // Simulate OTP send
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setStep('otp');
  };

  const handleVerifyOTP = async () => {
    if (otp.length < 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }
    setError(null);
    setIsLoading(true);
    // Simulate OTP verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setStep('location');
  };

  const handleRequestLocation = async () => {
    setIsLoading(true);
    try {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          () => {
            setLocationStatus('granted');
            setIsLoading(false);
            setStep('success');
            setTimeout(onComplete, 1500);
          },
          () => {
            setLocationStatus('denied');
            setIsLoading(false);
          }
        );
      } else {
        setLocationStatus('denied');
        setIsLoading(false);
      }
    } catch {
      setLocationStatus('denied');
      setIsLoading(false);
    }
  };

  const handleSkipLocation = () => {
    setStep('success');
    setTimeout(onComplete, 1500);
  };

  const handleBack = () => {
    if (step === 'otp') {
      setStep('phone');
      setOtp('');
    } else if (step === 'location') {
      setStep('otp');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      {step !== 'phone' && step !== 'success' && (
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 safe-area-top">
          <div className="flex items-center gap-3">
            <button onClick={handleBack} className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="font-serif text-lg font-semibold text-foreground">
              {step === 'otp' && 'Verify OTP'}
              {step === 'location' && 'Location Access'}
            </h1>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col justify-center px-6 py-8">
        <AnimatePresence mode="wait">
          {/* Phone Number Step */}
          {step === 'phone' && (
            <motion.div
              key="phone"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                  <Phone className="w-10 h-10 text-accent" />
                </div>
                <h1 className="font-serif text-2xl font-bold text-foreground mb-2">Welcome Devotee</h1>
                <p className="text-muted-foreground text-sm">
                  Enter your mobile number to continue
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-muted-foreground">
                    <span className="font-medium">+91</span>
                    <div className="w-px h-5 bg-border" />
                  </div>
                  <Input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter mobile number"
                    className="h-14 pl-16 text-lg"
                    maxLength={10}
                  />
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-destructive text-sm flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </motion.p>
                )}

                <Button
                  variant="gold"
                  size="xl"
                  className="w-full"
                  onClick={handleSendOTP}
                  disabled={isLoading || phoneNumber.length < 10}
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                  ) : (
                    'Get OTP'
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By continuing, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </motion.div>
          )}

          {/* OTP Verification Step */}
          {step === 'otp' && (
            <motion.div
              key="otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                  <Shield className="w-10 h-10 text-accent" />
                </div>
                <h2 className="font-serif text-xl font-bold text-foreground mb-2">Verify Your Number</h2>
                <p className="text-muted-foreground text-sm">
                  We've sent a 6-digit OTP to<br />
                  <span className="font-medium text-foreground">+91 {phoneNumber}</span>
                </p>
              </div>

              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={(value) => setOtp(value)}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-destructive text-sm text-center flex items-center justify-center gap-2"
                >
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </motion.p>
              )}

              <div className="space-y-3">
                <Button
                  variant="gold"
                  size="xl"
                  className="w-full"
                  onClick={handleVerifyOTP}
                  disabled={isLoading || otp.length < 6}
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                  ) : (
                    'Verify & Continue'
                  )}
                </Button>

                <Button variant="ghost" className="w-full text-accent">
                  Resend OTP
                </Button>
              </div>
            </motion.div>
          )}

          {/* Location Permission Step */}
          {step === 'location' && (
            <motion.div
              key="location"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin className="w-10 h-10 text-accent" />
                </div>
                <h2 className="font-serif text-xl font-bold text-foreground mb-2">Enable Location</h2>
                <p className="text-muted-foreground text-sm">
                  Allow location access to discover temples near you and get directions
                </p>
              </div>

              {locationStatus === 'denied' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-destructive/10 rounded-xl border border-destructive/20"
                >
                  <p className="text-sm text-destructive text-center">
                    Location access was denied. You can enable it later in settings to find nearby temples.
                  </p>
                </motion.div>
              )}

              <div className="space-y-3">
                <Button
                  variant="gold"
                  size="xl"
                  className="w-full"
                  onClick={handleRequestLocation}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                  ) : (
                    <>
                      <MapPin className="w-5 h-5 mr-2" />
                      Allow Location Access
                    </>
                  )}
                </Button>

                <Button variant="ghost" className="w-full" onClick={handleSkipLocation}>
                  Skip for Now
                </Button>
              </div>

              <div className="bg-secondary/50 rounded-xl p-4 mt-6">
                <h4 className="font-medium text-foreground mb-2 text-sm">Why we need location?</h4>
                <ul className="text-xs text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    Find temples near your current location
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    Get directions to temples
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    Show distance from your location
                  </li>
                </ul>
              </div>
            </motion.div>
          )}

          {/* Success Step */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center"
              >
                <CheckCircle className="w-12 h-12 text-green-600" />
              </motion.div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Welcome!</h2>
              <p className="text-muted-foreground">
                You're all set to begin your sacred journey
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
