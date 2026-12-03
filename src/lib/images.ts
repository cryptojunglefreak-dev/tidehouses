import { imageManifest, type ImageKey } from "@/content/images.generated";
import type { Project, ProjectImage } from "@/types/project";

export type ImageData = {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
};

export function getImage(key: ImageKey): ImageData {
  return imageManifest[key];
}

export interface GalleryItem extends ImageData {
  key: ImageKey;
  alt: string;
  caption: string;
  projectName: string;
  projectSlug: string;
  location: string;
}

const renderingWord = { pl: "wizualizacja", en: "rendering", de: "Visualisierung", ru: "визуализация", he: "הדמיה", th: "ภาพจำลอง", zh: "效果图" } as const;

export function toGalleryItems(project: Project, images: ProjectImage[] = project.images, lang: keyof typeof renderingWord = "pl"): GalleryItem[] {
  return images.map((img) => ({
    ...getImage(img.key),
    key: img.key,
    alt: `${img.alt} — ${renderingWord[lang]}, ${project.name}, ${project.location.area}`,
    caption: img.caption,
    projectName: project.name,
    projectSlug: project.slug,
    location: project.location.area,
  }));
}

export function findProjectImage(project: Project, key: ImageKey) {
  return project.images.find((i) => i.key === key);
}
