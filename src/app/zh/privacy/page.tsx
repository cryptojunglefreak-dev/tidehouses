import { staticMeta } from "@/i18n/pages";
import { PrivacyView } from "@/views/PrivacyView";

export const metadata = staticMeta("zh", "privacy");

export default function Page() {
  return <PrivacyView lang="zh" />;
}
