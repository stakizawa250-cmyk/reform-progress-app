"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { initialProjects, initialTargets } from "@/lib/seed";
import { MonthlySalesTarget, Project, ProjectNote } from "@/lib/types";

type Store = {
  projects: Project[];
  targets: MonthlySalesTarget[];
  addProject: (project: Omit<Project, "id" | "createdAt" | "updatedAt" | "notes">) => string;
  updateProject: (id: string, patch: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addNote: (id: string, text: string) => void;
  setTargets: (targets: MonthlySalesTarget[]) => void;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [targets, setTargetsState] = useState<MonthlySalesTarget[]>([]);

  useEffect(() => {
    const pRaw = localStorage.getItem(STORAGE_KEYS.projects);
    const tRaw = localStorage.getItem(STORAGE_KEYS.targets);
    setProjects(pRaw ? JSON.parse(pRaw) : initialProjects);
    setTargetsState(tRaw ? JSON.parse(tRaw) : initialTargets);
  }, []);

  useEffect(() => {
    if (projects.length > 0) localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
  }, [projects]);
  useEffect(() => {
    if (targets.length > 0) localStorage.setItem(STORAGE_KEYS.targets, JSON.stringify(targets));
  }, [targets]);

  const value = useMemo<Store>(
    () => ({
      projects,
      targets,
      addProject: (project) => {
        const now = new Date().toISOString();
        const id = crypto.randomUUID();
        setProjects((prev) => [...prev, { ...project, id, createdAt: now, updatedAt: now, notes: [] }]);
        return id;
      },
      updateProject: (id, patch) => setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p))),
      deleteProject: (id) => setProjects((prev) => prev.filter((p) => p.id !== id)),
      addNote: (id, text) =>
        setProjects((prev) =>
          prev.map((p) => {
            if (p.id !== id) return p;
            const note: ProjectNote = { id: crypto.randomUUID(), date: new Date().toISOString(), text };
            return { ...p, notes: [note, ...p.notes], updatedAt: new Date().toISOString() };
          })
        ),
      setTargets: setTargetsState
    }),
    [projects, targets]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const v = useContext(StoreContext);
  if (!v) throw new Error("Store not initialized");
  return v;
};
