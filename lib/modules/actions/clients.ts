"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/modules/supabase/server";
import type { Database } from "@/lib/types/database";

type ClientInsert = Database["public"]["Tables"]["clients"]["Insert"];

export async function createClientAction(formData: FormData) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return { error: "Unauthorized" };

	const payload: ClientInsert = {
		user_id: user.id,
		name: formData.get("name") as string,
		email: formData.get("email") as string,
		company: (formData.get("company") as string) || null,
		address: (formData.get("address") as string) || null,
		phone: (formData.get("phone") as string) || null,
		status: "active",
		total_invoiced: 0,
		invoice_count: 0,
	};

	const { error } = await supabase.from("clients").insert(payload);
	if (error) return { error: error.message };

	revalidatePath("/dashboard/clients");
	return { success: true };
}

export async function updateClientStatus(
	clientId: string,
	status: "active" | "vip" | "pending" | "archived",
) {
	const supabase = await createClient();
	const { error } = await supabase
		.from("clients")
		.update({ status, updated_at: new Date().toISOString() })
		.eq("id", clientId);

	if (error) return { error: error.message };
	revalidatePath("/dashboard/clients");
	return { success: true };
}

export async function deleteClient(clientId: string) {
	const supabase = await createClient();
	const { error } = await supabase.from("clients").delete().eq("id", clientId);
	if (error) return { error: error.message };
	revalidatePath("/dashboard/clients");
	return { success: true };
}
