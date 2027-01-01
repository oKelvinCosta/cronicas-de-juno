import {
  clearGitHubSyncConfig,
  getGitHubSyncConfig,
  hasGitHubSyncConfigured,
  saveGitHubSyncConfig,
  testGitHubConnection,
} from '../core/githubSync.ts';

let activeModalEl: HTMLElement | null = null;

export function openGitHubSyncModal(
  onChange: () => void,
  onToast: (msg: string, isErr?: boolean) => void
): void {
  if (activeModalEl) {
    activeModalEl.remove();
    activeModalEl = null;
  }

  const cfg = getGitHubSyncConfig();
  const connected = hasGitHubSyncConfigured();

  const backdrop = document.createElement('div');
  backdrop.className = 'jse-gh-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-labelledby', 'jseGhTitle');

  backdrop.innerHTML = `
    <div class="jse-gh-card">
      <div class="jse-gh-head">
        <div>
          <h3 id="jseGhTitle">☁ Salvar direto no GitHub</h3>
          <p class="jse-gh-sub">
            Status: <strong class="${connected ? 'ok' : 'off'}">${connected ? 'Conectado' : 'Desconectado'}</strong>
          </p>
        </div>
        <button type="button" class="jse-gh-close" data-close aria-label="Fechar">✕</button>
      </div>

      <div class="jse-gh-hint">
        <strong>Como gerar o token (1 vez):</strong>
        <ol>
          <li>No GitHub, vá em <b>Settings → Developer settings → Personal access tokens → Fine-grained tokens</b>.</li>
          <li>Em <b>Repository access</b>, selecione apenas <code>${escapeHtml(cfg.repo)}</code>.</li>
          <li>Em <b>Repository permissions → Contents</b>, marque <b>Read and write</b> e gere o token.</li>
        </ol>
        <p class="jse-gh-note">🔒 O token fica salvo <b>somente</b> no <code>localStorage</code> deste navegador — nunca vai para o repositório.</p>
      </div>

      <form class="jse-gh-form" autocomplete="off">
        <div class="jse-gh-row">
          <label>
            <span>Usuário (owner)</span>
            <input type="text" name="owner" value="${escapeAttr(cfg.owner)}" required />
          </label>
          <label>
            <span>Repositório (repo)</span>
            <input type="text" name="repo" value="${escapeAttr(cfg.repo)}" required />
          </label>
        </div>
        <div class="jse-gh-row">
          <label>
            <span>Branch</span>
            <input type="text" name="branch" value="${escapeAttr(cfg.branch)}" required />
          </label>
          <label class="jse-gh-token-label">
            <span>Token (Fine-Grained PAT)</span>
            <input
              type="password"
              name="token"
              placeholder="github_pat_..."
              value="${escapeAttr(cfg.token)}"
              autocomplete="off"
              spellcheck="false"
            />
          </label>
        </div>

        <div class="jse-gh-status" data-status aria-live="polite"></div>

        <div class="jse-gh-actions">
          <button type="button" class="btn btn-danger" data-disconnect ${connected ? '' : 'disabled'}>
            Desconectar
          </button>
          <div class="jse-gh-actions-right">
            <button type="button" class="btn" data-close>Fechar</button>
            <button type="submit" class="btn btn-primary" data-submit>Testar e Salvar</button>
          </div>
        </div>
      </form>
    </div>
  `;

  const close = () => {
    window.removeEventListener('keydown', onKeyDown);
    backdrop.remove();
    if (activeModalEl === backdrop) activeModalEl = null;
  };

  const onKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape') {
      ev.preventDefault();
      close();
    }
  };

  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) close();
  });
  backdrop.querySelectorAll<HTMLButtonElement>('[data-close]').forEach((btn) => {
    btn.addEventListener('click', close);
  });

  const statusEl = backdrop.querySelector<HTMLElement>('[data-status]')!;
  const submitBtn = backdrop.querySelector<HTMLButtonElement>('[data-submit]')!;
  const disconnectBtn = backdrop.querySelector<HTMLButtonElement>('[data-disconnect]')!;
  const form = backdrop.querySelector<HTMLFormElement>('form')!;

  const setStatus = (msg: string, kind: 'idle' | 'ok' | 'err' = 'idle') => {
    statusEl.textContent = msg;
    statusEl.className = `jse-gh-status ${kind}`;
  };

  disconnectBtn.addEventListener('click', () => {
    clearGitHubSyncConfig();
    onChange();
    onToast('GitHub desconectado deste navegador.');
    close();
  });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const data = new FormData(form);
    const nextCfg = {
      owner: String(data.get('owner') ?? '').trim(),
      repo: String(data.get('repo') ?? '').trim(),
      branch: String(data.get('branch') ?? '').trim(),
      token: String(data.get('token') ?? '').trim(),
    };

    submitBtn.disabled = true;
    setStatus('Testando conexão com o GitHub...', 'idle');
    const result = await testGitHubConnection(nextCfg);
    submitBtn.disabled = false;

    if (!result.ok) {
      setStatus(result.error ?? 'Falha ao conectar ao GitHub.', 'err');
      return;
    }

    saveGitHubSyncConfig(nextCfg);
    onChange();
    onToast('☁ GitHub conectado! "Salvar" agora faz commit direto em assets/stages/*.json.');
    close();
  });

  window.addEventListener('keydown', onKeyDown);
  document.body.appendChild(backdrop);
  activeModalEl = backdrop;

  const tokenInput = form.querySelector<HTMLInputElement>('input[name="token"]');
  tokenInput?.focus();
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(s: string): string {
  return escapeHtml(s).replace(/"/g, '&quot;');
}
