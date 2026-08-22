import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://batrjemdsolbwlrrvbrj.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJhdHJqZW1kc29sYndscnJ2YnJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODczNzAxNzEsImV4cCI6MjEwMjk0NjE3MX0.IdqJ-Qk2OE2O4X3ES9I5O6QslCnCX2fGuHDHQnkVeQc'

export const supabase = createClient(supabaseUrl, supabaseKey)
