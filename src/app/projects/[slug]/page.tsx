import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import {
  getAllProjects,
  getProjectBySlug,
  getAdjacent,
  type Locale,
} from "@/lib/projects";
import ProjectMeta from "@/components/projects/ProjectMeta";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ProjectNav from "@/components/projects/ProjectNav";
import { Eyebrow } from "@/components/sections/SectionHeading";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const locale = (await getLocale()) as Locale;
  return {
    title: project.title[locale],
    description: project.description[locale],
    openGraph: {
      title: project.title[locale],
      description: project.description[locale],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("ProjectDetail");
  const { prev, next } = getAdjacent(slug);

  return (
    <main className="w-full border-b border-term-border bg-term-bg px-6 py-16 text-term-fg md:px-8 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <Link
          href="/projects"
          className="mb-10 inline-flex items-center gap-2 text-[13px] text-term-fg-muted no-underline transition-colors hover:text-term-fg motion-reduce:transition-none"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("backToProjects")}
        </Link>

        <Eyebrow className="mb-5">
          {project.n} · {project.year} · {project.kind[locale]}
        </Eyebrow>
        <h1 className="m-0 mb-8 max-w-[960px] font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-term-fg md:text-[52px]">
          {project.title[locale]}
        </h1>

        <ProjectMeta project={project} />
        <ProjectGallery images={project.images} title={project.title[locale]} />

        <h2 className="m-0 mb-4 text-[20px] font-semibold tracking-[-0.01em] text-term-fg">
          {t("about")}
        </h2>
        <p className="m-0 max-w-[720px] text-[16px] leading-[1.75] text-term-fg-muted">
          {project.description[locale]}
        </p>

        {project.technicalDetails && (
          <section className="mt-10 max-w-[720px]">
            <h2 className="m-0 mb-4 text-[20px] font-semibold tracking-[-0.01em] text-term-fg">
              {project.technicalDetails.title[locale]}
            </h2>
            <p className="m-0 text-[16px] leading-[1.75] text-term-fg-muted">
              {project.technicalDetails.description[locale]}
            </p>
          </section>
        )}

        <ProjectNav prev={prev} next={next} />
      </div>
    </main>
  );
}
