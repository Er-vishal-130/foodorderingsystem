'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { doc, setDoc } from "firebase/firestore";
import { useFirestore } from "@/firebase";

interface CustomerDetailsFormProps {
  onSave: (details: { name: string, phone: string }) => void;
}

export function CustomerDetailsForm({ onSave }: CustomerDetailsFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simple validation
    if (!name.trim() || !phone.trim()) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please enter your name and phone number.",
        });
        setLoading(false);
        return;
    }
    
    onSave({ name, phone });
    setLoading(false);
  };

  return (
    <form onSubmit={handleSaveDetails} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Jane Doe" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="(555) 123-4567" />
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Saving...' : 'Confirm Order'}
      </Button>
    </form>
  );
}
