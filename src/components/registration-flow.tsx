import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Textarea } from './ui/textarea';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ChevronLeft, ChevronRight, Leaf, User, Activity, Heart, Brain, Droplets } from 'lucide-react';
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
  createdAt: string;
  [key: string]: any;
}

interface RegistrationFlowProps {
  onComplete: (user: User, profile: UserProfile) => void;
  onBack: () => void;
}

interface FormData {
  // Step 1: Basic Info
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: string;

  // Step 2: Physical Details
  age: number;
  gender: string;
  height: number;
  weight: number;
  bmi: number;

  // Step 3: Lifestyle Assessment
  activityLevel: string;
  sleepHours: number;
  bedTime: string;
  wakeTime: string;
  stressLevel: number;
  digestionPatterns: string[];

  // Step 4: Health Profile
  medicalConditions: string[];
  medications: string;
  allergies: string[];

  // Step 5: Dietary Preferences
  dietaryRestrictions: string[];
  favoriteFoods: string[];
  dislikedFoods: string[];
  eatingSchedule: string;

  // Step 6: Dosha Assessment
  doshaAnswers: Record<string, number>;
  doshaResult: {
    vata: number;
    pitta: number;
    kapha: number;
    primary: string;
  };
}

export function RegistrationFlow({ onComplete, onBack }: RegistrationFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'patient',
    age: 0,
    gender: '',
    height: 0,
    weight: 0,
    bmi: 0,
    activityLevel: '',
    sleepHours: 8,
    bedTime: '22:00',
    wakeTime: '06:00',
    stressLevel: 3,
    digestionPatterns: [],
    medicalConditions: [],
    medications: '',
    allergies: [],
    dietaryRestrictions: [],
    favoriteFoods: [],
    dislikedFoods: [],
    eatingSchedule: '',
    doshaAnswers: {},
    doshaResult: { vata: 0, pitta: 0, kapha: 0, primary: '' }
  });

  const totalSteps = 6;

  // Calculate BMI when height or weight changes
  React.useEffect(() => {
    if (formData.height > 0 && formData.weight > 0) {
      const heightInMeters = formData.height / 100;
      const bmi = formData.weight / (heightInMeters * heightInMeters);
      setFormData(prev => ({ ...prev, bmi: Math.round(bmi * 10) / 10 }));
    }
  }, [formData.height, formData.weight]);

  const doshaQuestions = [
    {
      id: 'bodyFrame',
      question: 'How would you describe your body frame?',
      answers: {
        vata: 'Thin, light, small-boned',
        pitta: 'Medium build, moderate weight',
        kapha: 'Large frame, heavier build'
      }
    },
    {
      id: 'skinType',
      question: 'What is your skin type?',
      answers: {
        vata: 'Dry, rough, thin',
        pitta: 'Soft, oily, warm',
        kapha: 'Thick, oily, cool'
      }
    },
    {
      id: 'hairType',
      question: 'How would you describe your hair?',
      answers: {
        vata: 'Dry, brittle, thin',
        pitta: 'Fine, soft, early graying',
        kapha: 'Thick, oily, strong'
      }
    },
    {
      id: 'appetite',
      question: 'How is your appetite?',
      answers: {
        vata: 'Variable, sometimes forget to eat',
        pitta: 'Strong, gets irritable when hungry',
        kapha: 'Steady, can skip meals easily'
      }
    },
    {
      id: 'digestion',
      question: 'How is your digestion?',
      answers: {
        vata: 'Irregular, gas, bloating',
        pitta: 'Strong, quick, acidic',
        kapha: 'Slow, steady, heavy feeling'
      }
    },
    {
      id: 'energy',
      question: 'What is your energy pattern?',
      answers: {
        vata: 'Quick bursts, then fatigue',
        pitta: 'Moderate, focused',
        kapha: 'Steady, strong endurance'
      }
    },
    {
      id: 'sleep',
      question: 'How do you sleep?',
      answers: {
        vata: 'Light, restless, wake easily',
        pitta: 'Moderate, purposeful dreams',
        kapha: 'Deep, long, hard to wake'
      }
    },
    {
      id: 'emotions',
      question: 'What are your emotional tendencies?',
      answers: {
        vata: 'Anxious, worried, creative',
        pitta: 'Intense, focused, competitive',
        kapha: 'Calm, stable, sometimes lazy'
      }
    },
    {
      id: 'weather',
      question: 'What weather do you prefer?',
      answers: {
        vata: 'Warm, humid weather',
        pitta: 'Cool, well-ventilated',
        kapha: 'Warm, dry weather'
      }
    },
    {
      id: 'activity',
      question: 'What type of activity do you prefer?',
      answers: {
        vata: 'Creative, varied, mental',
        pitta: 'Competitive, goal-oriented',
        kapha: 'Steady, relaxed, routine'
      }
    }
  ];

  function calculateDoshaResult() {
    const scores = { vata: 0, pitta: 0, kapha: 0 };
    
    Object.values(formData.doshaAnswers).forEach((choice: number) => {
      if (choice === 0) scores.vata++;
      else if (choice === 1) scores.pitta++;
      else if (choice === 2) scores.kapha++;
    });

    const total = scores.vata + scores.pitta + scores.kapha;
    const percentages = {
      vata: Math.round((scores.vata / total) * 100),
      pitta: Math.round((scores.pitta / total) * 100),
      kapha: Math.round((scores.kapha / total) * 100)
    };

    const primary = Object.entries(percentages).reduce((a, b) => 
      percentages[a[0]] > percentages[b[0]] ? a : b
    )[0];

    return { ...percentages, primary };
  }

  async function handleRegistration() {
    setLoading(true);
    setError('');

    try {
      // Calculate final dosha result
      const doshaResult = calculateDoshaResult();
      const finalFormData = { ...formData, doshaResult };

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-b5e4c45b/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          name: formData.name,
          role: formData.role,
          profile: finalFormData
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Registration failed');
      }

      // Now sign in the user
      const { createClient } = await import('@supabase/supabase-js');
      const supabase = createClient(
        `https://${projectId}.supabase.co`,
        publicAnonKey
      );

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password
      });

      if (signInError) throw signInError;

      if (data.user && data.session) {
        const user = data.user as User;
        const profile = { ...finalFormData, userId: user.id } as UserProfile;
        onComplete(user, profile);
      }

    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  function nextStep() {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleRegistration();
    }
  }

  function prevStep() {
    setCurrentStep(currentStep - 1);
  }

  function renderStep() {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <User className="h-12 w-12 text-sage mx-auto mb-3" />
              <h3 className="text-xl font-poppins font-semibold text-forest">Basic Information</h3>
              <p className="text-muted-foreground">Let's start with your basic details</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Account Type</Label>
              <Select value={formData.role} onValueChange={(value) => setFormData(prev => ({ ...prev, role: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select account type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="patient">Patient</SelectItem>
                  <SelectItem value="doctor">Ayurvedic Dietitian</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <Activity className="h-12 w-12 text-sage mx-auto mb-3" />
              <h3 className="text-xl font-poppins font-semibold text-forest">Physical Details</h3>
              <p className="text-muted-foreground">Help us understand your physical characteristics</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: parseInt(e.target.value) || 0 }))}
                  placeholder="25"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  value={formData.height || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, height: parseInt(e.target.value) || 0 }))}
                  placeholder="170"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={formData.weight || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, weight: parseInt(e.target.value) || 0 }))}
                  placeholder="65"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bmi">BMI</Label>
                <Input
                  id="bmi"
                  value={formData.bmi || ''}
                  placeholder="Auto-calculated"
                  disabled
                />
              </div>
            </div>

            {formData.bmi > 0 && (
              <div className="p-4 bg-turmeric/20 rounded-lg">
                <p className="text-sm text-forest">
                  <strong>BMI: {formData.bmi}</strong> - 
                  {formData.bmi < 18.5 ? ' Underweight' :
                   formData.bmi < 25 ? ' Normal weight' :
                   formData.bmi < 30 ? ' Overweight' : ' Obese'}
                </p>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Heart className="h-12 w-12 text-sage mx-auto mb-3" />
              <h3 className="text-xl font-poppins font-semibold text-forest">Lifestyle Assessment</h3>
              <p className="text-muted-foreground">Tell us about your daily routines and habits</p>
            </div>
            
            <div className="space-y-2">
              <Label>Activity Level</Label>
              <Select value={formData.activityLevel} onValueChange={(value) => setFormData(prev => ({ ...prev, activityLevel: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select activity level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary (little to no exercise)</SelectItem>
                  <SelectItem value="light">Light (light exercise 1-3 days/week)</SelectItem>
                  <SelectItem value="moderate">Moderate (moderate exercise 3-5 days/week)</SelectItem>
                  <SelectItem value="active">Active (hard exercise 6-7 days/week)</SelectItem>
                  <SelectItem value="very-active">Very Active (very hard exercise, physical job)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Sleep Hours</Label>
                <Input
                  type="number"
                  value={formData.sleepHours || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, sleepHours: parseInt(e.target.value) || 8 }))}
                  placeholder="8"
                />
              </div>
              <div className="space-y-2">
                <Label>Bedtime</Label>
                <Input
                  type="time"
                  value={formData.bedTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, bedTime: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Wake Time</Label>
                <Input
                  type="time"
                  value={formData.wakeTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, wakeTime: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Stress Level (1-5)</Label>
              <Slider
                value={[formData.stressLevel]}
                onValueChange={(value) => setFormData(prev => ({ ...prev, stressLevel: value[0] }))}
                max={5}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Low stress</span>
                <span>High stress</span>
              </div>
              <p className="text-sm text-center">Current: {formData.stressLevel}/5</p>
            </div>

            <div className="space-y-3">
              <Label>Digestion Patterns (select all that apply)</Label>
              <div className="grid grid-cols-2 gap-2">
                {['Regular bowel movements', 'Bloating', 'Gas', 'Acid reflux', 'Constipation', 'Loose stools'].map((pattern) => (
                  <div key={pattern} className="flex items-center space-x-2">
                    <Checkbox
                      id={pattern}
                      checked={formData.digestionPatterns.includes(pattern)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setFormData(prev => ({ ...prev, digestionPatterns: [...prev.digestionPatterns, pattern] }));
                        } else {
                          setFormData(prev => ({ ...prev, digestionPatterns: prev.digestionPatterns.filter(p => p !== pattern) }));
                        }
                      }}
                    />
                    <Label htmlFor={pattern} className="text-sm">{pattern}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Heart className="h-12 w-12 text-sage mx-auto mb-3" />
              <h3 className="text-xl font-poppins font-semibold text-forest">Health Profile</h3>
              <p className="text-muted-foreground">Share your health history for personalized care</p>
            </div>
            
            <div className="space-y-3">
              <Label>Medical Conditions (select all that apply)</Label>
              <div className="grid grid-cols-2 gap-2">
                {['Diabetes', 'Hypertension', 'Heart Disease', 'Thyroid', 'PCOS', 'Arthritis', 'Anxiety', 'Depression', 'IBS', 'Allergies'].map((condition) => (
                  <div key={condition} className="flex items-center space-x-2">
                    <Checkbox
                      id={condition}
                      checked={formData.medicalConditions.includes(condition)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setFormData(prev => ({ ...prev, medicalConditions: [...prev.medicalConditions, condition] }));
                        } else {
                          setFormData(prev => ({ ...prev, medicalConditions: prev.medicalConditions.filter(c => c !== condition) }));
                        }
                      }}
                    />
                    <Label htmlFor={condition} className="text-sm">{condition}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="medications">Current Medications</Label>
              <Textarea
                id="medications"
                value={formData.medications}
                onChange={(e) => setFormData(prev => ({ ...prev, medications: e.target.value }))}
                placeholder="List any medications you're currently taking..."
                rows={3}
              />
              <p className="text-xs text-muted-foreground">Include dosage and frequency if possible</p>
            </div>

            <div className="space-y-3">
              <Label>Known Allergies</Label>
              <div className="grid grid-cols-2 gap-2">
                {['Dairy', 'Gluten', 'Nuts', 'Soy', 'Eggs', 'Fish', 'Shellfish', 'Wheat'].map((allergy) => (
                  <div key={allergy} className="flex items-center space-x-2">
                    <Checkbox
                      id={allergy}
                      checked={formData.allergies.includes(allergy)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setFormData(prev => ({ ...prev, allergies: [...prev.allergies, allergy] }));
                        } else {
                          setFormData(prev => ({ ...prev, allergies: prev.allergies.filter(a => a !== allergy) }));
                        }
                      }}
                    />
                    <Label htmlFor={allergy} className="text-sm">{allergy}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Leaf className="h-12 w-12 text-sage mx-auto mb-3" />
              <h3 className="text-xl font-poppins font-semibold text-forest">Dietary Preferences</h3>
              <p className="text-muted-foreground">Help us create your personalized meal plans</p>
            </div>
            
            <div className="space-y-3">
              <Label>Dietary Restrictions</Label>
              <div className="grid grid-cols-2 gap-2">
                {['Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'Low-carb', 'Keto', 'Paleo', 'Jain'].map((restriction) => (
                  <div key={restriction} className="flex items-center space-x-2">
                    <Checkbox
                      id={restriction}
                      checked={formData.dietaryRestrictions.includes(restriction)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setFormData(prev => ({ ...prev, dietaryRestrictions: [...prev.dietaryRestrictions, restriction] }));
                        } else {
                          setFormData(prev => ({ ...prev, dietaryRestrictions: prev.dietaryRestrictions.filter(r => r !== restriction) }));
                        }
                      }}
                    />
                    <Label htmlFor={restriction} className="text-sm">{restriction}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Eating Schedule</Label>
              <Select value={formData.eatingSchedule} onValueChange={(value) => setFormData(prev => ({ ...prev, eatingSchedule: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select eating pattern" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3-meals">3 main meals</SelectItem>
                  <SelectItem value="5-small">5-6 small meals</SelectItem>
                  <SelectItem value="intermittent">Intermittent fasting</SelectItem>
                  <SelectItem value="grazing">Frequent snacking</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Favorite Foods</Label>
                <Textarea
                  value={formData.favoriteFoods.join(', ')}
                  onChange={(e) => setFormData(prev => ({ ...prev, favoriteFoods: e.target.value.split(', ').filter(f => f.trim()) }))}
                  placeholder="Rice, dal, vegetables, fruits..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Foods You Dislike</Label>
                <Textarea
                  value={formData.dislikedFoods.join(', ')}
                  onChange={(e) => setFormData(prev => ({ ...prev, dislikedFoods: e.target.value.split(', ').filter(f => f.trim()) }))}
                  placeholder="Spicy food, bitter gourd..."
                  rows={3}
                />
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Brain className="h-12 w-12 text-sage mx-auto mb-3" />
              <h3 className="text-xl font-poppins font-semibold text-forest">Dosha Assessment</h3>
              <p className="text-muted-foreground">Discover your Ayurvedic constitution</p>
            </div>

            <div className="space-y-6">
              {doshaQuestions.map((question, index) => (
                <div key={question.id} className="space-y-3">
                  <Label className="text-base font-medium">{index + 1}. {question.question}</Label>
                  <div className="grid gap-2">
                    {Object.entries(question.answers).map(([dosha, answer], answerIndex) => (
                      <div key={dosha} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-light-gray cursor-pointer"
                           onClick={() => setFormData(prev => ({ 
                             ...prev, 
                             doshaAnswers: { ...prev.doshaAnswers, [question.id]: answerIndex }
                           }))}>
                        <input
                          type="radio"
                          name={question.id}
                          value={answerIndex}
                          checked={formData.doshaAnswers[question.id] === answerIndex}
                          onChange={() => {}}
                          className="text-sage"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={`text-xs ${
                              dosha === 'vata' ? 'bg-dosha-vata' :
                              dosha === 'pitta' ? 'bg-dosha-pitta' : 'bg-dosha-kapha'
                            }`}>
                              {dosha.toUpperCase()}
                            </Badge>
                            <span className="text-sm">{answer}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {Object.keys(formData.doshaAnswers).length === doshaQuestions.length && (
              <div className="p-6 bg-light-gray rounded-lg">
                <h4 className="font-semibold mb-3">Your Dosha Assessment Result:</h4>
                {(() => {
                  const result = calculateDoshaResult();
                  return (
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-3 bg-dosha-vata rounded-lg">
                          <div className="font-semibold">Vata</div>
                          <div className="text-2xl font-bold">{result.vata}%</div>
                        </div>
                        <div className="p-3 bg-dosha-pitta rounded-lg">
                          <div className="font-semibold">Pitta</div>
                          <div className="text-2xl font-bold">{result.pitta}%</div>
                        </div>
                        <div className="p-3 bg-dosha-kapha rounded-lg">
                          <div className="font-semibold">Kapha</div>
                          <div className="text-2xl font-bold">{result.kapha}%</div>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-lg">Primary Dosha: <span className="text-sage">{result.primary.toUpperCase()}</span></p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Your personalized diet plan will be tailored to balance your {result.primary} constitution
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  }

  return (
    <div className="min-h-screen bg-background font-inter">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-sage" />
            <span className="text-xl font-poppins font-semibold text-forest">AyurVeda Care</span>
          </div>
          <Button variant="ghost" onClick={onBack}>
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Login
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-muted-foreground">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-muted-foreground">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
          </div>
          <Progress value={(currentStep / totalSteps) * 100} className="h-2" />
        </div>

        {/* Registration Form */}
        <div className="max-w-2xl mx-auto">
          <Card className="border-sage/20">
            <CardHeader>
              <CardTitle className="text-2xl font-poppins text-forest text-center">
                Create Your Account
              </CardTitle>
              <CardDescription className="text-center">
                Complete your profile for personalized Ayurvedic care
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              {renderStep()}

              {error && (
                <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="border-sage text-sage hover:bg-sage hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                
                <Button
                  onClick={nextStep}
                  disabled={loading}
                  className="bg-forest hover:bg-sage"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                      Creating Account...
                    </>
                  ) : currentStep === totalSteps ? (
                    'Complete Registration'
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}