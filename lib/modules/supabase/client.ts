// import { createClient } from "@supabase/supabase-js";

// export function createSupabaseClient() {
// 	if (
// 		!process.env.NEXT_PUBLIC_SUPABASE_URL ||
// 		!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
// 	) {
// 		throw new Error("Supabase env not set");
// 	}

// 	return createClient(
// 		process.env.NEXT_PUBLIC_SUPABASE_URL,
// 		process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
// 	);
// }

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "../../types/database";

export function createClient() {
	return createBrowserClient<Database>(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
	);
}