import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wmdobltpxssovzfpxfki.supabase.co';
const supabaseKey = 'sb_publishable_ra8AReXdo2Ob_zBVYUfvAw_m-rx9YfZ';

const supabase = createClient(supabaseUrl, supabaseKey);

async function createAdmin() {
  const { data, error } = await supabase.auth.signUp({
    email: 'kingprince20055@gmail.com',
    password: 'Rahman@2005',
  });
  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log('Success:', data.user.id);
  }
}

createAdmin();
