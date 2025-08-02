import { useState, useMemo } from 'react';
import { doctors } from '@/data/doctors';
import { DoctorCard } from '@/components/DoctorCard';
import { SearchBar } from '@/components/SearchBar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Shield, Clock, Users } from 'lucide-react';
import heroImage from '@/assets/hero-medical.jpg';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = useMemo(() => {
    if (!searchQuery) return doctors;
    
    const query = searchQuery.toLowerCase();
    return doctors.filter(
      doctor =>
        doctor.name.toLowerCase().includes(query) ||
        doctor.specialization.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const stats = [
    { icon: Users, label: 'Qualified Doctors', value: `${doctors.length}+` },
    { icon: Heart, label: 'Happy Patients', value: '1000+' },
    { icon: Shield, label: 'Years Experience', value: '10+' },
    { icon: Clock, label: '24/7 Service', value: 'Available' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Health, Our 
              <span className="text-accent-foreground"> Priority</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
              Book appointments with qualified healthcare professionals. 
              Quality care, convenient scheduling, trusted doctors.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Badge variant="secondary" className="text-base px-4 py-2">
                ✓ Verified Doctors
              </Badge>
              <Badge variant="secondary" className="text-base px-4 py-2">
                ✓ Easy Booking
              </Badge>
              <Badge variant="secondary" className="text-base px-4 py-2">
                ✓ Secure & Private
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-accent/30 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find Your Doctor
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Search and book appointments with our qualified healthcare professionals
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <SearchBar onSearch={setSearchQuery} />
          </div>

          {/* Search Results */}
          {searchQuery && (
            <div className="mb-6">
              <p className="text-muted-foreground">
                Found {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} 
                {searchQuery && ` for "${searchQuery}"`}
              </p>
            </div>
          )}

          {/* Doctors Grid */}
          {filteredDoctors.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <Card className="max-w-md mx-auto">
              <CardContent className="p-8 text-center">
                <div className="text-muted-foreground mb-4">
                  <Users className="h-12 w-12 mx-auto opacity-50" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No doctors found</h3>
                <p className="text-muted-foreground">
                  Try searching with different keywords or specializations
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
};

export default Index;
