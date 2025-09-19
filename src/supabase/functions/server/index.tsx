import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Health check endpoint
app.get("/make-server-b5e4c45b/health", (c) => {
  return c.json({ status: "ok" });
});

// Authentication middleware
async function requireAuth(request: Request) {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return { error: 'No access token provided', status: 401 };
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user?.id) {
    return { error: 'Invalid access token', status: 401 };
  }
  
  return { user, error: null };
}

// User Registration with Ayurvedic profile
app.post("/make-server-b5e4c45b/register", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name, role = 'patient', profile } = body;

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Registration error:', error);
      return c.json({ error: 'Failed to create user: ' + error.message }, 400);
    }

    // Store additional profile data in KV store
    if (profile && data.user) {
      await kv.set(`user_profile:${data.user.id}`, {
        ...profile,
        userId: data.user.id,
        role,
        createdAt: new Date().toISOString()
      });
    }

    return c.json({ 
      message: 'User registered successfully', 
      userId: data.user.id 
    });

  } catch (error) {
    console.log('Registration error:', error);
    return c.json({ error: 'Registration failed: ' + error.message }, 500);
  }
});

// Get user profile
app.get("/make-server-b5e4c45b/profile", async (c) => {
  try {
    const auth = await requireAuth(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, auth.status);
    }

    const profile = await kv.get(`user_profile:${auth.user.id}`);
    return c.json({ profile });

  } catch (error) {
    console.log('Get profile error:', error);
    return c.json({ error: 'Failed to get profile: ' + error.message }, 500);
  }
});

// Update user profile
app.put("/make-server-b5e4c45b/profile", async (c) => {
  try {
    const auth = await requireAuth(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, auth.status);
    }

    const body = await c.req.json();
    const existingProfile = await kv.get(`user_profile:${auth.user.id}`) || {};
    
    const updatedProfile = {
      ...existingProfile,
      ...body,
      userId: auth.user.id,
      updatedAt: new Date().toISOString()
    };

    await kv.set(`user_profile:${auth.user.id}`, updatedProfile);
    return c.json({ message: 'Profile updated successfully', profile: updatedProfile });

  } catch (error) {
    console.log('Update profile error:', error);
    return c.json({ error: 'Failed to update profile: ' + error.message }, 500);
  }
});

// Create diet plan
app.post("/make-server-b5e4c45b/diet-plans", async (c) => {
  try {
    const auth = await requireAuth(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, auth.status);
    }

    const body = await c.req.json();
    const { patientId, plan } = body;
    
    const dietPlan = {
      id: crypto.randomUUID(),
      patientId,
      doctorId: auth.user.id,
      plan,
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    await kv.set(`diet_plan:${dietPlan.id}`, dietPlan);
    
    // Add to patient's diet plans list
    const patientPlans = await kv.get(`patient_plans:${patientId}`) || [];
    patientPlans.push(dietPlan.id);
    await kv.set(`patient_plans:${patientId}`, patientPlans);

    return c.json({ message: 'Diet plan created successfully', dietPlan });

  } catch (error) {
    console.log('Create diet plan error:', error);
    return c.json({ error: 'Failed to create diet plan: ' + error.message }, 500);
  }
});

// Get diet plans for a patient
app.get("/make-server-b5e4c45b/diet-plans/:patientId", async (c) => {
  try {
    const auth = await requireAuth(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, auth.status);
    }

    const patientId = c.req.param('patientId');
    const planIds = await kv.get(`patient_plans:${patientId}`) || [];
    
    const plans = [];
    for (const planId of planIds) {
      const plan = await kv.get(`diet_plan:${planId}`);
      if (plan) plans.push(plan);
    }

    return c.json({ plans });

  } catch (error) {
    console.log('Get diet plans error:', error);
    return c.json({ error: 'Failed to get diet plans: ' + error.message }, 500);
  }
});

// Create appointment
app.post("/make-server-b5e4c45b/appointments", async (c) => {
  try {
    const auth = await requireAuth(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, auth.status);
    }

    const body = await c.req.json();
    const { doctorId, patientId, datetime, type, notes } = body;
    
    const appointment = {
      id: crypto.randomUUID(),
      doctorId,
      patientId,
      datetime,
      type, // 'consultation', 'followup', 'assessment'
      notes,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };

    await kv.set(`appointment:${appointment.id}`, appointment);
    
    // Add to doctor's appointments
    const doctorAppts = await kv.get(`doctor_appointments:${doctorId}`) || [];
    doctorAppts.push(appointment.id);
    await kv.set(`doctor_appointments:${doctorId}`, doctorAppts);
    
    // Add to patient's appointments
    const patientAppts = await kv.get(`patient_appointments:${patientId}`) || [];
    patientAppts.push(appointment.id);
    await kv.set(`patient_appointments:${patientId}`, patientAppts);

    return c.json({ message: 'Appointment created successfully', appointment });

  } catch (error) {
    console.log('Create appointment error:', error);
    return c.json({ error: 'Failed to create appointment: ' + error.message }, 500);
  }
});

// Get appointments for user
app.get("/make-server-b5e4c45b/appointments", async (c) => {
  try {
    const auth = await requireAuth(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, auth.status);
    }

    const userProfile = await kv.get(`user_profile:${auth.user.id}`);
    const role = userProfile?.role || 'patient';
    
    const appointmentIds = await kv.get(`${role}_appointments:${auth.user.id}`) || [];
    
    const appointments = [];
    for (const apptId of appointmentIds) {
      const appointment = await kv.get(`appointment:${apptId}`);
      if (appointment) appointments.push(appointment);
    }

    return c.json({ appointments });

  } catch (error) {
    console.log('Get appointments error:', error);
    return c.json({ error: 'Failed to get appointments: ' + error.message }, 500);
  }
});

// Get all patients (for doctors)
app.get("/make-server-b5e4c45b/patients", async (c) => {
  try {
    const auth = await requireAuth(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, auth.status);
    }

    // Get all user profiles with role 'patient'
    const allProfiles = await kv.getByPrefix('user_profile:');
    const patients = allProfiles.filter(profile => profile.role === 'patient');

    return c.json({ patients });

  } catch (error) {
    console.log('Get patients error:', error);
    return c.json({ error: 'Failed to get patients: ' + error.message }, 500);
  }
});

// Progress tracking
app.post("/make-server-b5e4c45b/progress", async (c) => {
  try {
    const auth = await requireAuth(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, auth.status);
    }

    const body = await c.req.json();
    const { type, value, notes, date } = body;
    
    const progressEntry = {
      id: crypto.randomUUID(),
      userId: auth.user.id,
      type, // 'weight', 'energy', 'symptoms', 'compliance'
      value,
      notes,
      date: date || new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    await kv.set(`progress:${progressEntry.id}`, progressEntry);
    
    // Add to user's progress list
    const userProgress = await kv.get(`user_progress:${auth.user.id}`) || [];
    userProgress.push(progressEntry.id);
    await kv.set(`user_progress:${auth.user.id}`, userProgress);

    return c.json({ message: 'Progress recorded successfully', progressEntry });

  } catch (error) {
    console.log('Record progress error:', error);
    return c.json({ error: 'Failed to record progress: ' + error.message }, 500);
  }
});

// Get progress data
app.get("/make-server-b5e4c45b/progress", async (c) => {
  try {
    const auth = await requireAuth(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, auth.status);
    }

    const progressIds = await kv.get(`user_progress:${auth.user.id}`) || [];
    
    const progressData = [];
    for (const progressId of progressIds) {
      const entry = await kv.get(`progress:${progressId}`);
      if (entry) progressData.push(entry);
    }

    // Sort by date, most recent first
    progressData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return c.json({ progressData });

  } catch (error) {
    console.log('Get progress error:', error);
    return c.json({ error: 'Failed to get progress: ' + error.message }, 500);
  }
});

Deno.serve(app.fetch);