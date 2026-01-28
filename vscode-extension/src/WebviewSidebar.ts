import * as vscode from 'vscode';
import { fetchPrompts, Prompt } from './api';

export class SidebarProvider implements vscode.WebviewViewProvider {
  _view?: vscode.WebviewView;

  constructor(private readonly _extensionUri: vscode.Uri) {}

  public resolveWebviewView(
    webviewView: vscode.WebviewView,
    context: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken,
  ) {
    this._view = webviewView;

    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [this._extensionUri],
    };

    webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

    // Listen for messages from the UI
    webviewView.webview.onDidReceiveMessage(async (data) => {
      switch (data.type) {
        case 'onInfo': {
          if (!data.value) { return; }
          vscode.window.showInformationMessage(data.value);
          break;
        }
        case 'onError': {
          if (!data.value) { return; }
          vscode.window.showErrorMessage(data.value);
          break;
        }
        case 'insertPrompt': {
            const editor = vscode.window.activeTextEditor;
            if (editor) {
                editor.edit(editBuilder => {
                    editBuilder.insert(editor.selection.active, data.value);
                });
            }
            break;
        }
        case 'copyPrompt': {
            vscode.env.clipboard.writeText(data.value);
            break;
        }
      }
    });

    this.refresh();
  }

  async refresh() {
      if (!this._view) { return; }
      const prompts = await fetchPrompts();
      this._view.webview.postMessage({ type: 'update-prompts', value: prompts });
  }

  private _getHtmlForWebview(webview: vscode.Webview) {
    const styleResetUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, 'resources', 'reset.css'));
    const styleVSCodeUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, 'resources', 'vscode.css'));
    const styleMainUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, 'resources', 'main.css'));

    return `<!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            :root {
                --background: var(--vscode-sideBar-background);
                --foreground: var(--vscode-sideBar-foreground);
                --card-bg: var(--vscode-list-hoverBackground); 
                --primary: 199 89% 48%;
                --radius: 6px;
                --border: var(--vscode-widget-border);
            }

            body {
                background-color: var(--background);
                color: var(--foreground);
                font-family: var(--vscode-font-family);
                padding: 10px;
                margin: 0;
                height: 100vh;
                overflow-x: hidden;
                overflow-y: auto;
            }

            /* CustomScrollbar */
            ::-webkit-scrollbar { width: 8px; }
            ::-webkit-scrollbar-thumb { background: var(--vscode-scrollbarSlider-background); border-radius: 4px; }
            ::-webkit-scrollbar-thumb:hover { background: var(--vscode-scrollbarSlider-hoverBackground); }

            .search-box {
                width: 100%;
                padding: 8px 12px;
                background: var(--vscode-input-background);
                color: var(--vscode-input-foreground);
                border: 1px solid var(--vscode-input-border);
                border-radius: 4px;
                margin-bottom: 16px;
                font-family: inherit;
                box-sizing: border-box;
            }
            
            .search-box:focus {
                outline: 1px solid var(--vscode-focusBorder);
                border-color: var(--vscode-focusBorder);
            }

            .prompt-card {
                padding: 12px;
                margin-bottom: 8px;
                border: 1px solid var(--vscode-widget-border);
                border-radius: var(--radius);
                cursor: pointer;
                transition: all 0.2s ease;
                background: var(--vscode-editor-background); 
                /* Force "card" look distinct from sidebar background */
                box-shadow: 0 2px 4px rgba(0,0,0,0.05);
            }
            
            .prompt-card:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                border-color: var(--vscode-focusBorder);
                background: var(--vscode-list-hoverBackground);
            }

            .prompt-title {
                font-weight: 600;
                font-size: 13px;
                margin-bottom: 6px;
                display: flex;
                align-items: center;
                gap: 8px;
                color: var(--vscode-sideBarTitle-foreground);
            }

            .prompt-desc {
                font-size: 12px;
                color: var(--vscode-descriptionForeground);
                display: -webkit-box;
                -webkit-line-clamp: 3;
                -webkit-box-orient: vertical;
                overflow: hidden;
                line-height: 1.4;
                opacity: 0.9;
            }
            
            .icon {
                font-size: 16px;
                line-height: 1;
            }

            /* Loading State */
            .loading {
                text-align: center;
                color: var(--vscode-descriptionForeground);
                padding: 20px;
                font-size: 12px;
            }

            /* Animations */
            @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
            .animate-in { animation: fadeIn 0.3s ease-out forwards; }
        </style>
      </head>
      <body>
        <input type="text" class="search-box" placeholder="Search prompts..." id="search" />
        <div id="prompt-list">
            <div class="loading">Loading prompts...</div>
        </div>

        <script>
            const vscode = acquireVsCodeApi();
            const list = document.getElementById('prompt-list');
            const searchInput = document.getElementById('search');
            let prompts = [];

            // Escape HTML helper
            function escapeHtml(unsafe) {
                return unsafe
                    .replace(/&/g, "&amp;")
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;")
                    .replace(/"/g, "&quot;")
                    .replace(/'/g, "&#039;");
            }

            // Escape for JS string
            function escapeJs(str) {
                return str
                    .replace(/\\\\/g, '\\\\\\\\')
                    .replace(/'/g, "\\\\'")
                    .replace(/"/g, '\\\\"')
                    .replace(/\\n/g, '\\\\n')
                    .replace(/\\r/g, '');
            }

            window.addEventListener('message', event => {
                const message = event.data;
                switch (message.type) {
                    case 'update-prompts':
                        prompts = message.value;
                        renderPrompts(prompts);
                        break;
                }
            });

            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const filtered = prompts.filter(p => 
                    p.title.toLowerCase().includes(term) || 
                    p.content.toLowerCase().includes(term)
                );
                renderPrompts(filtered);
            });

            function renderPrompts(items) {
                if (items.length === 0) {
                    list.innerHTML = '<div class="loading">No prompts found</div>';
                    return;
                }
                
                list.innerHTML = items.map((p, index) => {
                    const safeContent = escapeJs(p.content);
                    return \`
                    <div class="prompt-card animate-in" 
                         style="animation-delay: \${index * 0.05}s" 
                         data-content="\${escapeHtml(p.content)}"
                         onclick="handleClick(this)">
                        <div class="prompt-title">
                            <span class="icon">\${p.category?.icon || '📝'}</span>
                            \${escapeHtml(p.title)}
                        </div>
                        <div class="prompt-desc">\${escapeHtml(p.content).substring(0, 120)}...</div>
                    </div>
                \`}).join('');
            }
            
            function handleClick(el) {
                const text = el.getAttribute('data-content');
                // De-escape HTML entities for insertion
                const textArea = document.createElement('textarea');
                textArea.innerHTML = text;
                const value = textArea.value;
                vscode.postMessage({ type: 'insertPrompt', value: value });
            }
        </script>
      </body>
      </html>`;
  }
}
