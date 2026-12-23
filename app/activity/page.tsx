import { redirect } from "next/navigation";

// The site is a single page now; old links land on the matching section.
export default function Page() {
  redirect("/#activity");
}
