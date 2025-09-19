import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Users, 
  Activity, 
  DollarSign, 
  TrendingUp, 
  Search,
  Settings,
  Database,
  Shield,
  Bell,
  BarChart3,
  Leaf,
  LogOut,
  UserCheck,
  UserX,
  Calendar,
  FileText,
  Globe
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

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

interface AdminPanelProps {
  user: User;
  profile: UserProfile;
  onSignOut: () => void;
}

export function AdminPanel({ user, profile, onSignOut }: AdminPanelProps) {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  async function fetchAdminData() {
    try {
      // In a real implementation, you would fetch admin-specific data
      // For now, we'll use mock data
      setUsers([
        { id: '1', name: 'Dr. Rajesh Kumar', email: 'rajesh@example.com', role: 'doctor', status: 'active', joinDate: '2024-01-15' },
        { id: '2', name: 'Priya Sharma', email: 'priya@example.com', role: 'patient', status: 'active', joinDate: '2024-02-20' },
        { id: '3', name: 'Dr. Maya Patel', email: 'maya@example.com', role: 'doctor', status: 'pending', joinDate: '2024-03-10' },
      ]);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Mock data for charts
  const userGrowthData = [
    { month: 'Jan', patients: 45, doctors: 3 },
    { month: 'Feb', patients: 78, doctors: 5 },
    { month: 'Mar', patients: 120, doctors: 8 },
    { month: 'Apr', patients: 165, doctors: 12 },
    { month: 'May', patients: 210, doctors: 15 },
    { month: 'Jun', patients: 245, doctors: 18 }
  ];

  const appointmentData = [
    { name: 'Completed', value: 85, color: '#4B6F44' },
    { name: 'Scheduled', value: 12, color: '#E6B800' },
    { name: 'Cancelled', value: 3, color: '#A47551' }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 15000 },
    { month: 'Feb', revenue: 23000 },
    { month: 'Mar', revenue: 31000 },
    { month: 'Apr', revenue: 42000 },
    { month: 'May', revenue: 38000 },
    { month: 'Jun', revenue: 55000 }
  ];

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
                <p className="text-sm opacity-80">Admin Panel</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-medium">{profile.name || user.user_metadata?.name}</p>
                <p className="text-xs opacity-80">System Administrator</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onSignOut} className="text-white hover:bg-sage">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Dashboard Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="border-sage/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold text-forest">1,247</p>
                  <p className="text-xs text-sage">+12% from last month</p>
                </div>
                <Users className="h-8 w-8 text-sage" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-sage/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Sessions</p>
                  <p className="text-2xl font-bold text-forest">342</p>
                  <p className="text-xs text-sage">Real-time</p>
                </div>
                <Activity className="h-8 w-8 text-sage" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-sage/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-forest">₹55,000</p>
                  <p className="text-xs text-sage">+18% from last month</p>
                </div>
                <DollarSign className="h-8 w-8 text-sage" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-sage/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">System Health</p>
                  <p className="text-2xl font-bold text-forest">99.9%</p>
                  <p className="text-xs text-sage">Uptime</p>
                </div>
                <TrendingUp className="h-8 w-8 text-sage" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Admin Panel */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-light-gray">
            <TabsTrigger value="overview" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Users
            </TabsTrigger>
            <TabsTrigger value="content" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Content
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="system" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              System
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-sage data-[state=active]:text-white">
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* User Growth Chart */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <TrendingUp className="h-5 w-5 text-sage" />
                    User Growth
                  </CardTitle>
                  <CardDescription>New registrations over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={userGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="month" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#ffffff', 
                          border: '1px solid #4B6F44',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar dataKey="patients" fill="#4B6F44" name="Patients" />
                      <Bar dataKey="doctors" fill="#E6B800" name="Doctors" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Revenue Chart */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <DollarSign className="h-5 w-5 text-sage" />
                    Revenue Trend
                  </CardTitle>
                  <CardDescription>Monthly revenue performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="month" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#ffffff', 
                          border: '1px solid #4B6F44',
                          borderRadius: '8px'
                        }}
                        formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#4B6F44" 
                        strokeWidth={3}
                        dot={{ fill: '#4B6F44', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Appointment Status */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Calendar className="h-5 w-5 text-sage" />
                    Appointment Status
                  </CardTitle>
                  <CardDescription>Current month overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center">
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={appointmentData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          dataKey="value"
                        >
                          {appointmentData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `${value}%`} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-1 gap-2 mt-4">
                    {appointmentData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          ></div>
                          <span className="text-sm">{item.name}</span>
                        </div>
                        <span className="text-sm font-semibold">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* System Status */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Activity className="h-5 w-5 text-sage" />
                    System Status
                  </CardTitle>
                  <CardDescription>Real-time monitoring</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'Database', status: 'Operational', value: 99.9 },
                    { name: 'API Server', status: 'Operational', value: 100 },
                    { name: 'Storage', status: 'Operational', value: 98.5 },
                    { name: 'Auth Service', status: 'Operational', value: 99.8 }
                  ].map((service, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-sage rounded-full"></div>
                        <span className="text-sm font-medium">{service.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-sage">{service.value}%</div>
                        <div className="text-xs text-muted-foreground">{service.status}</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Bell className="h-5 w-5 text-sage" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>Latest system events</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { action: 'New doctor registration', user: 'Dr. Maya Patel', time: '2 hours ago' },
                    { action: 'System backup completed', user: 'System', time: '4 hours ago' },
                    { action: 'Patient profile updated', user: 'Priya Sharma', time: '6 hours ago' },
                    { action: 'Diet plan created', user: 'Dr. Rajesh Kumar', time: '8 hours ago' }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 p-2 border rounded-lg">
                      <div className="w-2 h-2 bg-sage rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">
                          {activity.user} • {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-80"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                  Export Users
                </Button>
                <Button className="bg-sage hover:bg-forest text-white">
                  Invite User
                </Button>
              </div>
            </div>

            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="font-poppins">User Management</CardTitle>
                <CardDescription>Manage all platform users</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredUsers.map((user, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-sage/20 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-sage" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-forest">{user.name}</h4>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <p className="text-xs text-muted-foreground">
                            Joined: {new Date(user.joinDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge 
                          className={`capitalize ${
                            user.role === 'doctor' ? 'bg-sage text-white' : 
                            user.role === 'patient' ? 'bg-turmeric text-forest' : 
                            'bg-terracotta text-white'
                          }`}
                        >
                          {user.role}
                        </Badge>
                        <Badge 
                          variant="outline" 
                          className={`${
                            user.status === 'active' ? 'border-sage text-sage' : 
                            'border-saffron text-saffron'
                          }`}
                        >
                          {user.status}
                        </Badge>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                            <UserCheck className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="border-destructive text-destructive hover:bg-destructive hover:text-white">
                            <UserX className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content">
            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-poppins">
                  <FileText className="h-5 w-5 text-sage" />
                  Content Management
                </CardTitle>
                <CardDescription>Manage food database, recipes, and educational content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { title: 'Food Database', count: 1247, description: 'Ayurvedic food items and properties' },
                    { title: 'Recipe Library', count: 380, description: 'Therapeutic and dosha-specific recipes' },
                    { title: 'Educational Articles', count: 156, description: 'Health and nutrition articles' },
                    { title: 'Video Content', count: 89, description: 'Instructional and wellness videos' },
                    { title: 'Research Papers', count: 245, description: 'Scientific research and studies' },
                    { title: 'Meal Templates', count: 67, description: 'Pre-designed meal plan templates' }
                  ].map((item, index) => (
                    <Card key={index} className="border-sage/20 hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-forest">{item.title}</h4>
                          <Badge className="bg-sage text-white">{item.count}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                        <Button size="sm" className="bg-sage hover:bg-forest text-white">
                          Manage
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card className="border-sage/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-poppins">
                  <BarChart3 className="h-5 w-5 text-sage" />
                  Advanced Analytics
                </CardTitle>
                <CardDescription>Detailed platform analytics and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-sage" />
                  <h3 className="text-lg font-semibold mb-2">Advanced Analytics</h3>
                  <p>Comprehensive analytics dashboard with detailed insights coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Tab */}
          <TabsContent value="system">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Database className="h-5 w-5 text-sage" />
                    Database Management
                  </CardTitle>
                  <CardDescription>Backup, maintenance, and optimization</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Database Backup</h4>
                      <p className="text-sm text-muted-foreground">Last backup: 2 hours ago</p>
                    </div>
                    <Button size="sm" className="bg-sage hover:bg-forest text-white">
                      Backup Now
                    </Button>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Data Migration</h4>
                      <p className="text-sm text-muted-foreground">Export/Import data</p>
                    </div>
                    <Button size="sm" variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                      Manage
                    </Button>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Performance Monitoring</h4>
                      <p className="text-sm text-muted-foreground">System performance metrics</p>
                    </div>
                    <Button size="sm" variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                      View Metrics
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Shield className="h-5 w-5 text-sage" />
                    Security & Compliance
                  </CardTitle>
                  <CardDescription>Security monitoring and compliance tools</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Access Logs</h4>
                      <p className="text-sm text-muted-foreground">Monitor user access</p>
                    </div>
                    <Button size="sm" variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                      View Logs
                    </Button>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Security Scan</h4>
                      <p className="text-sm text-muted-foreground">Last scan: 24 hours ago</p>
                    </div>
                    <Button size="sm" className="bg-sage hover:bg-forest text-white">
                      Scan Now
                    </Button>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Compliance Report</h4>
                      <p className="text-sm text-muted-foreground">HIPAA compliance status</p>
                    </div>
                    <Button size="sm" variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                      Generate
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Settings className="h-5 w-5 text-sage" />
                    System Configuration
                  </CardTitle>
                  <CardDescription>Configure platform settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Platform Name</label>
                    <Input value="AyurVeda Care" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Default Language</label>
                    <Input value="English" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Time Zone</label>
                    <Input value="Asia/Kolkata" />
                  </div>
                  <Button className="bg-sage hover:bg-forest text-white">
                    Save Settings
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-sage/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-poppins">
                    <Globe className="h-5 w-5 text-sage" />
                    Integration Settings
                  </CardTitle>
                  <CardDescription>Manage third-party integrations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: 'Email Service', status: 'Connected', description: 'SMTP email delivery' },
                    { name: 'Payment Gateway', status: 'Connected', description: 'Razorpay integration' },
                    { name: 'SMS Service', status: 'Pending', description: 'SMS notifications' },
                    { name: 'Analytics', status: 'Connected', description: 'Google Analytics' }
                  ].map((integration, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <h4 className="font-semibold">{integration.name}</h4>
                        <p className="text-sm text-muted-foreground">{integration.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          className={integration.status === 'Connected' ? 'bg-sage text-white' : 'bg-saffron text-forest'}
                        >
                          {integration.status}
                        </Badge>
                        <Button size="sm" variant="outline" className="border-sage text-sage hover:bg-sage hover:text-white">
                          Configure
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}