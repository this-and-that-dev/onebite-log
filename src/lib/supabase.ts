import { createClient } from "@supabase/supabase-js";
import { type Database } from "@/database.types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

//Database 를 넘겨주는 이유는
//Database 의 타입을 참고해서
//데이터를 조회하거나 수정할 때 타입오류에서 안전하게 개발을 도와준다.
const supabase = createClient<Database>(supabaseUrl, supabaseKey);

export default supabase;
