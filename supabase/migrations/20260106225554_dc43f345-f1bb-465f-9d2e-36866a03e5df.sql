-- Create table for form submissions
CREATE TABLE public.form_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  message TEXT,
  source_page TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (public form submissions)
CREATE POLICY "Anyone can submit a form" 
ON public.form_submissions 
FOR INSERT 
WITH CHECK (true);

-- Only authenticated users (admin) can view submissions
CREATE POLICY "Only authenticated users can view submissions" 
ON public.form_submissions 
FOR SELECT 
USING (auth.uid() IS NOT NULL);