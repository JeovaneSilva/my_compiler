// src/vm/cpu.ts
import { OPCODES } from '../domain/isa.js';

export class VirtualMachine {
  private memory: Buffer;
  private ip: number = 0;
  
  private registers: Record<number, number> = {
    0x11: 0, // R1
    0x12: 0, // R2
    0x13: 0, // R3
    0x14: 0  // R4
  };

  constructor(memory: Buffer) {
    this.memory = memory;
  }

  private getRegister(code: number): number {
    const value = this.registers[code];
    if (value === undefined) {
      throw new Error(`CPU Travou! Registrador inválido: 0x${code.toString(16)}`);
    }
    return value;
  }

  private setRegister(code: number, value: number): void {
    if (this.registers[code] === undefined) {
      throw new Error(`CPU Travou! Registrador inválido: 0x${code.toString(16)}`);
    }
    this.registers[code] = value;
  }

  public run() {
    console.log("CPU Virtual Iniciada. Executando binário...\n");
    let rodando = true;

    while (rodando && this.ip < this.memory.length) {
      // FETCH (Buscar): Lê o byte na posição atual do ponteiro
      const opcode = this.memory.readUInt8(this.ip);
    
      this.ip++; 

      // DECODE & EXECUTE (Decodificar e Executar)
      switch (opcode) {
        
        case OPCODES.LOAD: {
          const reg = this.memory.readUInt8(this.ip++);
          const num = this.memory.readUInt8(this.ip++); 
          this.setRegister(reg, num);
          break;
        }

        case OPCODES.ADD: {
          const reg1 = this.memory.readUInt8(this.ip++);
          const reg2 = this.memory.readUInt8(this.ip++);
          this.setRegister(reg1, this.getRegister(reg1) + this.getRegister(reg2));
          break;
        }

        case OPCODES.SUB: {
          const reg1 = this.memory.readUInt8(this.ip++);
          const reg2 = this.memory.readUInt8(this.ip++);
          this.setRegister(reg1, this.getRegister(reg1) - this.getRegister(reg2));
          break;
        }

        case OPCODES.PRINT: {
          const reg = this.memory.readUInt8(this.ip++);
          const valor = this.getRegister(reg);
          console.log(`> Resultado no Registrador: ${valor}`);
          break;
        }

        case OPCODES.HALT: {
          rodando = false;
          console.log("\nExecução finalizada (HALT).");
          break;
        }

        default: {
          throw new Error(`CPU Travou! Opcode desconhecido: 0x${opcode.toString(16)} no byte ${this.ip - 1}`);
        }
      }
    }
  }
}