import { createClient } from '@supabase/supabase-js';

// Récupère les variables d'environnement que nous avons définies dans .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// On s'assure que les variables d'environnement existent, sinon on lève une erreur claire.
// C'est une bonne pratique pour éviter les bugs difficiles à trouver plus tard.
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("L'URL et la clé 'anon' de Supabase doivent être définies dans le fichier .env.local");
}

// Crée une instance unique du client Supabase que nous pourrons utiliser dans toute l'application.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);