import type { StageDef } from './types.ts';
import { parseStageJson, upsertCustomStage } from './customStages.ts';
import {
  deleteStageFromGitHub,
  hasGitHubSyncConfigured,
  saveStageToGitHub,
} from './githubSync.ts';

export interface ProjectStagesResult {
  stages: StageDef[];
  diskAvailable: boolean;
}

export interface SaveProjectResult {
  ok: boolean;
  savedTo: 'disk' | 'github' | 'local';
  fileName?: string;
  commitUrl?: string;
  error?: string;
}

let cachedDiskAvailable: boolean | null = null;

function isHttpContext(): boolean {
  return typeof window !== 'undefined' && (window.location.protocol === 'http:' || window.location.protocol === 'https:');
}

export async function checkDiskSaveAvailable(): Promise<boolean> {
  if (!isHttpContext()) return false;
  if (cachedDiskAvailable !== null) return cachedDiskAvailable;
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    if (!res.ok) {
      cachedDiskAvailable = false;
      return false;
    }
    const data = await res.json();
    cachedDiskAvailable = Boolean(data && data.diskSave);
    return cachedDiskAvailable;
  } catch {
    cachedDiskAvailable = false;
    return false;
  }
}

export async function loadProjectStages(): Promise<ProjectStagesResult> {
  if (!isHttpContext()) return { stages: [], diskAvailable: false };

  // 1. Prefer live dev-server API (reads all assets/stages/*.json directly)
  try {
    const res = await fetch('/api/stages', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.stages)) {
        const stages = data.stages
          .map((item: unknown) => parseStageJson(JSON.stringify(item)).stage)
          .filter((s: StageDef | undefined): s is StageDef => Boolean(s));
        return { stages, diskAvailable: true };
      }
    }
  } catch {
    // fallback to static manifest below
  }

  // 2. Fallback for static servers (GitHub Pages, python http.server): read assets/stages/index.json
  try {
    const mRes = await fetch('./assets/stages/index.json', { cache: 'no-store' });
    if (!mRes.ok) return { stages: [], diskAvailable: false };
    const manifest = await mRes.json();
    const files: Array<{ fileName?: string }> = Array.isArray(manifest?.files) ? manifest.files : [];
    const stages: StageDef[] = [];
    for (const f of files) {
      if (!f.fileName || typeof f.fileName !== 'string') continue;
      if (f.fileName.includes('/') || f.fileName.includes('\\') || f.fileName.includes('..')) continue;
      try {
        const sRes = await fetch(`./assets/stages/${encodeURIComponent(f.fileName)}`, { cache: 'no-store' });
        if (!sRes.ok) continue;
        const parsed = parseStageJson(await sRes.text()).stage;
        if (parsed) stages.push(parsed);
      } catch {
        // skip unreadable stage
      }
    }
    return { stages, diskAvailable: false };
  } catch {
    return { stages: [], diskAvailable: false };
  }
}

export async function saveStageToProject(stage: StageDef): Promise<SaveProjectResult> {
  // Always try writing to disk first when running npm run dev
  if (isHttpContext()) {
    try {
      const res = await fetch('/api/stages/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.ok) {
          // Also keep browser mirror fresh without failing if Data URLs exceed 5 MB localStorage
          upsertCustomStage(stage);
          return { ok: true, savedTo: 'disk', fileName: data.fileName };
        }
      }
    } catch {
      // fall through to localStorage
    }
  }

  // 2. If running on static host (GitHub Pages) with GitHub token configured, commit straight to repo
  if (hasGitHubSyncConfigured()) {
    const ghRes = await saveStageToGitHub(stage);
    // Keep browser mirror fresh if possible
    upsertCustomStage(stage);
    if (ghRes.ok) {
      return {
        ok: true,
        savedTo: 'github',
        fileName: ghRes.fileName,
        commitUrl: ghRes.commitUrl,
        error: ghRes.error,
      };
    }
    return {
      ok: false,
      savedTo: 'github',
      error: ghRes.error ?? 'Falha ao salvar no GitHub.',
    };
  }

  const localRes = upsertCustomStage(stage);
  if (localRes.ok) {
    return { ok: true, savedTo: 'local' };
  }
  return { ok: false, savedTo: 'local', error: localRes.error };
}

export async function deleteStageFromProject(
  id: string
): Promise<{ ok: boolean; deletedFrom: 'disk' | 'github' | 'local'; error?: string }> {
  if (isHttpContext()) {
    try {
      const res = await fetch(`/api/stages/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        return { ok: true, deletedFrom: 'disk' };
      }
    } catch {
      // fallback
    }
  }
  if (hasGitHubSyncConfigured()) {
    const ghRes = await deleteStageFromGitHub(id);
    return {
      ok: ghRes.ok,
      deletedFrom: 'github',
      error: ghRes.error,
    };
  }
  return { ok: true, deletedFrom: 'local' };
}
