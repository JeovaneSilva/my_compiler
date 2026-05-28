export const OPCODES = {
  // 0x01: Carrega um número literal para dentro de um registrador
  LOAD: 0x01,  
  
  // 0x02: Soma o valor de dois registradores
  ADD: 0x02,   
  
  // 0x03: Subtrai o valor de um registrador do outro
  SUB: 0x03,   
  
  // 0x04: Imprime o valor de um registrador no terminal
  PRINT: 0x04, 
  
  // 0xFF: Encerra a execução da máquina (vital para o loop da VM parar)
  HALT: 0xFF   
} as const;


// Definição de 4 registradores, cada um com um código hexadecimal único
export const REGISTERS = {
  R1: 0x11,
  R2: 0x12,
  R3: 0x13,
  R4: 0x14
} as const;