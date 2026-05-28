# ⚙️ Custom Assembler & Virtual Machine

Este projeto é uma implementação educacional e funcional de todo o ciclo de vida de um código de baixo nível. Ele converte código-fonte escrito em uma linguagem Assembly customizada para linguagem de máquina (bytes brutos) e, em seguida, executa esse binário através de uma Máquina Virtual (CPU simulada).

Desenvolvido em **Node.js** com **TypeScript**, o projeto aplica princípios de **Clean Architecture** para isolar as regras de domínio (ISA) do compilador (Assembler), da execução (VM) e da interface de sistema operacional (CLI).

---

## 🏛️ Arquitetura do Projeto

A base de código está dividida em responsabilidades estritas, garantindo que o tradutor não saiba como a CPU funciona, e vice-versa:

* `src/domain/`: A fonte da verdade. Contém a **ISA** (Instruction Set Architecture) com os Opcodes mapeados.
* `src/assembler/`: O pipeline de compilação (Compile Time). Transforma texto em binário.
* `src/vm/`: O hardware simulado (Runtime). Lê bytes e executa circuitos matemáticos.
* `src/cli/`: As interfaces de linha de comando para interação via terminal.

---

## 🔄 O Pipeline de Compilação (Compile Time)

Quando um arquivo `.txt` é enviado para o compilador, ele passa por três fases rigorosas:

1. **Lexer (`lexer.ts`)**: Lê o texto bruto, remove espaços em branco/comentários e tokeniza as strings (ex: classifica `10` como `NUMBER` e `LOAD` como `INSTRUCTION`).
2. **Parser (`parser.ts`)**: Analisa o array de Tokens e valida a gramática. Garante que os argumentos passados para cada comando estão corretos, gerando uma Árvore Sintática Abstrata (AST).
3. **Code Generator (`generator.ts`)**: Percorre a AST, aloca espaço na memória usando a classe nativa `Buffer` do Node.js e injeta os números hexadecimais correspondentes, gerando o arquivo físico `.bin`.

---

## ⚡ A Máquina Virtual (Runtime)

O arquivo `cpu.ts` simula a Unidade Central de Processamento. A CPU possui:
* **Registradores**: Memória de acesso ultrarrápido (`R1` a `R4`).
* **RAM Simulada**: O `Buffer` carregado do disco.
* **Instruction Pointer (IP)**: Um ponteiro que navega pela memória.

A execução segue o ciclo clássico da computação contínua:
> **Fetch** (Lê o byte atual) ➡️ **Decode** (Descobre qual é o comando) ➡️ **Execute** (Aplica a lógica matemática e avança o ponteiro).

---

## 📖 Instruction Set Architecture (ISA)

A nossa arquitetura suporta as seguintes instruções básicas:

| Mnemônico | Opcode | Argumentos | Descrição |
| :--- | :--- | :--- | :--- |
| `LOAD` | `0x01` | `REG`, `NUM` | Carrega um valor numérico direto para um registrador. |
| `ADD` | `0x02` | `REG`, `REG` | Soma dois registradores e salva o resultado no primeiro. |
| `SUB` | `0x03` | `REG`, `REG` | Subtrai dois registradores e salva o resultado no primeiro. |
| `PRINT` | `0x04` | `REG` | Imprime o valor atual de um registrador no console. |
| `HALT` | `0xFF` | Nenhum | Interrompe o ciclo da CPU e desliga a máquina. |

**Registradores Disponíveis:** `R1` (0x11), `R2` (0x12), `R3` (0x13), `R4` (0x14).

---

## 🚀 Como Usar o Projeto

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em seu ambiente (idealmente via terminal no Ubuntu ou seu SO de preferência). 
O pacote `tsx` é utilizado para rodar os arquivos TypeScript diretamente sem necessidade de build prévio.

### 1. Comandos que devem ser executados

#### Para Compilar (Gerar o .bin)
```bash
npx tsx src/cli/index.ts programa.txt
```
(Isso vai ler o programa.txt e criar um arquivo novo chamado programa.bin na mesma pasta).

#### Para Executar (Rodar a Máquina Virtual)
```bash
npx tsx src/cli/run.ts programa.bin
```


