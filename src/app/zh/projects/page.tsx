import { staticMeta } from "@/i18n/pages";
import { ProjectsView } from "@/views/ProjectsView";

export const metadata = staticMeta("zh", "projects");

export default function Page() {
  return <ProjectsView lang="zh" />;
}
