# Simulador de Árvores Interativo

Este é um projeto desenvolvido com Next.js, iniciado a partir do template `create-next-app`.

O objetivo do projeto é simular o ciclo de vida de árvores de forma interativa, utilizando cliques do usuário como mecânica principal.

---

## Funcionalidades

- Broto: pode ser clicado para se transformar em árvore
- Crescimento: a árvore cresce de tamanho até atingir o nível máximo
- Árvore madura:
  - Para de crescer
  - Continua recebendo cliques
  - Escurece com o tempo
  - Gera novos brotos a cada 3 cliques
- Morte da árvore:
  - Após 5 cliques no estado madura
  - Não pode morrer se for a última árvore viva

---

## Sistema de Controle

- Contador de árvores vivas
- Total de árvores criadas durante a execução
- Limite máximo de árvores simultâneas (5 vivas)

---

## Lógica Principal

- O estado da árvore pode ser:
  - "broto"
  - "crescendo"
  - "madura"

- Regras importantes:
  - Árvores só crescem no estado "crescendo"
  - Ao atingir tamanho máximo tornam-se maduras
  - Árvores maduras não crescem mais, apenas evoluem visualmente e geram novas

---

## Tecnologias utilizadas

- Next.js
- React
- TypeScript
- Tailwind CSS

---

## Como rodar o projeto

Instale as dependências:

```bash
npm install