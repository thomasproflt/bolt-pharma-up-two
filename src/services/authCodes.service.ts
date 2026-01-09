import { supabase } from "../lib/supabase";

/* =========================
   CREATE (GERAÇÃO)
========================= */
export async function saveGeneratedCodes(
  codes: string[],
  productName: string,
  category: string
) {
  const payload = codes.map(code => ({
    code,
    product_name: productName,
    category,
    verify_count: 0
  }));

  const { error } = await supabase
    .from("product_auth_codes")
    .insert(payload);

  if (error) {
    console.error("Error saving codes:", error);
    throw error;
  }
}

/* =========================
   DELETE (ADMIN)
========================= */
export async function deleteAuthCode(id: string) {
  const { error } = await supabase
    .from("product_auth_codes")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function deleteManyAuthCodes(ids: string[]) {
  const { error } = await supabase
    .from("product_auth_codes")
    .delete()
    .in("id", ids);

  if (error) throw error;
}

export async function deleteAllAuthCodes() {
    const { error } = await supabase
        .from("product_auth_codes")
        .delete()
        .not("id", "is", null);

    if (error) throw error;
}
