import { homeMeta } from "@/i18n/pages";
import { HomeView } from "@/views/HomeView";

export const metadata = homeMeta("he");

export default function Page() {
  return <HomeView lang="he" />;
}
