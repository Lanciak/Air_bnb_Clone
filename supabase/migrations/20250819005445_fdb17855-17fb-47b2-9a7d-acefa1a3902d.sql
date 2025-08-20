-- Fix the user_type constraint and add test users
-- First update the profiles table to allow 'guest' and 'host' as user types
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_user_type_check;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_user_type_check CHECK (user_type IN ('client', 'worker', 'guest', 'host'));

-- Add test users with profiles for lecturer testing
INSERT INTO public.profiles (user_id, full_name, user_type, created_at, updated_at) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'John Doe', 'guest', now(), now()),
  ('550e8400-e29b-41d4-a716-446655440002', 'Jane Doe', 'host', now(), now())
ON CONFLICT (user_id) DO NOTHING;