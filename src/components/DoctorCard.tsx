import { Doctor } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DoctorCardProps {
  doctor: Doctor;
}

const getAvailabilityStatus = (availability: Doctor['availability']) => {
  switch (availability) {
    case 'available':
      return { text: 'Available Today', variant: 'success' as const };
    case 'busy':
      return { text: 'Busy Today', variant: 'warning' as const };
    case 'on-leave':
      return { text: 'On Leave', variant: 'destructive' as const };
  }
};

export const DoctorCard = ({ doctor }: DoctorCardProps) => {
  const status = getAvailabilityStatus(doctor.availability);

  return (
    <Card className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-accent/10">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <img
              src={doctor.profileImage}
              alt={doctor.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-accent"
            />
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white ${
              doctor.availability === 'available' 
                ? 'bg-success' 
                : doctor.availability === 'busy' 
                ? 'bg-warning' 
                : 'bg-destructive'
            }`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                  {doctor.name}
                </h3>
                <p className="text-muted-foreground font-medium">{doctor.specialization}</p>
              </div>
              <Badge variant={status.variant === 'success' ? 'default' : status.variant}>
                {status.text}
              </Badge>
            </div>
            
            <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{doctor.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{doctor.experience} years exp</span>
              </div>
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <span>${doctor.consultationFee}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-muted-foreground">
                {doctor.availableSlots.length > 0 
                  ? `${doctor.availableSlots.length} slots available`
                  : 'No slots available'
                }
              </div>
              <Link to={`/doctor/${doctor.id}`}>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="group-hover:border-primary group-hover:text-primary transition-colors"
                >
                  View Profile
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};