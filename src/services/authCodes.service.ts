import { supabase } from "../lib/supabase";

export async function deleteAuthCode(id: string) {
    const { error } = await supabase
        .from("product_auth_codes")
        .delete()
        .eq("id", id);

    if (error) throw error;
}

export async function saveGeneratedCodes(
    codes: string[],
    productName: string,
    category: string
) {
    const payload = codes.map(code => ({
        code,
        product_name: productName,
        category
    }));

    const { error } = await supabase
        .from("product_auth_codes")
        .insert(payload);

    if (error) {
        console.error("Error saving codes:", error);
        throw error;
    }
}
