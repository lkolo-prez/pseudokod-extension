import * as vscode from 'vscode';
import { PseudocodeValidator } from './validator';

export function activate(context: vscode.ExtensionContext) {
    console.log('Pseudocode extension activated');

    const validator = new PseudocodeValidator();

    // Register validation command
    const validateCommand = vscode.commands.registerCommand(
        'pseudocode.validateSyntax',
        async () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                vscode.window.showErrorMessage('No active editor');
                return;
            }

            const document = editor.document;
            const text = document.getText();
            const errors = validator.validate(text);

            if (errors.length === 0) {
                vscode.window.showInformationMessage('✓ Syntax is correct!');
            } else {
                const errorMessages = errors.map(e => `Line ${e.line}: ${e.message}`).join('\\n');
                vscode.window.showErrorMessage(`Found ${errors.length} error(s):\\n${errorMessages}`);
            }
        }
    );

    // Register arrow insertion command
    const insertArrowCommand = vscode.commands.registerCommand(
        'pseudocode.insertArrow',
        () => {
            const editor = vscode.window.activeTextEditor;
            if (editor) {
                editor.edit(editBuilder => {
                    editor.selections.forEach(selection => {
                        editBuilder.replace(selection, '←');
                    });
                });
            }
        }
    );

    // Register new algorithm file command
    const newAlgorithmCommand = vscode.commands.registerCommand(
        'pseudocode.newAlgorithm',
        async () => {
            const algorithmName = await vscode.window.showInputBox({
                prompt: 'Enter algorithm name',
                placeHolder: 'AlgorithmName'
            });

            if (algorithmName) {
                const template = `# ${algorithmName}

\`\`\`pseudocode
algorithm ${algorithmName}(parameters) {
    // Your code here
    
}
\`\`\`

## Description

Describe your algorithm here.

## Complexity

- Time: O(?)
- Space: O(?)
`;
                const doc = await vscode.workspace.openTextDocument({
                    content: template,
                    language: 'markdown'
                });
                await vscode.window.showTextDocument(doc);
            }
        }
    );

    // Validate on save
    const saveListener = vscode.workspace.onDidSaveTextDocument(document => {
        const config = vscode.workspace.getConfiguration('pseudocode');
        const validateOnSave = config.get<boolean>('validateOnSave', true);

        if (validateOnSave && document.languageId === 'pseudocode') {
            const text = document.getText();
            const errors = validator.validate(text);
            
            if (errors.length > 0) {
                vscode.window.showWarningMessage(
                    `Pseudocode has ${errors.length} syntax error(s). Run "Validate Syntax" for details.`
                );
            }
        }
    });

    context.subscriptions.push(
        validateCommand,
        insertArrowCommand,
        newAlgorithmCommand,
        saveListener
    );
}

export function deactivate() {}
