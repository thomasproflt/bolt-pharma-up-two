import { supabase } from "../lib/supabase";

export async function verifyAndConsumeCode(code: string) {
    // 1️⃣ Buscar o código
    const { data, error } = await supabase
        .from("product_auth_codes")
        .select("*")
        .eq("code", code)
        .single();

    if (error || !data) {
        return { status: "invalid" };
    }

    // 2️⃣ Se já foi usado
    if (data.is_used) {
        return {
            status: "alreadyVerified",
            product: data.product_name,
            usedAt: data.used_at
        };
    }

    // 3️⃣ Marcar como usado
    await supabase
        .from("product_auth_codes")
        .update({
            is_used: true,
            used_at: new Date().toISOString()
        })
        .eq("id", data.id);

    return {
        status: "success",
        product: data.product_name
    };
}
