export interface ValidationError {
    line: number;
    column: number;
    message: string;
    severity: 'error' | 'warning';
}

export class PseudocodeValidator {
    validate(text: string): ValidationError[] {
        const errors: ValidationError[] = [];
        const lines = text.split('\\n');

        lines.forEach((line, index) => {
            const lineNum = index + 1;
            const trimmed = line.trim();

            // Skip empty lines and comments
            if (!trimmed || trimmed.startsWith('//')) {
                return;
            }

            // Check for = instead of ←
            if (/\\w+\\s*=\\s*[^=]/.test(line) && !/[=<>!]=/.test(line)) {
                errors.push({
                    line: lineNum,
                    column: line.indexOf('='),
                    message: 'Use arrow operator ← for assignment, not =',
                    severity: 'error'
                });
            }

            // Check for end keyword (should use braces)
            if (/\\bend\\s+(if|for|while|algorithm)\\b/.test(line)) {
                errors.push({
                    line: lineNum,
                    column: 0,
                    message: 'Use braces { } instead of "end" keyword',
                    severity: 'error'
                });
            }

            // Check if-then structure
            if (/\\bif\\b/.test(line) && !/\\bthen\\b/.test(line) && !/{/.test(line)) {
                errors.push({
                    line: lineNum,
                    column: 0,
                    message: 'Missing "then" keyword after if condition',
                    severity: 'error'
                });
            }

            // Check for-do structure
            if (/\\bfor\\b/.test(line) && !/\\bdo\\b/.test(line) && !/{/.test(line)) {
                errors.push({
                    line: lineNum,
                    column: 0,
                    message: 'Missing "do" keyword in for loop',
                    severity: 'error'
                });
            }

            // Check while-do structure
            if (/\\bwhile\\b/.test(line) && !/\\bdo\\b/.test(line) && !/{/.test(line)) {
                errors.push({
                    line: lineNum,
                    column: 0,
                    message: 'Missing "do" keyword in while loop',
                    severity: 'error'
                });
            }

            // Check for algorithm keyword
            if (/\\balgorithm\\b/.test(line) && !/{/.test(line)) {
                errors.push({
                    line: lineNum,
                    column: 0,
                    message: 'Algorithm declaration should be followed by opening brace {',
                    severity: 'warning'
                });
            }
        });

        // Check brace matching
        const braceErrors = this.checkBraceMatching(text);
        errors.push(...braceErrors);

        return errors;
    }

    private checkBraceMatching(text: string): ValidationError[] {
        const errors: ValidationError[] = [];
        const stack: number[] = [];
        const lines = text.split('\\n');

        lines.forEach((line, index) => {
            const lineNum = index + 1;
            for (let i = 0; i < line.length; i++) {
                if (line[i] === '{') {
                    stack.push(lineNum);
                } else if (line[i] === '}') {
                    if (stack.length === 0) {
                        errors.push({
                            line: lineNum,
                            column: i,
                            message: 'Unmatched closing brace }',
                            severity: 'error'
                        });
                    } else {
                        stack.pop();
                    }
                }
            }
        });

        if (stack.length > 0) {
            stack.forEach(lineNum => {
                errors.push({
                    line: lineNum,
                    column: 0,
                    message: 'Unmatched opening brace {',
                    severity: 'error'
                });
            });
        }

        return errors;
    }
}
