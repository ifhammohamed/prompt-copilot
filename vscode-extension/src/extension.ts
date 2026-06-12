import * as vscode from 'vscode';
import { SidebarProvider } from './WebviewSidebar';
import { Prompt } from './api';

export function activate(context: vscode.ExtensionContext) {
    console.log('Congratulations, your extension "prompt-copilot" is now active!');

    const sidebarProvider = new SidebarProvider(context.extensionUri);

	context.subscriptions.push(
		vscode.window.registerWebviewViewProvider(
			"prompt-copilot-list",
			sidebarProvider
		)
	);

    // Register refresh command
    context.subscriptions.push(
        vscode.commands.registerCommand('prompt-copilot.refresh', () => {
            sidebarProvider.refresh();
        })
    );

    // Command: Insert Prompt
    let insertCommand = vscode.commands.registerCommand('prompt-copilot.insert', async (prompt: Prompt) => {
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

        const editor = vscode.window.activeTextEditor;
        
        if (editor) {
            // Insert into active editor
            editor.edit(editBuilder => {
                editBuilder.insert(editor.selection.active, content);
            });
            vscode.window.showInformationMessage(`Inserted: ${prompt.title}`);
        } else {
            // Fallback: Copy to clipboard if no active editor (e.g. Chat window)
            await vscode.env.clipboard.writeText(content);
            
            // Attempt to trigger paste action (works in some contexts like search/chat if focused)
            try {
                await vscode.commands.executeCommand('editor.action.clipboardPasteAction');
                vscode.window.showInformationMessage(`Prompt pasted: ${prompt.title}`);
            } catch (error) {
                vscode.window.showInformationMessage(`Prompt copied to clipboard: ${prompt.title}`);
            }
        }
    });

    // Command: Configure
    let configureCommand = vscode.commands.registerCommand('prompt-copilot.configure', () => {
        vscode.commands.executeCommand('workbench.action.openSettings', 'promptCopilot.apiUrl');
    });

    context.subscriptions.push(insertCommand, configureCommand);
}

export function deactivate() {}
