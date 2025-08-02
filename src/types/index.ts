export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  profileImage: string;
  availability: 'available' | 'busy' | 'on-leave';
  experience: number;
  rating: number;
  about: string;
  education: string[];
  languages: string[];
  consultationFee: number;
  availableSlots: TimeSlot[];
}

export interface TimeSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  email: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface AppointmentForm {
  patientName: string;
  email: string;
  date: string;
  time: string;
}