import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readToken } from "../../lib/token";
import Buddy from "./Buddy";

export default async function Page() {
  if (!readToken((await cookies()).get("access")?.value)) redirect("/");
  return <Buddy />;
}
