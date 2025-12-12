# Fluap Care - Protótipo Mobile

App mobile-first em HTML para apresentação da ideia do Fluap Care ao CEO.

## 🚀 Como usar

1. Abra o arquivo `index.html` em um navegador moderno
2. Para melhor experiência, use o modo de desenvolvedor do navegador (F12) e ative o modo mobile
3. Navegue pelas telas usando os botões e a navegação inferior

## 📱 Telas Implementadas

### 1. Splash / Login
- Tela inicial com logo e botão de login via Fluap Pass
- Design com gradiente azul Fluap

### 2. Home
- Header com nome e foto do paciente
- Card de progresso do tratamento (65% completo)
- Próximo passo (medicação e horário)
- Acesso rápido: Tratamento, Chat, Documentos
- Navegação inferior

### 3. Tratamento
- Timeline vertical com atividades
- Tabs: Timeline, Medicações, Exames
- Cards com status (feito/pendente)
- Detalhes ao clicar

### 4. Detalhe da Dose
- Informações completas da medicação
- Horário e data
- Instruções
- Botão "Marcar como tomada"

### 5. Chat
- Lista de conversas
- Interface estilo WhatsApp minimalista
- Envio de mensagens (simulado)
- Respostas automáticas

### 6. Carteira Digital
- Grid de documentos
- Filtros por tipo (Todos, Receitas, Exames, Atestados)
- Upload de documentos
- Preview de documentos

### 7. Perfil
- Dados pessoais
- Gerenciamento de permissões (via Fluap Pass)
- Preferências de notificação com toggles

## 🎨 Style Guide Fluap

- **Cores primárias**: Azul (#2563EB) com gradientes
- **Cards**: Bordas suaves, cantos arredondados 12px
- **Tipografia**: Inter, títulos Semibold, body leve
- **Espaçamento**: Padding 24px, muito espaço em branco
- **Iconografia**: Minimalista com emojis

## 🧩 Componentes Reutilizáveis

- `HeaderPaciente`: Header com avatar e nome
- `CardTratamento`: Card para itens de tratamento
- `BubbleChat`: Bolhas de mensagem
- `CardDocumento`: Card para documentos

## 📝 Notas

Este é um protótipo para apresentação. Funcionalidades como:
- Login real via Fluap Pass
- Upload real de arquivos
- Chat em tempo real
- Sincronização de dados

Serão implementadas na versão final do app.

## 🌐 Compatibilidade

- Chrome/Edge (recomendado)
- Firefox
- Safari (iOS)
- Navegadores mobile modernos

## 📱 Teste Mobile

Para testar em dispositivos móveis:
1. Use o modo desenvolvedor do navegador (F12)
2. Ative o modo dispositivo móvel
3. Ou acesse via servidor local em seu dispositivo na mesma rede

