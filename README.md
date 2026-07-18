# UrbanizaGO — App Mobile (React Native + Expo)

App de ocorrências urbanas: cidadãos reportam problemas (buracos, iluminação, lixo etc.), acompanham o status e ganham pontos em um ranking gamificado.

## Como rodar

```bash
npm install
npx expo start
```

Depois escaneie o QR code com o app **Expo Go** (Android/iOS) ou rode num emulador:

```bash
npx expo start --android
npx expo start --ios
```

> **Mapas**: o app usa `react-native-maps`. No Android, você vai precisar de uma **Google Maps API Key** configurada em `app.json` (`android.config.googleMaps.apiKey`). No iOS/Expo Go o mapa da Apple funciona sem chave.
>
> **Câmera/Galeria e Localização**: já configuradas via `expo-image-picker` e `expo-location`, com as permissões descritas em `app.json`.

## Estrutura de pastas

```
src/
├─ components/       # Header, StatusBadge, OccurrenceCard (reutilizáveis)
├─ context/          # OccurrenceContext — estado global das ocorrências
├─ data/             # mockData.ts — dados simulados (sem backend ainda)
├─ navigation/        # RootNavigator, TabNavigator, NewOccurrenceNavigator, types
├─ screens/
│  ├─ HomeScreen.tsx
│  ├─ MapScreen.tsx
│  ├─ MyRequestsScreen.tsx
│  ├─ RankingScreen.tsx
│  ├─ ProfileScreen.tsx
│  ├─ NotificationsScreen.tsx
│  ├─ OccurrenceDetailsScreen.tsx
│  └─ newOccurrence/   # Fluxo de 4 passos: Form → Categoria → Localização → Sucesso
├─ theme/             # Cores, espaçamentos, tipografia
└─ types/             # Tipos TypeScript compartilhados
```

## Navegação (mapeamento das telas do mockup)

| # | Tela do mockup              | Arquivo                                             |
|---|------------------------------|------------------------------------------------------|
| -- | Login                        | `screens/auth/LoginScreen.tsx`                        |
| -- | Cadastro                     | `screens/auth/SignupScreen.tsx`                       |
| 1 | Tela Inicial                 | `screens/HomeScreen.tsx`                             |
| 2 | Nova Ocorrência               | `screens/newOccurrence/OccurrenceFormScreen.tsx`     |
| 3 | Seleção de Categoria          | `screens/newOccurrence/CategorySelectScreen.tsx`     |
| 4 | Confirmação de Localização    | `screens/newOccurrence/LocationConfirmScreen.tsx`    |
| 5 | Ocorrência Registrada         | `screens/newOccurrence/OccurrenceSuccessScreen.tsx`  |
| 6 | Mapa de Ocorrências           | `screens/MapScreen.tsx`                              |
| 7 | Detalhes da Ocorrência        | `screens/OccurrenceDetailsScreen.tsx`                |
| 8 | Minhas Solicitações           | `screens/MyRequestsScreen.tsx`                       |
| 9 | Ranking Cidadão               | `screens/RankingScreen.tsx`                          |
| 10| Perfil do Usuário             | `screens/ProfileScreen.tsx`                          |
| 11| Notificações                  | `screens/NotificationsScreen.tsx`                    |

> O **Painel Administrativo (item 12)** do mockup é uma interface web para gestores e não faz parte deste app mobile — precisaria de um projeto React web separado (ex: Next.js/Vite).

## Autenticação

- `src/context/AuthContext.tsx` controla o estado de login (mockado, sem backend).
- Enquanto `isAuthenticated` for `false`, o app mostra o `AuthNavigator` (Login → Cadastro).
- Assim que o login ou cadastro é concluído, o app troca automaticamente para o `AppNavigator` (tabs + fluxo de ocorrências).
- Na tela de **Login**, bem embaixo tem o link "Cadastre-se" que leva direto para a tela de **Cadastro**; na tela de Cadastro tem o link de volta "Entrar".
- O botão "Sair da conta" no Perfil chama `logout()` do contexto e volta para a tela de Login.
- Para integrar com uma API real: troque as funções `login`/`signup` dentro de `AuthContext.tsx` por chamadas HTTP e guarde o token (ex: com `expo-secure-store`).

## Estado atual

- Dados 100% **mockados** em `src/data/mockData.ts` — não há chamadas de API ainda.
- O fluxo de "Nova Ocorrência" grava a ocorrência no `OccurrenceContext` (estado em memória, se perde ao fechar o app).
- Próximos passos sugeridos: integrar com uma API real (REST/GraphQL), autenticação, upload de imagem para storage, notificações push.
