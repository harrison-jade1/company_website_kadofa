import { redirect } from "next/navigation";

/** Keep old /founders links working. */
export default function FoundersRedirect() {
  redirect("/about");
}
