import { supabase } from "@/lib/supabase";

const PAGE_SIZE = 20;

export async function getDashboardStats() {
    const { count, error } = await supabase
        .from("product_auth_codes")
        .select("*", { count: "exact", head: true });

    if (error) throw error;

    const { data: usedData } = await supabase
        .from("product_auth_codes")
        .select("id")
        .eq("is_used", true);

    const used = usedData?.length ?? 0;
    const total = count ?? 0;

    return {
        total,
        used,
        available: total - used,
        usagePercent: total ? Math.round((used / total) * 100) : 0
    };
}

export async function getCodesPaginated(page: number) {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    const { data, error, count } = await supabase
        .from("product_auth_codes")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false })
        .range(from, to);

    if (error) throw error;

    return {
        codes: data ?? [],
        total: count ?? 0,
        totalPages: Math.ceil((count ?? 0) / PAGE_SIZE)
    };
}
