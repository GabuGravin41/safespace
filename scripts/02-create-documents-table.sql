-- Create documents table
CREATE TABLE IF NOT EXISTS public.documents (
  id SERIAL PRIMARY KEY,
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  visibility TEXT CHECK (visibility IN ('private', 'professional', 'admin')) DEFAULT 'private',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on documents
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- RLS Policies for documents table
-- SELECT: Role-based access
CREATE POLICY "Document access by role" ON public.documents
  FOR SELECT USING (
    -- Admins see all documents
    (auth.jwt() ->> 'app_metadata')::jsonb ->> 'role' = 'admin' OR
    -- Professionals see professional and their own private documents
    (
      (auth.jwt() ->> 'app_metadata')::jsonb ->> 'role' = 'professional' AND
      (visibility IN ('professional', 'private') AND owner_id = auth.uid())
    ) OR
    -- General users see only their own private documents
    (
      (auth.jwt() ->> 'app_metadata')::jsonb ->> 'role' = 'general_user' AND
      visibility = 'private' AND owner_id = auth.uid()
    )
  );

-- INSERT: Owner must be auth.uid()
CREATE POLICY "Users can insert own documents" ON public.documents
  FOR INSERT WITH CHECK (owner_id = auth.uid());

-- UPDATE: Only owner or admin
CREATE POLICY "Users can update own documents" ON public.documents
  FOR UPDATE USING (
    owner_id = auth.uid() OR
    (auth.jwt() ->> 'app_metadata')::jsonb ->> 'role' = 'admin'
  );

-- DELETE: Only owner or admin
CREATE POLICY "Users can delete own documents" ON public.documents
  FOR DELETE USING (
    owner_id = auth.uid() OR
    (auth.jwt() ->> 'app_metadata')::jsonb ->> 'role' = 'admin'
  );
