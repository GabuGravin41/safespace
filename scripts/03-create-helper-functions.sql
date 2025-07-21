-- Create function to check user role
CREATE OR REPLACE FUNCTION public.check_user_role(required_role TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (auth.jwt() ->> 'app_metadata')::jsonb ->> 'role' = required_role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to get user role
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS TEXT AS $$
BEGIN
  RETURN (auth.jwt() ->> 'app_metadata')::jsonb ->> 'role';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user has minimum role level
CREATE OR REPLACE FUNCTION public.has_role_level(min_role TEXT)
RETURNS BOOLEAN AS $$
DECLARE
    current_role TEXT;
    role_hierarchy INTEGER;
BEGIN
    SELECT role::TEXT INTO current_role 
    FROM public.profiles 
    WHERE user_id = auth.uid();
    
    -- Define role hierarchy: general_user = 1, professional = 2, admin = 3
    role_hierarchy := CASE current_role
        WHEN 'admin' THEN 3
        WHEN 'professional' THEN 2
        WHEN 'general_user' THEN 1
        ELSE 0
    END;
    
    RETURN role_hierarchy >= CASE min_role
        WHEN 'admin' THEN 3
        WHEN 'professional' THEN 2
        WHEN 'general_user' THEN 1
        ELSE 0
    END;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to update user role (admin only)
CREATE OR REPLACE FUNCTION public.update_user_role(user_id UUID, new_role TEXT)
RETURNS VOID AS $$
BEGIN
  -- Check if current user is admin
  IF NOT public.check_user_role('admin') THEN
    RAISE EXCEPTION 'Only admins can update user roles';
  END IF;
  
  -- Update the profile
  UPDATE public.profiles 
  SET role = new_role, updated_at = NOW()
  WHERE profiles.user_id = update_user_role.user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON public.profiles TO authenticated;
GRANT ALL ON public.documents TO authenticated;
GRANT EXECUTE ON FUNCTION public.check_user_role(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_user_role() TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_role_level(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.update_user_role(UUID, TEXT) TO authenticated;
