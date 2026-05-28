import { readFile, writeFile } from 'fs/promises';
import { tokenize } from '../assembler/lexer.js';
import { parse } from '../assembler/parser.js';
import { generate } from '../assembler/generator.js'; 

async function main() {
  const filePath = process.argv[2];

  if (!filePath) {
    console.error("Erro: Por favor, forneça o arquivo de origem.");
    process.exit(1);
  }

  try {
    const rawText = await readFile(filePath, 'utf-8');
    
    // 1. Lexer (Fatia o texto)
    const tokens = tokenize(rawText);
    
    // 2. Parser (Valida a gramática e cria a AST)
    const ast = parse(tokens);

    // 3. Generator (Traduz a AST para Bytes)
    const binaryBuffer = generate(ast);

    // Define o nome do arquivo de saída trocando .txt por .bin
    const outputFileName = filePath.replace('.txt', '.bin');
    
    // Salva fisicamente o Buffer no SSD
    await writeFile(outputFileName, binaryBuffer);

    console.log(`\nSucesso absoluto! Compilação concluída.`);
    console.log(`Arquivo salvo como: ${outputFileName}`);
    
    const hexString = binaryBuffer.toString('hex').toUpperCase().match(/../g)?.join(' ');
    console.log(`Visão Hexadecimal: [ ${hexString} ]\n`);

  } catch (error: any) {
    console.error(error.message);
    process.exit(1);
  }
}

main();