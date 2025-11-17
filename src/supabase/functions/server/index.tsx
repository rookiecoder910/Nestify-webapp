import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";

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

// Helper to verify auth token and get user
async function getUser(authHeader: string | null) {
  if (!authHeader) return null;
  
  const token = authHeader.replace('Bearer ', '');
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );
  
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return null;
  
  return user;
}

// Health check endpoint
app.get("/make-server-546693f5/health", (c) => {
  return c.json({ status: "ok" });
});

// Auth routes
app.post("/make-server-546693f5/auth/signup", async (c) => {
  try {
    const { email, password, name, role } = await c.req.json();
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.log('Signup error:', error);
      return c.json({ message: error.message }, 400);
    }
    
    // Store user profile in KV
    await kv.set(`user:${data.user.id}`, { id: data.user.id, email, name, role });
    
    // Create session for the user
    const { data: sessionData, error: sessionError } = await supabase.auth.admin.generateLink({
      type: 'magiclink',
      email,
    });
    
    return c.json({ 
      user: { id: data.user.id, email, name, role },
      access_token: data.user.id,
    });
  } catch (error: any) {
    console.log('Signup exception:', error);
    return c.json({ message: error.message || 'Signup failed' }, 500);
  }
});

app.get("/make-server-546693f5/user/profile", async (c) => {
  try {
    const user = await getUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    
    const profile = await kv.get(`user:${user.id}`);
    if (!profile) {
      return c.json({ message: 'Profile not found' }, 404);
    }
    
    return c.json(profile);
  } catch (error: any) {
    console.log('Profile fetch error:', error);
    return c.json({ message: error.message }, 500);
  }
});

// Property routes
app.get("/make-server-546693f5/properties", async (c) => {
  try {
    const properties = await kv.getByPrefix('property:');
    return c.json(properties);
  } catch (error: any) {
    console.log('Error fetching properties:', error);
    return c.json({ message: error.message }, 500);
  }
});

app.get("/make-server-546693f5/properties/my-properties", async (c) => {
  try {
    const user = await getUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    
    const allProperties = await kv.getByPrefix('property:');
    const userProperties = allProperties.filter((p: any) => p.ownerId === user.id);
    
    return c.json(userProperties);
  } catch (error: any) {
    console.log('Error fetching user properties:', error);
    return c.json({ message: error.message }, 500);
  }
});

app.post("/make-server-546693f5/properties", async (c) => {
  try {
    const user = await getUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    
    const profile = await kv.get(`user:${user.id}`);
    if (!profile || profile.role !== 'owner') {
      return c.json({ message: 'Only owners can add properties' }, 403);
    }
    
    const propertyData = await c.req.json();
    const propertyId = Date.now();
    
    const property = {
      id: propertyId,
      ...propertyData,
      ownerId: user.id,
      rating: 0,
      reviews: 0,
      image: "https://images.unsplash.com/photo-1623334663819-1bb79f9f03f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3N0ZWwlMjByb29tfGVufDF8fHx8MTc1OTU3MzI5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gallery: [],
      facilities: [],
      createdAt: new Date().toISOString(),
    };
    
    await kv.set(`property:${propertyId}`, property);
    
    return c.json(property, 201);
  } catch (error: any) {
    console.log('Error creating property:', error);
    return c.json({ message: error.message }, 500);
  }
});

app.put("/make-server-546693f5/properties/:id", async (c) => {
  try {
    const user = await getUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    
    const propertyId = c.req.param('id');
    const existingProperty = await kv.get(`property:${propertyId}`);
    
    if (!existingProperty) {
      return c.json({ message: 'Property not found' }, 404);
    }
    
    if (existingProperty.ownerId !== user.id) {
      return c.json({ message: 'You can only edit your own properties' }, 403);
    }
    
    const updates = await c.req.json();
    const updatedProperty = { ...existingProperty, ...updates, id: Number(propertyId) };
    
    await kv.set(`property:${propertyId}`, updatedProperty);
    
    return c.json(updatedProperty);
  } catch (error: any) {
    console.log('Error updating property:', error);
    return c.json({ message: error.message }, 500);
  }
});

app.delete("/make-server-546693f5/properties/:id", async (c) => {
  try {
    const user = await getUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    
    const propertyId = c.req.param('id');
    const existingProperty = await kv.get(`property:${propertyId}`);
    
    if (!existingProperty) {
      return c.json({ message: 'Property not found' }, 404);
    }
    
    if (existingProperty.ownerId !== user.id) {
      return c.json({ message: 'You can only delete your own properties' }, 403);
    }
    
    await kv.del(`property:${propertyId}`);
    
    return c.json({ message: 'Property deleted successfully' });
  } catch (error: any) {
    console.log('Error deleting property:', error);
    return c.json({ message: error.message }, 500);
  }
});

// Saved properties routes
app.get("/make-server-546693f5/saved-properties", async (c) => {
  try {
    const user = await getUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    
    const saved = await kv.get(`saved:${user.id}`) || [];
    return c.json(saved);
  } catch (error: any) {
    console.log('Error fetching saved properties:', error);
    return c.json({ message: error.message }, 500);
  }
});

app.post("/make-server-546693f5/saved-properties/:id", async (c) => {
  try {
    const user = await getUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    
    const propertyId = c.req.param('id');
    const saved = await kv.get(`saved:${user.id}`) || [];
    
    if (!saved.includes(Number(propertyId))) {
      saved.push(Number(propertyId));
      await kv.set(`saved:${user.id}`, saved);
    }
    
    return c.json({ message: 'Property saved' });
  } catch (error: any) {
    console.log('Error saving property:', error);
    return c.json({ message: error.message }, 500);
  }
});

app.delete("/make-server-546693f5/saved-properties/:id", async (c) => {
  try {
    const user = await getUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    
    const propertyId = c.req.param('id');
    const saved = await kv.get(`saved:${user.id}`) || [];
    
    const filtered = saved.filter((id: number) => id !== Number(propertyId));
    await kv.set(`saved:${user.id}`, filtered);
    
    return c.json({ message: 'Property removed from saved' });
  } catch (error: any) {
    console.log('Error removing saved property:', error);
    return c.json({ message: error.message }, 500);
  }
});

Deno.serve(app.fetch);