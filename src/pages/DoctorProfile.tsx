import { useParams, useNavigate } from 'react-router-dom';
import { doctors } from '@/data/doctors';
import { AppointmentForm } from '@/components/AppointmentForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Star, Clock, User, GraduationCap, Languages, MapPin } from 'lucide-react';
import { AppointmentForm as AppointmentFormType } from '@/types';

const DoctorProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const doctor = doctors.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Doctor not found</h1>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const handleAppointmentSubmit = (appointment: AppointmentFormType) => {
    console.log('Appointment booked:', { ...appointment, doctorId: doctor.id });
    // Here you would typically send the data to your backend
  };

  const getAvailabilityBadge = () => {
    switch (doctor.availability) {
      case 'available':
        return <Badge variant="success">Available Today</Badge>;
      case 'busy':
        return <Badge variant="warning">Busy Today</Badge>;
      case 'on-leave':
        return <Badge variant="destructive">On Leave</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 py-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="text-primary-foreground hover:bg-primary-foreground/10 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Doctors
          </Button>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <img
              src={doctor.profileImage}
              alt={doctor.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-primary-foreground/20"
            />
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{doctor.name}</h1>
                {getAvailabilityBadge()}
              </div>
              <p className="text-xl text-primary-foreground/80 mb-3">{doctor.specialization}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-primary-foreground/80">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{doctor.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{doctor.experience} years experience</span>
                </div>
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>Consultation: ${doctor.consultationFee}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Doctor Information */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  About
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{doctor.about}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {doctor.education.map((edu, index) => (
                    <li key={index} className="text-muted-foreground">{edu}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="h-5 w-5" />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {doctor.languages.map((language, index) => (
                    <Badge key={index} variant="secondary">{language}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Appointment Booking */}
          <div className="lg:col-span-2">
            <AppointmentForm doctor={doctor} onSubmit={handleAppointmentSubmit} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;