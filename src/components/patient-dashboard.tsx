import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar } from './ui/calendar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Leaf, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  Heart, 
  Droplets, 
  Sun, 
  Moon, 
  BookOpen,
  MessageCircle,
  Settings,
  LogOut,
  ChevronRight,
  Apple,
  Utensils,
  Activity,
  Clock,
  Target
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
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
  doshaResult?: {
    vata: number;
    pitta: number;
    kapha: number;
    primary: string;
  };
  [key: string]: any;
}

interface PatientDashboardProps {
  user: User;
  profile: UserProfile;
  onSignOut: () => void;
}

export function PatientDashboard({ user, profile, onSignOut }: PatientDashboardProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [dietPlans, setDietPlans] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [progressData, setProgressData] = useState([]);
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
        
        // Fetch diet plans, appointments, and progress data
        const [dietResponse, appointmentResponse, progressResponse] = await Promise.all([
          fetch(`${baseUrl}/diet-plans/${user.id}`, {
            headers: { 'Authorization': `Bearer ${session.access_token}` }
          }),
          fetch(`${baseUrl}/appointments`, {
            headers: { 'Authorization': `Bearer ${session.access_token}` }
          }),
          fetch(`${baseUrl}/progress`, {
            headers: { 'Authorization': `Bearer ${session.access_token}` }
          })
        ]);

        if (dietResponse.ok) {
          const data = await dietResponse.json();
          setDietPlans(data.plans || []);
        }

        if (appointmentResponse.ok) {
          const data = await appointmentResponse.json();
          setAppointments(data.appointments || []);
        }

        if (progressResponse.ok) {
          const data = await progressResponse.json();
          setProgressData(data.progressData || []);
        }
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }

  const doshaColors = {
    vata: '#E8F4F8',
    pitta: '#FFF2E6',
    kapha: '#F0F8E8'
  };

  const primaryDosha = profile.doshaResult?.primary || 'vata';
  
  // Sample data for charts
  const weightData = [
    { date: '2024-01', weight: 70 },
    { date: '2024-02', weight: 69.5 },
    { date: '2024-03', weight: 69 },
    { date: '2024-04', weight: 68.5 },
    { date: '2024-05', weight: 68 },
    { date: '2024-06', weight: 67.5 }
  ];

  const nutritionData = [
    { name: 'Carbs', value: 45, color: '#4B6F44' },
    { name: 'Protein', value: 25, color: '#A47551' },
    { name: 'Fat', value: 30, color: '#E6B800' }
  ];

  const doshaRecommendations = {
    vata: {
      tip: "Start your day with warm, cooked foods and avoid cold drinks",
      foods: ["Warm oatmeal", "Cooked vegetables", "Herbal teas", "Nuts"],
      avoid: ["Cold salads", "Iced drinks", "Raw vegetables"]
    },
    pitta: {
      tip: "Cool and refreshing foods will help balance your fire energy",
      foods: ["Fresh fruits", "Coconut water", "Leafy greens", "Cooling herbs"],
      avoid: ["Spicy foods", "Fried foods", "Excessive heat"]
    },
    kapha: {
      tip: "Light, warm, and spicy foods will boost your metabolism",
      foods: ["Ginger tea", "Quinoa", "Steamed vegetables", "Warming spices"],
      avoid: ["Heavy foods", "Dairy", "Sweet foods"]
    }
  };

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
                <p className="text-sm opacity-80">Patient Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-medium">{profile.name || user.user_metadata?.name}</p>
                <p className="text-xs opacity-80">
                  Primary Dosha: <span className="capitalize">{primaryDosha}</span>
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={onSignOut} className="text-white hover:bg-sage">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="mb-6">
          <Card className={`bg-gradient-to-r ${primaryDosha === 'vata' ? 'from-blue-50 to-blue-100' : 
                                                 primaryDosha === 'pitta' ? 'from-orange-50 to-orange-100' : 
                                                 'from-green-50 to-green-100'} border-sage/20`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-poppins font-bold text-forest mb-2">
                    Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, {profile.name?.split(' ')[0]}!
                  </h2>
                  <p className="text-clay mb-3 font-crimson italic">
                    {doshaRecommendations[primaryDosha]?.tip}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-sage text-white">
                      Primary Dosha: {primaryDosha.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className="border-terracotta text-terracotta">
                      Today's Focus: Mindful Eating
                    </Badge>
                  </div>
                </div>
                <div className="hidden md:block">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1677599082447-6549af4c5454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxheXVydmVkaWMlMjBoZXJicyUyMHNwaWNlc3xlbnwxfHx8fDE3NTc5NTU4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Ayurvedic herbs and spices"
                    className="w-32 h-24 object-cover rounded-lg"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-light-gray">
            <TabsTrigger value="overview" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="diet-plan" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Diet Plan
            </TabsTrigger>
            <TabsTrigger value="nutrition" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Nutrition
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Progress
            </TabsTrigger>
            <TabsTrigger value="appointments" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Appointments
            </TabsTrigger>
            <TabsTrigger value="education" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Learn
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-sage/20">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Today's Meals</p>
                      <p className="text-2xl font-bold text-forest">3/3</p>
                    </div>
                    <Utensils className="h-8 w-8 text-sage" />
                  </div>
                  <Progress value={100} className="mt-2" />
                </CardContent>
              </Card>

              <Card className="border-sage/20">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Water Intake</p>
                      <p className="text-2xl font-bold text-forest">6/8</p>
                    </div>
                    <Droplets className="h-8 w-8 text-sage" />
                  </div>
                  <Progress value={75} className="mt-2" />
                </CardContent>
              </Card>

              <Card className="border-sage/20">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Exercise</p>
                      <p className="text-2xl font-bold text-forest">45m</p>
                    </div>
                    <Activity className="h-8 w-8 text-sage" />
                  </div>
                  <Progress value={90} className="mt-2" />
                </CardContent>
              </Card>

              <Card className="border-sage/20">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Sleep Quality</p>
                      <p className="text-2xl font-bold text-forest">8.2h</p>
                    </div>
                    <Moon className="h-8 w-8 text-sage" />
                  </div>
                  <Progress value={85} className="mt-2" />
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weight Progress Chart */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <TrendingUp className="h-5 w-5 text-sage" />
                    Weight Progress
                  </CardTitle>
                  <CardDescription>Your weight journey over the last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={weightData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#ffffff', 
                          border: '1px solid #4B6F44',
                          borderRadius: '8px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="weight" 
                        stroke="#4B6F44" 
                        strokeWidth={3}
                        dot={{ fill: '#4B6F44', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Dosha Balance */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Target className="h-5 w-5 text-sage" />
                    Your Dosha Constitution
                  </CardTitle>
                  <CardDescription>Based on your recent assessment</CardDescription>
                </CardHeader>
                <CardContent>
                  {profile.doshaResult && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-3">
                        <div className="text-center p-3 bg-dosha-vata rounded-lg">
                          <div className="text-sm font-medium">Vata</div>
                          <div className="text-xl font-bold">{profile.doshaResult.vata}%</div>
                          <div className="text-xs text-muted-foreground">Air & Space</div>
                        </div>
                        <div className="text-center p-3 bg-dosha-pitta rounded-lg">
                          <div className="text-sm font-medium">Pitta</div>
                          <div className="text-xl font-bold">{profile.doshaResult.pitta}%</div>
                          <div className="text-xs text-muted-foreground">Fire & Water</div>
                        </div>
                        <div className="text-center p-3 bg-dosha-kapha rounded-lg">
                          <div className="text-sm font-medium">Kapha</div>
                          <div className="text-xl font-bold">{profile.doshaResult.kapha}%</div>
                          <div className="text-xs text-muted-foreground">Earth & Water</div>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-light-gray rounded-lg">
                        <h4 className="font-semibold mb-2">Recommended Foods for {primaryDosha.toUpperCase()}:</h4>
                        <div className="flex flex-wrap gap-2">
                          {doshaRecommendations[primaryDosha]?.foods.map((food, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {food}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Diet Plan Tab */}
          <TabsContent value="diet-plan" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Today's Meal Plan */}
              <div className="lg:col-span-2">
                <Card className="border-sage/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-poppins">
                      <Utensils className="h-5 w-5 text-sage" />
                      Today's Meal Plan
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
                  <CardContent className="space-y-4">
                    {[
                      { 
                        meal: 'Breakfast', 
                        time: '7:00 AM', 
                        items: ['Warm quinoa porridge with almonds', 'Herbal tea', 'Fresh berries'],
                        calories: 350,
                        status: 'completed'
                      },
                      { 
                        meal: 'Lunch', 
                        time: '12:30 PM', 
                        items: ['Kitchdi with ghee', 'Steamed vegetables', 'Mint chutney'],
                        calories: 450,
                        status: 'completed'
                      },
                      { 
                        meal: 'Snack', 
                        time: '4:00 PM', 
                        items: ['Spiced almonds', 'Coconut water'],
                        calories: 180,
                        status: 'pending'
                      },
                      { 
                        meal: 'Dinner', 
                        time: '7:00 PM', 
                        items: ['Moong dal soup', 'Roti', 'Sautéed spinach'],
                        calories: 380,
                        status: 'pending'
                      }
                    ].map((mealPlan, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 border rounded-lg">
                        <div className="flex-shrink-0">
                          <div className={`w-3 h-3 rounded-full mt-2 ${
                            mealPlan.status === 'completed' ? 'bg-sage' : 'bg-gray-300'
                          }`}></div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-forest">{mealPlan.meal}</h4>
                            <div className="flex items-center gap-2">
                              <Badge variant={mealPlan.status === 'completed' ? 'default' : 'outline'} className="text-xs">
                                {mealPlan.calories} cal
                              </Badge>
                              <span className="text-sm text-muted-foreground">{mealPlan.time}</span>
                            </div>
                          </div>
                          <ul className="text-sm text-clay space-y-1">
                            {mealPlan.items.map((item, itemIndex) => (
                              <li key={itemIndex} className="flex items-center gap-2">
                                <span className="w-1 h-1 bg-terracotta rounded-full"></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                          {mealPlan.status === 'pending' && (
                            <Button size="sm" className="mt-2 bg-sage hover:bg-forest text-white">
                              Mark as Completed
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Calendar and Quick Actions */}
              <div className="space-y-4">
                <Card className="border-sage/20">
                  <CardHeader>
                    <CardTitle className="font-poppins">Meal Calendar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md border-sage/20"
                    />
                  </CardContent>
                </Card>

                <Card className="border-sage/20">
                  <CardHeader>
                    <CardTitle className="font-poppins">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full justify-start bg-sage hover:bg-forest text-white">
                      <Apple className="h-4 w-4 mr-2" />
                      Generate Grocery List
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-sage text-sage hover:bg-sage hover:text-white">
                      <BookOpen className="h-4 w-4 mr-2" />
                      View Recipes
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-sage text-sage hover:bg-sage hover:text-white">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Ask Dietitian
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Nutrition Tab */}
          <TabsContent value="nutrition" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Daily Nutrition Breakdown */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Target className="h-5 w-5 text-sage" />
                    Today's Nutrition
                  </CardTitle>
                  <CardDescription>Macronutrient distribution</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center">
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={nutritionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          dataKey="value"
                        >
                          {nutritionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `${value}%`} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    {nutritionData.map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="flex items-center justify-center gap-2 mb-1">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          ></div>
                          <span className="text-sm font-medium">{item.name}</span>
                        </div>
                        <p className="text-lg font-bold text-forest">{item.value}%</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Nutritional Goals */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Heart className="h-5 w-5 text-sage" />
                    Nutritional Goals
                  </CardTitle>
                  <CardDescription>Track your daily targets</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: 'Calories', current: 1650, target: 1800, unit: 'kcal' },
                    { label: 'Protein', current: 85, target: 100, unit: 'g' },
                    { label: 'Fiber', current: 22, target: 25, unit: 'g' },
                    { label: 'Water', current: 6, target: 8, unit: 'glasses' }
                  ].map((goal, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{goal.label}</span>
                        <span className="text-muted-foreground">
                          {goal.current}/{goal.target} {goal.unit}
                        </span>
                      </div>
                      <Progress 
                        value={(goal.current / goal.target) * 100} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Food Log */}
            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-poppins">
                  <Clock className="h-5 w-5 text-sage" />
                  Food Log
                </CardTitle>
                <CardDescription>Track everything you eat and drink</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { time: '7:30 AM', food: 'Quinoa porridge with almonds', calories: 250 },
                    { time: '10:00 AM', food: 'Green tea', calories: 5 },
                    { time: '12:45 PM', food: 'Kitchdi with vegetables', calories: 380 },
                    { time: '3:30 PM', food: 'Mixed nuts', calories: 160 }
                  ].map((entry, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="text-sm text-muted-foreground min-w-16">{entry.time}</div>
                        <div className="font-medium">{entry.food}</div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {entry.calories} cal
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 bg-sage hover:bg-forest text-white">
                  Add Food Entry
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Other tabs would continue similarly... */}
          <TabsContent value="progress">
            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="font-poppins">Progress Tracking</CardTitle>
                <CardDescription>Monitor your health journey</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Progress tracking features coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appointments">
            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="font-poppins">Appointments</CardTitle>
                <CardDescription>Manage your consultations</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Appointment management coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="education">
            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="font-poppins">Educational Content</CardTitle>
                <CardDescription>Learn about Ayurvedic nutrition</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Educational resources coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}