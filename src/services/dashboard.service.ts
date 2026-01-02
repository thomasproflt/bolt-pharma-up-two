import { supabase } from "@/lib/supabase";

export async function getDashboardStats() {
    const { data, error } = await supabase
        .from("product_auth_codes")
        .select("*");

    if (error) throw error;

    const total = data.length;
    const used = data.filter((c) => c.is_used).length;
    const available = total - used;

    return {
        total,
        used,
        available,
        usagePercent: total ? Math.round((used / total) * 100) : 0,
        codes: data
    };
}
