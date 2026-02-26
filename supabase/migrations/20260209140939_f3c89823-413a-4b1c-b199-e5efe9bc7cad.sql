
CREATE TABLE public.sakes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tipo TEXT NOT NULL,
  marca TEXT NOT NULL,
  regiao TEXT NOT NULL,
  teor_alcoolico NUMERIC(4,1) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.sakes ENABLE ROW LEVEL SECURITY;

-- Public read/write for simplicity (no auth required)
CREATE POLICY "Anyone can read sakes" ON public.sakes FOR SELECT USING (true);
CREATE POLICY "Anyone can insert sakes" ON public.sakes FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update sakes" ON public.sakes FOR UPDATE USING (true);
CREATE POLICY "Anyone can delete sakes" ON public.sakes FOR DELETE USING (true);
