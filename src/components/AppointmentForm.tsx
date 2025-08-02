import { useState } from 'react';
import { Doctor, AppointmentForm as AppointmentFormType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Check } from 'lucide-react';

interface AppointmentFormProps {
  doctor: Doctor;
  onSubmit: (appointment: AppointmentFormType) => void;
}

export const AppointmentForm = ({ doctor, onSubmit }: AppointmentFormProps) => {
  const [formData, setFormData] = useState<AppointmentFormType>({
    patientName: '',
    email: '',
    date: '',
    time: ''
  });
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: keyof AppointmentFormType, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSlotSelect = (slotId: string, date: string, time: string) => {
    setSelectedSlot(slotId);
    setFormData(prev => ({ ...prev, date, time }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.patientName || !formData.email || !formData.date || !formData.time) {
      return;
    }
    onSubmit(formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <Card className="max-w-md mx-auto bg-gradient-to-br from-success/5 to-success/10 border-success/20">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="h-8 w-8 text-success-foreground" />
          </div>
          <h3 className="text-xl font-semibold text-success mb-2">Appointment Confirmed!</h3>
          <p className="text-muted-foreground mb-4">
            Your appointment with {doctor.name} has been scheduled for {formData.date} at {formData.time}.
          </p>
          <p className="text-sm text-muted-foreground">
            A confirmation email has been sent to {formData.email}
          </p>
        </CardContent>
      </Card>
    );
  }

  // Group slots by date
  const slotsByDate = doctor.availableSlots.reduce((acc, slot) => {
    if (!acc[slot.date]) {
      acc[slot.date] = [];
    }
    acc[slot.date].push(slot);
    return acc;
  }, {} as Record<string, typeof doctor.availableSlots>);

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Book Appointment with {doctor.name}</CardTitle>
        <p className="text-muted-foreground">
          Please select an available time slot and provide your details
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Available Slots */}
        <div>
          <Label className="text-base font-semibold mb-3 block">Select Available Time Slot</Label>
          <div className="space-y-4">
            {Object.entries(slotsByDate).map(([date, slots]) => (
              <div key={date}>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span className="font-medium">{new Date(date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                  {slots.map((slot) => (
                    <Button
                      key={slot.id}
                      type="button"
                      variant={selectedSlot === slot.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleSlotSelect(slot.id, slot.date, slot.time)}
                      className="justify-start gap-1"
                    >
                      <Clock className="h-3 w-3" />
                      {slot.time}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {doctor.availableSlots.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No available slots at the moment</p>
            </div>
          )}
        </div>

        {/* Patient Details Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="patientName">Full Name *</Label>
              <Input
                id="patientName"
                value={formData.patientName}
                onChange={(e) => handleInputChange('patientName', e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          {/* Selected Appointment Summary */}
          {selectedSlot && (
            <div className="bg-accent/50 rounded-lg p-4 border border-accent">
              <h4 className="font-semibold mb-2">Appointment Summary</h4>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Doctor:</span> {doctor.name}</p>
                <p><span className="font-medium">Date:</span> {new Date(formData.date).toLocaleDateString()}</p>
                <p><span className="font-medium">Time:</span> {formData.time}</p>
                <p><span className="font-medium">Consultation Fee:</span> ${doctor.consultationFee}</p>
              </div>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full h-12 text-base"
            disabled={!selectedSlot || !formData.patientName || !formData.email}
          >
            Confirm Appointment
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};