import * as vscode from 'vscode';
import { fetchPrompts, Prompt } from './api';

export class PromptTreeProvider implements vscode.TreeDataProvider<PromptItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<PromptItem | undefined | null | void> = new vscode.EventEmitter<PromptItem | undefined | null | void>();
    readonly onDidChangeTreeData: vscode.Event<PromptItem | undefined | null | void> = this._onDidChangeTreeData.event;

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: PromptItem): vscode.TreeItem {
        return element;
    }

    async getChildren(element?: PromptItem): Promise<PromptItem[]> {
        if (element) {
            return [];
        } else {
            const prompts = await fetchPrompts();
            return prompts.map(p => new PromptItem(p));
        }
    }
}

class PromptItem extends vscode.TreeItem {
    constructor(public readonly prompt: Prompt) {
        super(prompt.title, vscode.TreeItemCollapsibleState.None);
        
        this.tooltip = `${prompt.category?.icon || ''} ${prompt.title}\n\n${prompt.content}`;
        this.description = prompt.category?.name || '';
        
        this.command = {
            command: 'prompt-copilot.insert',
            title: 'Insert Prompt',
            arguments: [prompt]
        };

        this.iconPath = new vscode.ThemeIcon('symbol-text');
    }

    contextValue = 'prompt';
}
