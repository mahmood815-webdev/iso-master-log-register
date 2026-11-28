import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient'; // یا جہاں آپ کی supabase فائل ہے
import Login from './components/Login';