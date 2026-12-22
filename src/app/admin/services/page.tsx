import { tryCreateClient } from "@/src/lib/supabase/server";
import ServicesClient from "./ServicesClient";

export default async function ServicesPage() {
  const supabase = await tryCreateClient();
  if (!supabase) {
    return <ServicesClient services={[]} />;
  }

  const { data: services, error } = await supabase
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Error loading services:", error.message);
  }

  return <ServicesClient services={services ?? []} />;
}
