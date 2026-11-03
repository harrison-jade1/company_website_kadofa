import { redirect } from "next/navigation";

/** Team photos live on /about — keep old /founders links working. */
export default function FoundersRedirect() {
  redirect("/about");
}
