import { staticMeta } from "@/i18n/pages";
import { PrivacyView } from "@/views/PrivacyView";

export const metadata = staticMeta("th", "privacy");

export default function Page() {
  return <PrivacyView lang="th" />;
}
