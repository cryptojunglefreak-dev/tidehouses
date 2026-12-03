import { staticMeta } from "@/i18n/pages";
import { ContactView } from "@/views/ContactView";

export const metadata = staticMeta("he", "contact");

export default function Page() {
  return <ContactView lang="he" />;
}
