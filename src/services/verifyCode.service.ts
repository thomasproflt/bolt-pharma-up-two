import { supabase } from "../lib/supabase";

export async function verifyAndConsumeCode(code: string) {
    const { data, error } = await supabase
        .from("product_auth_codes")
        .select("*")
        .eq("code", code)
        .single();

    if (error || !data) {
        return { status: "invalid" };
    }

    // Já atingiu o limite
    if (data.verify_count >= data.max_verifications) {
        return {
            status: "alreadyVerified",
            product: data.product_name,
            category: data.category,
            verifyCount: data.verify_count,
            maxVerifications: data.max_verifications,
            usedAt: data.used_at
        };
    }

    // Incrementa contador
    const newCount = data.verify_count + 1;
    const isNowUsed = newCount >= data.max_verifications;

    await supabase
        .from("product_auth_codes")
        .update({
            verify_count: newCount,
            is_used: isNowUsed,
            used_at: isNowUsed ? new Date().toISOString() : null
        })
        .eq("id", data.id);

    return {
        status: "success",
        product: data.product_name,
        category: data.category,
        verifyCount: newCount,
        maxVerifications: data.max_verifications,
        remaining: data.max_verifications - newCount
    };
}