"use client";

import { ArrowUpRight, Code2 } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Project } from "@/lib/projects";
import { btnPrimary, btnSecondary, chip } from "@/lib/styles";

interface ProjectMetaProps {
  project: Project;
}

export default function ProjectMeta({ project }: ProjectMetaProps) {
  const t = useTranslations("ProjectDetail");

  return (
    <div className="mb-12 flex flex-col gap-6">
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span key={s} className={chip}>
            {s}
          </span>
        ))}
      </div>

      {(project.githubUrl || project.liveUrl) && (
        <div className="flex flex-wrap items-center gap-3">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
              <Code2 className="size-4" aria-hidden="true" />
              {t("viewSource")}
            </a>
          )}
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
              {t("liveDemo")}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-[13px] text-term-fg-faint">{t("noLive")}</span>
          )}
        </div>
      )}
    </div>
  );
}
