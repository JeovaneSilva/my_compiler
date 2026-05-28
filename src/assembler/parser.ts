import type { Token } from './lexer.js';

// Esta é a nossa Árvore Sintática (AST). Cada nó representa um comando completo e validado.
export interface ParsedInstruction {
  opcodeName: string;   
  args: Token[];
  line: number;
}

export function parse(tokens: Token[]): ParsedInstruction[] {
  const ast: ParsedInstruction[] = [];
  let i = 0;

  while (i < tokens.length) {
    const currentToken = tokens[i];

    if (!currentToken) {
      break;
    }

    if (currentToken.type !== 'INSTRUCTION') {
      throw new Error(`Erro de Sintaxe na linha ${currentToken.line}: Esperava um comando (ex: LOAD, ADD), mas encontrou '${currentToken.value}'.`);
    }

    const instruction = currentToken.value as string;
    const line = currentToken.line;

    // --- REGRA PARA 'LOAD' ---
    // Gramática: LOAD <REGISTRADOR> <NÚMERO>
    if (instruction === 'LOAD') {
      const arg1 = tokens[++i]; 
      const arg2 = tokens[++i]; 

      if (!arg1 || arg1.type !== 'REGISTER') {
        throw new Error(`Erro na linha ${line}: O comando LOAD exige um Registrador como primeiro argumento.`);
      }
      if (!arg2 || arg2.type !== 'NUMBER') {
        throw new Error(`Erro na linha ${line}: O comando LOAD exige um Número como segundo argumento.`);
      }

      ast.push({ opcodeName: instruction, args: [arg1, arg2], line });
    }

    // --- REGRA PARA 'ADD' e 'SUB' ---
    // Gramática: ADD <REGISTRADOR> <REGISTRADOR>
    else if (instruction === 'ADD' || instruction === 'SUB') {
      const arg1 = tokens[++i];
      const arg2 = tokens[++i];

      if (!arg1 || arg1.type !== 'REGISTER' || !arg2 || arg2.type !== 'REGISTER') {
        throw new Error(`Erro na linha ${line}: O comando ${instruction} exige exatamente dois Registradores (ex: ${instruction} R1, R2).`);
      }

      ast.push({ opcodeName: instruction, args: [arg1, arg2], line });
    }

    // --- REGRA PARA 'PRINT' ---
    // Gramática: PRINT <REGISTRADOR>
    else if (instruction === 'PRINT') {
      const arg1 = tokens[++i];

      if (!arg1 || arg1.type !== 'REGISTER') {
        throw new Error(`Erro na linha ${line}: O comando PRINT exige um Registrador.`);
      }

      ast.push({ opcodeName: instruction, args: [arg1], line });
    }

    // --- REGRA PARA 'HALT' ---
    // Gramática: HALT (não aceita argumentos)
    else if (instruction === 'HALT') {
      ast.push({ opcodeName: instruction, args: [], line });
    }

    // --- COMANDO DESCONHECIDO ---
    else {
      throw new Error(`Erro na linha ${line}: A instrução '${instruction}' não existe na nossa arquitetura.`);
    }

    i++; 
  }

  return ast;
}