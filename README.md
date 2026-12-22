# Todo Mobile

Create tasks, toggle completion and keep progress on device.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

 Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes tasks rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.

<!-- fluxo -->
## Fluxo da aplicação

Adicione uma tarefa e toque no texto para concluí-la. Confira a marca de conclusão e o contador acima da lista.

_Interface executada localmente com React Native Web. A captura não inclui recursos nativos, como notificações e alertas do sistema._

| Lista vazia | Tarefa pendente | Tarefa concluída |
| --- | --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Lista vazia"> | <img src="docs/fluxo/2.png" width="310" alt="Tarefa pendente"> | <img src="docs/fluxo/3.png" width="310" alt="Tarefa concluída"> |
<!-- /fluxo -->
