# Gerenciador de Eventos - Frontend Web

Sistema web para **cadastrar e gerenciar eventos**. Feito com React, TypeScript e Vite.

> Este é o **frontend** (a parte visual). Ele precisa do **backend** rodando para funcionar de verdade, pois é ele que guarda os dados na porta `8080`.

## O que o sistema faz

- Cadastro e login de administradores
- Listagem de eventos cadastrados
- Criar, editar e excluir eventos
- Guarda a sessão do usuário (quem está logado continua logado ao fechar o navegador)

## Tecnologias usadas

| Tecnologia | Para que serve |
|------------|----------------|
| React 19 | Criação das telas e componentes |
| TypeScript | Código com tipos (menos erros) |
| Vite | Servidor de desenvolvimento e build |
| React Router | Navegação entre as páginas |
| CSS Modules | Estilização isolada por componente |
| Oxlint | Verificação de erros no código |

## Pré-requisitos

. **O backend da API rodando** na porta `8080`
   - Sem ele, o frontend abre, mas o login e a listagem de eventos não funcionam.

## Como rodar o projeto

### 1. Baixar o código

Se você clonou do GitHub:

```bash
git clone https://github.com/SEU_USUARIO/Gerenciador_de_Eventos_FrontendWEB.git
cd Gerenciador_de_Eventos_FrontendWEB
```

### 2. Instalar as dependências

Isso baixa todas as bibliotecas que o projeto usa (a pasta `node_modules`).

```bash
npm install
```

### 3. Rodar o servidor de desenvolvimento

```bash
npm run dev
```

Aguarde a mensagem parecida com:

```
➜  Local:   http://localhost:5173/
```

Agora abra **http://localhost:5173** no navegador.

>  Para parar o servidor, feche o terminal ou pressione `Ctrl + C`.

## Como usar o app

1. **Cadastrar uma conta de administrador**
   - Na tela inicial, clique em **"Cadastrar-se"**
   - Preencha nome, email, senha (mínimo 6 caracteres) e confirme a senha
   - Clique em **"Cadastrar"**

2. **Entrar no sistema**
   - Volte ao login, informe o email e a senha
   - Marque **"Gravar Senha"** se quiser que o navegador lembre a senha na próxima vez
   - Clique em **"Entrar"**

3. **Gerenciar eventos** (tela "Meus Eventos")
   - **Adicionar:** clique em **"+ Adicionar Evento"**, preencha nome, data, localização e imagem (URL), e clique em **"Salvar"**
   - **Editar:** em um card de evento, clique em **"Editar"**, altere data/localização e salve
   - **Excluir:** clique em **"Excluir"** e confirme

4. **Sair:** clique no botão **"Sair"** no topo da tela

## Estrutura do projeto

```
src/
├── main.tsx              # Ponto de entrada do React
├── App.tsx               # Junta o provider de autenticação com as rotas
├── api/                  # Funções que falam com o backend
│   ├── client.ts         # Configuração do endereço da API e do fetch
│   ├── auth.ts           # Login e cadastro
│   └── eventos.ts        # Listar, criar, editar e excluir eventos
├── components/           # Componentes reutilizáveis
│   ├── EventCard.tsx     # Card de um evento
│   └── EventModal.tsx    # Janela (modal) de criar/editar evento
├── context/              # Estado global de autenticação (quem está logado)
├── pages/                # Telas do sistema
│   ├── Login/            # Tela de login
│   ├── Cadastro/         # Tela de cadastro
│   └── Home/             # Tela principal (listagem de eventos)
├── routes/               # Configuração das rotas e proteção de páginas
└── types/                # Tipos do TypeScript (Evento, Login, etc.)
```

### Rotas

| Rota | Descrição | Precisa estar logado? |
|------|-----------|----------------------|
| `/` | Redireciona para o login | Não |
| `/login` | Tela de login | Não |
| `/cadastro` | Tela de cadastro | Não |
| `/home` | Meus Eventos | **Sim** |

## Onde fica o endereço da API

O endereço do backend está em `src/api/client.ts`, na linha 3:

```ts
const BASE_URL = 'http://localhost:8080'
```

Se a API rodar em outro endereço ou porta, basta alterar esse valor e reiniciar o servidor (`npm run dev`).

