import * as vscode from 'vscode';
import { PromptTreeProvider } from './sidebar';
import { Prompt } from './api';

export function activate(context: vscode.ExtensionContext) {
    console.log('Congratulations, your extension "prompt-copilot" is now active!');

    const promptTreeProvider = new PromptTreeProvider();
    vscode.window.registerTreeDataProvider('prompt-copilot-list', promptTreeProvider);

    // Command: Refresh
    let refreshCommand = vscode.commands.registerCommand('prompt-copilot.refresh', () => {
        promptTreeProvider.refresh();
    });

    // Command: Insert Prompt
    let insertCommand = vscode.commands.registerCommand('prompt-copilot.insert', async (prompt: Prompt) => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('Open a text file to insert the prompt.');
            return;
        }

        let content = prompt.content;

        // Detect variables: {{variable_name}}
        const variableRegex = /{{(.*?)}}/g;
        const matches = content.match(variableRegex);

        if (matches) {
            // Get unique variables without the curly braces
            const uniqueVars = [...new Set(matches.map(m => m.slice(2, -2).trim()))];
            const varValues: Record<string, string> = {};

            for (const varName of uniqueVars) {
                const value = await vscode.window.showInputBox({
                    prompt: `Enter value for: ${varName}`,
                    placeHolder: varName,
                    ignoreFocusOut: true
                });

                // If user cancels (Esc), abort the operation
                if (value === undefined) {
                    return;
                }

                varValues[varName] = value;
            }

            // Replace variables in content
            content = content.replace(variableRegex, (match, varName) => {
                return varValues[varName.trim()] || match;
            });
        }

        // Insert into editor
        editor.edit(editBuilder => {
            editBuilder.insert(editor.selection.active, content);
        });
        
        vscode.window.showInformationMessage(`Inserted: ${prompt.title}`);
    });

    // Command: Configure
    let configureCommand = vscode.commands.registerCommand('prompt-copilot.configure', () => {
        vscode.commands.executeCommand('workbench.action.openSettings', 'promptCopilot.apiUrl');
    });

    context.subscriptions.push(refreshCommand, insertCommand, configureCommand);
}

export function deactivate() {}
