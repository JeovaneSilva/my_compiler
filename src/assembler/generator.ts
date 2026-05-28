import type { ParsedInstruction } from './parser.js';
import { OPCODES, REGISTERS } from '../domain/isa.js';

export function generate(ast: ParsedInstruction[]): Buffer {

  const requireArg = (inst: ParsedInstruction, index: number): ParsedInstruction['args'][number] => {
    const arg = inst.args[index];
    if (!arg) {
      throw new Error(`Erro interno: argumento ${index + 1} ausente para ${inst.opcodeName}.`);
    }
    return arg;
  };

  let totalBytes = 0;
  
  for (const inst of ast) {
    if (inst.opcodeName === 'LOAD') totalBytes += 3; // 1 byte p/ LOAD + 1 byte p/ Reg + 1 byte p/ Num
    else if (inst.opcodeName === 'ADD' || inst.opcodeName === 'SUB') totalBytes += 3; // OP + REG + REG
    else if (inst.opcodeName === 'PRINT') totalBytes += 2; // OP + REG
    else if (inst.opcodeName === 'HALT') totalBytes += 1; // Só o OP
  }

  const buffer = Buffer.alloc(totalBytes);
  let offset = 0; 

  for (const inst of ast) {

    // Busca o número hexadecimal que representa a instrução (ex: LOAD = 0x01)
    const opcode = OPCODES[inst.opcodeName as keyof typeof OPCODES];
    if (opcode === undefined) {
      throw new Error(`Erro interno: opcode desconhecido '${inst.opcodeName}'.`);
    }
    
    buffer.writeUInt8(opcode, offset++);

    // Trata os argumentos de acordo com o comando
    if (inst.opcodeName === 'LOAD') {
      const regToken = requireArg(inst, 0);
      const numToken = requireArg(inst, 1);
      const regValue = REGISTERS[regToken.value as keyof typeof REGISTERS];
      const numValue = Number(numToken.value); // Pega o número real

      if (regValue === undefined) {
        throw new Error(`Erro interno: registrador inválido '${regToken.value}'.`);
      }

      buffer.writeUInt8(regValue, offset++); // Escreve o Registrador
      buffer.writeUInt8(numValue, offset++); // Escreve o Número
    } 
    
    else if (inst.opcodeName === 'ADD' || inst.opcodeName === 'SUB') {
      const reg1Token = requireArg(inst, 0);
      const reg2Token = requireArg(inst, 1);
      const reg1Value = REGISTERS[reg1Token.value as keyof typeof REGISTERS];
      const reg2Value = REGISTERS[reg2Token.value as keyof typeof REGISTERS];

      if (reg1Value === undefined || reg2Value === undefined) {
        throw new Error(`Erro interno: registrador inválido em ${inst.opcodeName}.`);
      }
      
      buffer.writeUInt8(reg1Value, offset++);
      buffer.writeUInt8(reg2Value, offset++);
    } 
    
    else if (inst.opcodeName === 'PRINT') {
      const regToken = requireArg(inst, 0);
      const regValue = REGISTERS[regToken.value as keyof typeof REGISTERS];
      if (regValue === undefined) {
        throw new Error(`Erro interno: registrador inválido '${regToken.value}'.`);
      }
      buffer.writeUInt8(regValue, offset++);
    }
    
  }

  return buffer;
}