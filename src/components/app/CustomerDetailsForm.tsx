'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { doc, setDoc } from "firebase/firestore";
import { useFirebase } from "@/firebase";
import { useToast } from "@/hooks/use-toast";

interface CustomerDetailsFormProps {
  userId: string;
  onSave: () => void;
}

export function CustomerDetailsForm({ userId, onSave }: CustomerDetailsFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const { firestore } = useFirebase();
  const { toast } = useToast();

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore) return;
    setLoading(true);

    try {
      const customerData = {
        id: userId,
        firstName,
        lastName,
        phoneNumber,
        address,
        registrationDate: new Date().toISOString(),
      };
      
      const userDocRef = doc(firestore, "customers", userId);
      await setDoc(userDocRef, customerData, { merge: true });

      toast({
        title: "Details Saved",
        description: "Your information has been updated.",
      });
      onSave();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: "Could not save your details. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSaveDetails} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="phoneNumber">Phone Number</Label>
        <Input id="phoneNumber" type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
      </div>
       <div className="space-y-2">
        <Label htmlFor="address">Address (Optional)</Label>
        <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Saving...' : 'Save & Continue'}
      </Button>
    </form>
  );
}
