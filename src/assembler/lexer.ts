// 1. Definimos o formato exato de como um "Token" deve se parecer.
export type TokenType = 'INSTRUCTION' | 'REGISTER' | 'NUMBER' | 'UNKNOWN';

export interface Token {
  type: TokenType;
  value: string | number;
  line: number;
}

export function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  
  const lines = input.split('\n');

  lines.forEach((rawLine, index) => {
    const lineNumber = index + 1;

    const cleanLine = (rawLine.split('//')[0] ?? '').trim();

    if (cleanLine === '') return;

    const lineWithoutCommas = cleanLine.replaceAll(',', ' ');

    const words = lineWithoutCommas.split(' ').filter(word => word !== '');

    for (const word of words) {
      let type: TokenType = 'UNKNOWN';
      let value: string | number = word.toUpperCase(); 

      if (!isNaN(Number(word))) {
        type = 'NUMBER';
        value = word.startsWith('0x') ? parseInt(word, 16) : parseInt(word, 10);
      } 
      else if (word.startsWith('R') && !isNaN(Number(word.replace('R', '')))) {
        type = 'REGISTER';
      } 
      else {
        type = 'INSTRUCTION';
      }

      tokens.push({ type, value, line: lineNumber });
    }
  });

  return tokens;
}