"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { emptyProjectForm, ProjectForm } from "@/components/project-form";
import { useStore } from "@/components/store";

export default function NewProjectPage() {
  const { addProject } = useStore();
  const [value, setValue] = useState(emptyProjectForm());
  const router = useRouter();

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">案件追加</h2>
      <section className="card">
        <ProjectForm value={value} onChange={setValue} />
      </section>
      <button
        className="w-full rounded-lg bg-slate-900 px-4 py-3 text-white md:w-auto"
        onClick={() => {
          const id = addProject(value);
          router.push(`/projects/${id}`);
        }}
      >
        保存して詳細へ
      </button>
    </div>
  );
}
