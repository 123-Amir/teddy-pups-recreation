import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(url, anonKey);

export interface EnquiryInput {
  name: string;
  phone: string;
  email: string | null;
  area: string | null;
  puppySlug: string | null;
  message: string | null;
}

export async function submitEnquiry(input: EnquiryInput): Promise<void> {
  const { error } = await supabase.from('enquiries').insert({
    name: input.name,
    phone: input.phone,
    email: input.email || null,
    area: input.area || null,
    puppy_slug: input.puppySlug || null,
    message: input.message || null,
  });
  if (error) throw error;
}
