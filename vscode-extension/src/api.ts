import * as vscode from 'vscode';

export interface Prompt {
    id: string;
    title: string;
    content: string;
    usageCount: number;
    category?: {
        name: string;
        icon?: string;
    };
}

export async function fetchPrompts(): Promise<Prompt[]> {
    const config = vscode.workspace.getConfiguration('promptCopilot');
    const apiUrl = config.get<string>('apiUrl') || 'http://localhost:3000';
    const apiKey = config.get<string>('apiKey')?.trim();
    
    if (!apiKey) {
        vscode.window.showWarningMessage('Prompt Copilot: Please set your API Key in settings.');
        return [];
    }

    try {
        const response = await fetch(`${apiUrl}/api/prompts`, {
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            }
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Invalid API Key. Please check your settings.');
            }
            throw new Error(`Server returned ${response.status}`);
        }

        const data = await response.json() as any;
        return data.prompts || [];
    } catch (error: any) {
        vscode.window.showErrorMessage(`Prompt Copilot: ${error.message}`);
        return [];
    }
}
