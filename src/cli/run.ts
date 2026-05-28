// src/cli/run.ts
import { readFile } from 'fs/promises';
import { VirtualMachine } from '../vm/cpu.js';

async function main() {
  const filePath = process.argv[2];

  if (!filePath || !filePath.endsWith('.bin')) {
    console.error("❌ Erro: Forneça um arquivo .bin compilado.");
    process.exit(1);
  }

  try {
    const binaryData = await readFile(filePath);
    
    // Instancia nossa máquina e passa a memória para ela
    const cpu = new VirtualMachine(binaryData);
    
    cpu.run();

  } catch (error: any) {
    console.error(error.message);
    process.exit(1);
  }
}

main();