---
## 🗺️ Mapa de Fluxos & Telas Principais
| Jornada do Usuário           | Telas Envolvidas                             | Contrato/Evento On-Chain Referente                    |
| ---------------------------- | -------------------------------------------- | ----------------------------------------------------- |
| Proponente cria campanha     | `08. Wizard de Criação` → `04. Dashboard`    | `CampaignFactory.createCampaign()`                    |
| Apoiador explora & aporta    | `01. Home` → `02. Explorar` → `03. Detalhes` | `contribute()`, `mintReceiptNFT()`, `distributeAGT()` |
| DAO audita & vota            | `06. Governança`                             | `submitVote()`, `checkQuorum()`                       |
| Proponente saca              | `04. Dashboard` → `06. Governança`           | `requestWithdrawal()`, `executeWithdrawal()`          |
| Apoiador resgata/reembolsa   | `05. Portfólio`                              | `claimRefund()`, `burnReceipt()`                      |
| Comunidade acompanha tesouro | `07. Tesouro & Transparência`                | `treasuryBalance()`, `feeRouting()`                   |

---
## 🖥️ Descrição Detalhada das Telas

### 1. `01. Home / Landing`
- **Objetivo:** Apresentação institucional, métricas globais em tempo real e ponto de entrada rápido.
- **Componentes:** 
  - Header com botão `Conectar Carteira` (WalletConnect, MetaMask, etc.)
  - Hero: chamada de valor + CTA duplo (`Explorar Campanhas` / `Criar Campanha`)
  - Dashboard de Métricas On-Chain: TVL, campanhas ativas, fundos no Tesouro DAO, holders `$AGT`, volume 30d
  - Grid de campanhas em destaque (curadoria inicial ou trending)
  - Rodapé: links para documentação, auditorias, contratos verificados, redes sociais
- **Interação On-Chain:** `getGlobalStats()`, leitura de eventos `CampaignCreated`, `ContributionReceived`
- **Nota UX:** Exibir status de rede (Ethereum/Polygon/Base) e estimativa de gas média.

---

### 2. `02. Explorar Campanhas (Discovery)`
- **Objetivo:** Listagem filtrável e ordenável de todas as campanhas do protocolo.
- **Componentes:**
  - Barra de busca + filtros avançados: `Categoria`, `Status` (Captação, Em Votação, Aprovada, Reembolsada, Expirada), `Rede`, `Prazo`
  - Cards de campanha: imagem/capa, título, proponente (ENS ou endereço curto), progresso (`% / R$`), tempo restante, tier mais popular
  - Paginação ou scroll infinito
  - Toggle de visualização: grade / lista
- **Interação On-Chain:** `getCampaigns(filters)`, leitura de `softCap`, `hardCap`, `deadline`
- **Nota UX:** Indicadores visuais de status com cores semânticas (verde=ativo, amarelo=votação, cinza=encerrada, vermelho=reembolsável).

---

### 3. `03. Detalhes da Campanha & Contribuição`
- **Objetivo:** Central de informações e fluxo seguro de aporte.
- **Componentes:**
  - Banner + metadados imutáveis: proponente, rede, timestamps, oráculo de preço (USD/BRL em tempo real)
  - Barra de progresso + contador regressivo
  - Tiers de recompensa (cards colapsáveis): valor mínimo, NFT esperado, contrapartida, estoque disponível
  - Módulo de aporte: seletor de token (USDC/DAI/ETH), input de valor, preview de: `NFT a receber`, `$AGT estimado`, `taxa de 5%`
  - Botão `Apoiar` → abre modal de confirmação com simulação de transação
  - Abas: `Histórico de Apoiadores`, `Prova de Fundos (Escrow)`, `Documentação Técnica`
- **Interação On-Chain:** `getOraclePrice()`, `contribute()`, leitura de `ReentrancyGuard` status
- **Nota UX:** Bloquear aporte se `deadline` expirado ou `hardCap` atingido. Exibir mensagem clara de que os fundos ficam em escrow até aprovação DAO.

---

### 4. `04. Dashboard do Proponente`
- **Objetivo:** Gerenciamento das campanhas criadas e execução de saques pós-aprovação.
- **Componentes:**
  - Lista de campanhas do usuário com status atual
  - Métricas por campanha: captado, nº de apoiadores, fase atual (captação/votação/liberação)
  - Botão condicional `Solicitar Liberação` (só ativo se meta ≥ soft cap e votação aprovada)
  - Log de transações: depósitos, mintings, votos, saques
  - Preview do contrato verificado + link para Etherscan/Polygonscan
- **Interação On-Chain:** `getCampaignsByOwner()`, `requestWithdrawal()`, `getWithdrawalStatus()`
- **Nota UX:** Alertas visuais se a campanha estiver em risco de reprovação ou se houver pendências na DAO.

---

### 5. `05. Portfólio & Ativos do Apoiador`
- **Objetivo:** Visualização e gestão de NFTs, `$AGT`, reembolsos e staking.
- **Componentes:**
  - Saldos conectados (ETH, stablecoins, `$AGT`)
  - Galeria de NFTs ERC-1155: imagem, tier, campanha vinculada, status (ativo/quemado)
  - Painel de `$AGT`: saldo total, vested, staked, multiplicador de voto
  - Botões de ação: `Stake $AGT`, `Solicitar Reembolso` (condicional), `Transferir NFT`
  - Histórico completo: aportes, mintings, votações, reembolsos, desbloqueios
- **Interação On-Chain:** `balanceOf()`, `getVestingSchedule()`, `claimRefund()`, `burnERC1155()`
- **Nota UX:** O botão de reembolso só aparece se `meta não atingida` ou `votação reprovada` + `prazo de resgate ativo`. Explicar claramente o mecanismo de burn do NFT.

---

### 6. `06. Governança DAO (Votação)`
- **Objetivo:** Interface de curadoria, votação e delegação para holders de `$AGT`.
- **Componentes:**
  - Lista de propostas ativas/encerradas: tipo (Aprovação de Saque, Upgrade, Alocação de Tesouro), proponente, quórum, prazo
  - Detalhes da proposta: descrição técnica, hashes de contratos, resultados em tempo real (`Sim / Não / Abstenção`)
  - Painel de votação: peso do voto (com multiplicador de staking), botão `Votar`, `Delegar Voto`
  - Histórico pessoal de votos e impacto no quórum
  - Seção `Criar Proposta` (com threshold de `$AGT` necessário)
- **Interação On-Chain:** `getProposals()`, `castVote()`, `delegate()`, `checkQuorum()`
- **Nota UX:** Exibir progresso do quórum com gráfico de barras + alertas se participação estiver baixa. Tooltip explicando o requisito dual (tokens + endereços únicos).

---

### 7. `07. Tesouro Comunitário & Transparência`
- **Objetivo:** Prestação de contas automática do fundo DAO.
- **Componentes:**
  - Saldo total por ativo (USDC, DAI, ETH, `$AGT`)
  - Gráfico de fluxo: entradas (5% taxas, 40% expirações) vs saídas (auditorias, grants, emergências)
  - Tabela de alocações aprovadas pela DAO: destino, valor, hash da transação, status
  - Endereços dos contratos de escrow, treasury e oráculos
  - Botão `Exportar Dados` (CSV/JSON) para auditoria independente
- **Interação On-Chain:** `treasuryBalance()`, `getFeeHistory()`, `getAllocationRecords()`
- **Nota UX:** Design limpo e auditável. Evitar jargões excessivos; usar linguagem de prestação de contas tradicional + hash on-chain para verificação.

---

### 8. `08. Wizard de Criação de Campanha`
- **Objetivo:** Fluxo guiado e seguro para deploy do contrato de campanha.
- **Componentes:**
  - Etapas visuais: `1. Dados Básicos` → `2. Metas & Prazos` → `3. Tiers & Recompensas` → `4. Revisão & Deploy`
  - Validação em tempo real: soft cap < hard cap, timestamps futuros, tiers ordenados
  - Simulador de oráculo: mostra conversão USD/BRL projetada
  - Estimativa de gas + botão `Deploy Contrato`
  - Termos de uso + checklist de conformidade (não fraudulento, KYC opcional, etc.)
- **Interação On-Chain:** `CampaignFactory.deploy()`, verificação de `ReentrancyGuard` ativo
- **Nota UX:** Permitir rascunho local antes do deploy. Após deploy, gerar link público imediato + instruções para compartilhamento.

---
## 🛠️ Diretrizes Técnicas & UX para Web3
| Aspecto                 | Recomendação                                                 |
| ----------------------- | ------------------------------------------------------------ |
| **Conexão de Carteira** | Suporte a EIP-6963, fallback para WalletConnect, exibição clara da rede ativa |
| **Transações**          | Modais com estado: `Aguardando Assinatura` → `Confirmando` → `Sucesso/Erro` + link para explorer |
| **Oráculos**            | Exibir preço de referência Chainlink/API3 com timestamp e margem de tolerância |
| **Acessibilidade**      | Contraste WCAG 2.1, tooltips explicativos para termos Web3, suporte a screen readers |
| **Segurança Visual**    | Badges de contrato verificado, alertas para endereços não whitelist, confirmação duplo-clique em saques |
| **Mobile-First**        | Layout responsivo, botões grandes para toque, compressão de imagens NFT, lazy loading |

