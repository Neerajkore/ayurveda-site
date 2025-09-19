import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  Users, 
  Calendar, 
  FileText, 
  TrendingUp, 
  Search,
  Plus,
  Eye,
  Edit,
  MessageCircle,
  Clock,
  CheckCircle,
  AlertCircle,
  Leaf,
  LogOut,
  User,
  Phone,
  Mail,
  Activity
} from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface User {
  id: string;
  email: string;
  user_metadata: {
    name: string;
    role: string;
  };
}

interface UserProfile {
  userId: string;
  role: string;
  name: string;
  [key: string]: any;
}

interface DoctorDashboardProps {
  user: User;
  profile: UserProfile;
  onSignOut: () => void;
}

export function DoctorDashboard({ user, profile, onSignOut }: DoctorDashboardProps) {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    try {
      const { createClient } = await import('@supabase/supabase-js');
      const supabase = createClient(
        `https://${projectId}.supabase.co`,
        publicAnonKey
      );
      
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.access_token) {
        const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-b5e4c45b`;
        
        const [patientsResponse, appointmentsResponse] = await Promise.all([
          fetch(`${baseUrl}/patients`, {
            headers: { 'Authorization': `Bearer ${session.access_token}` }
          }),
          fetch(`${baseUrl}/appointments`, {
            headers: { 'Authorization': `Bearer ${session.access_token}` }
          })
        ]);

        if (patientsResponse.ok) {
          const data = await patientsResponse.json();
          setPatients(data.patients || []);
        }

        if (appointmentsResponse.ok) {
          const data = await appointmentsResponse.json();
          setAppointments(data.appointments || []);
        }
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredPatients = patients.filter(patient =>
    patient.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const todayAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.datetime);
    const today = new Date();
    return aptDate.toDateString() === today.toDateString();
  });

  const upcomingAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.datetime);
    const today = new Date();
    return aptDate > today;
  }).slice(0, 5);

  return (
    <div className="min-h-screen bg-background font-inter">
      {/* Header */}
      <header className="bg-forest text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Leaf className="h-8 w-8 text-turmeric" />
              <div>
                <h1 className="text-xl font-poppins font-semibold">AyurVeda Care</h1>
                <p className="text-sm opacity-80">Doctor Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-medium">Dr. {profile.name || user.user_metadata?.name}</p>
                <p className="text-xs opacity-80">Ayurvedic Dietitian</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onSignOut} className="text-white hover:bg-sage">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="border-sage/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Patients</p>
                  <p className="text-2xl font-bold text-forest">{patients.length}</p>
                </div>
                <Users className="h-8 w-8 text-sage" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-sage/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's Appointments</p>
                  <p className="text-2xl font-bold text-forest">{todayAppointments.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-sage" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-sage/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Diet Plans</p>
                  <p className="text-2xl font-bold text-forest">24</p>
                </div>
                <FileText className="h-8 w-8 text-sage" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-sage/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                  <p className="text-2xl font-bold text-forest">92%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-sage" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard */}
        <Tabs defaultValue="patients" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-light-gray">
            <TabsTrigger value="patients" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Patients
            </TabsTrigger>
            <TabsTrigger value="appointments" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Appointments
            </TabsTrigger>
            <TabsTrigger value="diet-plans" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Diet Plans
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="resources" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Resources
            </TabsTrigger>
          </TabsList>

          {/* Patients Tab */}
          <TabsContent value="patients" className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-80"
                  />
                </div>
              </div>
              <Button className="bg-sage hover:bg-forest text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Patient
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Patient List */}
              <div className="lg:col-span-2">
                <Card className="border-sage/20">
                  <CardHeader>
                    <CardTitle className="font-poppins">Patient List</CardTitle>
                    <CardDescription>Manage your patient roster</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {filteredPatients.length > 0 ? (
                        filteredPatients.map((patient, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-light-gray cursor-pointer"
                               onClick={() => setSelectedPatient(patient)}>
                            <div className="flex items-center space-x-4">
                              <div className="w-10 h-10 bg-sage/20 rounded-full flex items-center justify-center">
                                <User className="h-5 w-5 text-sage" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-forest">{patient.name || 'Unknown'}</h4>
                                <p className="text-sm text-muted-foreground">{patient.email}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  {patient.doshaResult?.primary && (
                                    <Badge className="text-xs bg-turmeric text-forest">
                                      {patient.doshaResult.primary.toUpperCase()}
                                    </Badge>
                                  )}
                                  <span className="text-xs text-muted-foreground">
                                    Age: {patient.age || 'N/A'}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                                <MessageCircle className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8 text-muted-foreground">
                          {searchTerm ? 'No patients found matching your search.' : 'No patients registered yet.'}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Patient Details */}
              <div>
                <Card className="border-sage/20">
                  <CardHeader>
                    <CardTitle className="font-poppins">Patient Details</CardTitle>
                    <CardDescription>
                      {selectedPatient ? 'View patient information' : 'Select a patient to view details'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {selectedPatient ? (
                      <div className="space-y-4">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-sage/20 rounded-full flex items-center justify-center mx-auto mb-3">
                            <User className="h-8 w-8 text-sage" />
                          </div>
                          <h3 className="font-semibold text-lg text-forest">{selectedPatient.name}</h3>
                          <p className="text-sm text-muted-foreground">{selectedPatient.email}</p>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-sage" />
                            <span className="text-sm">{selectedPatient.phone || 'No phone number'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Activity className="h-4 w-4 text-sage" />
                            <span className="text-sm">Age: {selectedPatient.age || 'N/A'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-sage" />
                            <span className="text-sm">Gender: {selectedPatient.gender || 'N/A'}</span>
                          </div>
                        </div>

                        {selectedPatient.doshaResult && (
                          <div className="p-3 bg-light-gray rounded-lg">
                            <h4 className="font-semibold mb-2">Dosha Constitution</h4>
                            <div className="grid grid-cols-3 gap-2 text-center">
                              <div className="p-2 bg-dosha-vata rounded">
                                <div className="text-xs font-medium">Vata</div>
                                <div className="text-sm font-bold">{selectedPatient.doshaResult.vata}%</div>
                              </div>
                              <div className="p-2 bg-dosha-pitta rounded">
                                <div className="text-xs font-medium">Pitta</div>
                                <div className="text-sm font-bold">{selectedPatient.doshaResult.pitta}%</div>
                              </div>
                              <div className="p-2 bg-dosha-kapha rounded">
                                <div className="text-xs font-medium">Kapha</div>
                                <div className="text-sm font-bold">{selectedPatient.doshaResult.kapha}%</div>
                              </div>
                            </div>
                            <p className="text-xs text-center mt-2">
                              Primary: <span className="font-semibold">{selectedPatient.doshaResult.primary.toUpperCase()}</span>
                            </p>
                          </div>
                        )}

                        <div className="space-y-2">
                          <Button className="w-full bg-sage hover:bg-forest text-white">
                            <Edit className="h-4 w-4 mr-2" />
                            Create Diet Plan
                          </Button>
                          <Button variant="outline" className="w-full border-sage text-sage hover:bg-sage hover:text-white">
                            <Calendar className="h-4 w-4 mr-2" />
                            Schedule Appointment
                          </Button>
                          <Button variant="outline" className="w-full border-sage text-sage hover:bg-sage hover:text-white">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Send Message
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        Select a patient from the list to view their details and manage their care.
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Today's Schedule */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Clock className="h-5 w-5 text-sage" />
                    Today's Schedule
                  </CardTitle>
                  <CardDescription>
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {todayAppointments.length > 0 ? (
                      todayAppointments.map((appointment, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-sage rounded-full"></div>
                            <div>
                              <h4 className="font-semibold text-forest">
                                {appointment.patientName || 'Patient'}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {new Date(appointment.datetime).toLocaleTimeString('en-US', {
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })} - {appointment.type}
                              </p>
                            </div>
                          </div>
                          <Badge className="bg-sage text-white">
                            {appointment.status}
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6 text-muted-foreground">
                        No appointments scheduled for today
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Appointments */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Calendar className="h-5 w-5 text-sage" />
                    Upcoming Appointments
                  </CardTitle>
                  <CardDescription>Next 5 scheduled appointments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingAppointments.length > 0 ? (
                      upcomingAppointments.map((appointment, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <h4 className="font-semibold text-forest">
                              {appointment.patientName || 'Patient'}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {new Date(appointment.datetime).toLocaleDateString()} at{' '}
                              {new Date(appointment.datetime).toLocaleTimeString('en-US', {
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                          <Badge variant="outline" className="border-sage text-sage">
                            {appointment.type}
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6 text-muted-foreground">
                        No upcoming appointments
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Diet Plans Tab */}
          <TabsContent value="diet-plans">
            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="font-poppins">Diet Plan Builder</CardTitle>
                <CardDescription>Create and manage personalized diet plans</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-sage" />
                  <h3 className="text-lg font-semibold mb-2">Diet Plan Builder</h3>
                  <p>Create personalized Ayurvedic diet plans for your patients</p>
                  <Button className="mt-4 bg-sage hover:bg-forest text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Diet Plan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="font-poppins">Practice Analytics</CardTitle>
                <CardDescription>Track patient outcomes and practice performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 text-sage" />
                  <h3 className="text-lg font-semibold mb-2">Analytics Dashboard</h3>
                  <p>Comprehensive analytics and reporting tools coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources">
            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="font-poppins">Resource Library</CardTitle>
                <CardDescription>Access research papers, protocols, and educational content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Ayurvedic Nutrition Guidelines",
                      description: "Comprehensive guide to dosha-based nutrition",
                      type: "Guidelines"
                    },
                    {
                      title: "Seasonal Eating Protocols",
                      description: "Adapt diet plans for different seasons",
                      type: "Protocol"
                    },
                    {
                      title: "Food Combining Principles",
                      description: "Traditional Ayurvedic food combining rules",
                      type: "Reference"
                    },
                    {
                      title: "Therapeutic Recipes",
                      description: "Healing recipes for common conditions",
                      type: "Recipes"
                    },
                    {
                      title: "Research Papers",
                      description: "Latest research in Ayurvedic nutrition",
                      type: "Research"
                    },
                    {
                      title: "Continuing Education",
                      description: "Professional development resources",
                      type: "Education"
                    }
                  ].map((resource, index) => (
                    <Card key={index} className="border-sage/20 hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-forest">{resource.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {resource.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {resource.description}
                        </p>
                        <Button size="sm" variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                          Access
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}