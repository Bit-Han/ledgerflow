"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/modules/supabase/server";

export async function login(formData: FormData) {
	const supabase = await createClient();

	const data = {
		email: formData.get("email") as string,
		password: formData.get("password") as string,
	};

	const { error } = await supabase.auth.signInWithPassword(data);

	if (error) {
		return { error: error.message };
	}

	revalidatePath("/", "layout");
	redirect("/dashboard");
}

export async function signup(formData: FormData) {
	const supabase = await createClient();

	const fullName = formData.get("full_name") as string;
	const email = formData.get("email") as string;
	const password = formData.get("password") as string;

	const { data, error } = await supabase.auth.signUp({
		email,
		password,
		options: {
			data: { full_name: fullName },
		},
	});

	if (error) {
		return { error: error.message };
	}

	// Create profile row
	if (data.user) {
		await supabase.from("profiles").insert({
			id: data.user.id,
			full_name: fullName,
			plan: "free",
		});
	}

	revalidatePath("/", "layout");
	redirect("/dashboard");
}

export async function logout() {
	const supabase = await createClient();
	await supabase.auth.signOut();
	revalidatePath("/", "layout");
	redirect("/");
}
