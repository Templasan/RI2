# 👥 Cliente Manager JS - Implementação POO com Constructor Functions

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Status](https://img.shields.io/badge/status-concluído%20(POO)-green?style=for-the-badge)

Este repositório contém um exemplo prático de implementação do paradigma de **Programação Orientada a Objetos (POO)** em JavaScript, utilizando o modelo tradicional de **Constructor Functions** (funções construtoras) antes da adoção da sintaxe `class`.

O projeto modela um sistema de cadastro de clientes, telefone e endereço, demonstrando o uso de **encapsulamento** e **composição** de objetos.

---

## 🎯 Sobre o Projeto

O objetivo principal deste código é estruturar dados complexos em objetos independentes e interconectados, garantindo o controle sobre o acesso e a modificação desses dados:

* **Encapsulamento:** As propriedades internas de cada objeto são prefixadas com `_` (e.g., `this._nome`), indicando que devem ser acessadas e modificadas apenas através de funções públicas: os métodos **Getters** e **Setters**.
* **Composição de Objetos:** O objeto `Cliente` é composto pelos objetos `Telefonecelular` e `Endereco`, criando uma hierarquia de dados lógica e organizada.
* **Manipulação de String:** Inclusão de *getters* utilitários (ex: `getNomeUpper()`) para manipulação de strings.

---

## ✨ Estrutura e Funcionalidades

O código é composto por três **Constructor Functions** principais que atuam como classes:

### 1. `Cliente(nome, telefoneCelular, email, endereco)`
-   **Responsabilidade:** Gerenciar dados pessoais e compor as outras entidades.
-   **Métodos Chave:** Contém todos os *getters* e *setters* para seus atributos, além do método `descricao()` que formata e exibe todos os dados do cliente e suas entidades compostas.

### 2. `Telefonecelular(ddd, numero)`
-   **Responsabilidade:** Modelar e gerenciar o número de contato.
-   **Métodos Chave:** `getDDD()`, `setDDD()`, `getNumero()`, `setNumero()`.

### 3. `Endereco(UF, Cidade, Rua, NumeroE)`
-   **Responsabilidade:** Modelar e gerenciar o endereço físico.
-   **Métodos Chave:** Métodos *getter* e *setter* para todos os componentes do endereço (`UF`, `Cidade`, `Rua`, `NumeroE`).

### 4. `ordenarClientes(lista)`
-   **Lógica Funcional:** Uma função externa que recebe uma lista de objetos `Cliente` e a ordena alfabeticamente com base no nome do cliente, utilizando o método `localeCompare()`.

---

## 💻 Tecnologias Usadas

* **[JavaScript (ES5/ES6)](https://developer.mozilla.org/):** Base para a implementação POO via funções construtoras.
* **[Node.js](https://nodejs.org/):** Ambiente de execução para demonstração da lógica.

---

## 🔧 Como Contribuir (ou Executar)

### Pré-requisito
Certifique-se de ter o **Node.js** instalado.

### Execução

1.  **Salve o Código:** Crie um arquivo chamado `cliente_manager.js` e cole todo o código fornecido.

2.  **Execute o Script**
    ```bash
    node RI2.js
    ```
    
3.  **Resultado Esperado:** O terminal exibirá a lista de clientes na ordem em que foram declarados (`Desordenado`) e, em seguida, a mesma lista ordenada pelo nome (`Ordenado`).
