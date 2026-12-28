import type { CampaignGraph, StageDef } from './types.ts';
import {
  createDefaultCampaignGraph,
  normalizeCampaignGraph,
} from './campaignGraph.ts';

const CAMPAIGN_STORAGE_KEY = 'cronicas_juno_campaign_graph_v1';

export interface CampaignLoadResult {
  graph: CampaignGraph;
  source: 'disk' | 'local' | 'default';
  diskWritable: boolean;
}

export interface CampaignSaveResult {
  ok: boolean;
  savedToDisk: boolean;
  savedToLocal: boolean;
  path?: string;
  error?: string;
}

function readLocalCampaignGraph(): CampaignGraph | null {
  try {
    const raw = window.localStorage.getItem(CAMPAIGN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.nodes)) return null;
    return parsed as CampaignGraph;
  } catch {
    return null;
  }
}

function writeLocalCampaignGraph(graph: CampaignGraph): boolean {
  try {
    window.localStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(graph));
    return true;
  } catch {
    return false;
  }
}

export function resetCampaignGraphStorage(): void {
  try {
    window.localStorage.removeItem(CAMPAIGN_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function loadCampaignGraph(
  availableStages: StageDef[]
): Promise<CampaignLoadResult> {
  const isHttp =
    typeof window !== 'undefined' &&
    (window.location.protocol === 'http:' || window.location.protocol === 'https:');
  // 1. Live dev-server API (authoritative when running `npm run dev`)
  if (isHttp) try {
    const healthRes = await fetch('/api/health', { cache: 'no-store' });
    if (healthRes.ok) {
      const res = await fetch('/api/campaign', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { ok?: boolean; graph?: unknown };
        if (data.ok && data.graph) {
          const normalized = normalizeCampaignGraph(data.graph, availableStages);
          writeLocalCampaignGraph(normalized);
          return { graph: normalized, source: 'disk', diskWritable: true };
        }
      }
      // Dev server reachable, no campaign.json written yet -> check localStorage or defaults
      const local = readLocalCampaignGraph();
      if (local) {
        return {
          graph: normalizeCampaignGraph(local, availableStages),
          source: 'local',
          diskWritable: true,
        };
      }
      return {
        graph: createDefaultCampaignGraph(availableStages),
        source: 'default',
        diskWritable: true,
      };
    }
  } catch {
    // Not on dev-server (static / file://) -> fall through cleanly
  }

  // 2. Static deployed assets/stages/campaign.json (avoid file:// fetch errors)
  if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
    try {
      const res = await fetch('./assets/stages/campaign.json', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray((data as { nodes?: unknown }).nodes)) {
          return {
            graph: normalizeCampaignGraph(data, availableStages),
            source: 'disk',
            diskWritable: false,
          };
        }
      }
    } catch {
      // fallback below
    }
  }

  // 3. Browser localStorage fallback
  const local = readLocalCampaignGraph();
  if (local) {
    return {
      graph: normalizeCampaignGraph(local, availableStages),
      source: 'local',
      diskWritable: false,
    };
  }

  // 4. Built-in default linear campaign graph
  return {
    graph: createDefaultCampaignGraph(availableStages),
    source: 'default',
    diskWritable: false,
  };
}

export async function saveCampaignGraph(
  graph: CampaignGraph
): Promise<CampaignSaveResult> {
  const savedToLocal = writeLocalCampaignGraph(graph);
  try {
    const res = await fetch('/api/campaign/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ graph }),
    });
    const data = (await res.json()) as { ok?: boolean; path?: string; error?: string };
    if (res.ok && data.ok) {
      return {
        ok: true,
        savedToDisk: true,
        savedToLocal,
        path: data.path ?? 'assets/stages/campaign.json',
      };
    }
    return {
      ok: savedToLocal,
      savedToDisk: false,
      savedToLocal,
      error: data.error ?? `HTTP ${res.status}`,
    };
  } catch (err) {
    return {
      ok: savedToLocal,
      savedToDisk: false,
      savedToLocal,
      error:
        'Servidor local não ativo (npm run dev). Fluxo salvo no navegador.',
    };
  }
}
