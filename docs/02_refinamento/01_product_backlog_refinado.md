# ETAPA 2: BACKLOG DO PRODUTO REFINADO

**ControlCar — Gestão Inteligente de Veículos**  
PUC Minas · Campus Poços de Caldas · Ciência da Computação  
Engenharia de Software I · Professor Luiz Gomes · 2026/2  
Enrico Machado, João Caramori e Murilo Samogin

---

## 1\. Artefatos da Etapa 1

| Artefato | Localização | Propósito |
|---|---|---|
| Visão do Produto | [Visão do produto](../01_descoberta/01_visao_do_produto.md) | Delimita o MVP, o público-alvo e o caráter informativo do índice de manutenção. |
| Personas | [Personas](../01_descoberta/02_personas.md) | Relaciona Marina Duarte ao orçamento familiar, Rafael Nunes ao uso profissional do próprio carro e Helena Reis à organização de dois veículos. |
| Product Backlog (v1) | [Product Backlog inicial](../01_descoberta/03_product_backlog.md) | Define os requisitos funcionais, as prioridades e as regras de negócio que se aplicam às histórias abaixo. |

---

## 2\. BACKLOG DO PRODUTO REFINADO

As histórias estão agrupadas por funcionalidade. As de acesso usam o papel correspondente ao momento da sessão. As demais descrevem decisões das três personas. Aplicam-se a todas as histórias os limites de acesso por titular e veículo, os requisitos não funcionais e as regras RN-01 a RN-09 do backlog inicial.

### 2.1 Legenda de prioridade da tabela

- 🔴 **CRÍTICA** — essencial ao funcionamento do MVP.
- 🟠 **ALTA** — importante para a experiência do usuário ou para o negócio.
- 🟡 **MÉDIA** — acrescenta valor complementar.
- 🟢 **BAIXA** — pode ser implementada se houver tempo no sprint.

### 2.2. Tabela Consolidada

A prioridade refere-se à história. As estimativas são propostas preliminares em pontos relativos da escala de Planning Poker (1, 2, 3, 5, 8 e 13), sujeitas à validação pela equipe.

| ID | Funcionalidade | História de Usuário (Connextra) | Prioridade | Estimativa | Status |
|---|---|---|---|---|---|
| HU-001 | FN-01 | Como uma visitante que possui um veículo, eu quero criar minha conta com e-mail e senha, para que eu possa manter um histórico de gastos e revisões sob meu acesso. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |
| HU-002 | FN-01 | Como um titular de conta, eu quero entrar com minhas credenciais, para que eu possa consultar exclusivamente meus veículos e registros. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |
| HU-003 | FN-01 | Como um titular que esqueceu a senha, eu quero receber no meu e-mail instruções com um token temporário de uso único, para que eu possa recuperar o acesso ao meu histórico. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-004 | FN-01 | Como uma usuária autenticada, eu quero encerrar minha sessão, para que meus registros deixem de estar acessíveis naquele navegador com a sessão encerrada. | 🔴 CRÍTICA | 2 | ⬜ Não iniciado |
| HU-005 | FN-02 | Como uma proprietária de dois carros, eu quero cadastrar cada veículo na minha conta, para que eu possa atribuir os gastos e serviços ao carro correto. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |
| HU-006 | FN-02 | Como uma proprietária de dois carros, eu quero consultar meus veículos e selecionar um deles, para que eu possa abrir o histórico do carro que pretendo usar. | 🔴 CRÍTICA | 2 | ⬜ Não iniciado |
| HU-007 | FN-02 | Como uma proprietária de dois carros, eu quero corrigir os dados de um carro e atualizar a leitura do hodômetro com data e hora, para que eu possa acompanhar os vencimentos pela quilometragem correta. | 🔴 CRÍTICA | 5 | ⬜ Não iniciado |
| HU-008 | FN-02 | Como uma proprietária de veículo, eu quero conferir o veículo e a quantidade de registros afetados antes de confirmar sua exclusão definitiva, para que eu possa decidir se desejo remover todo aquele histórico. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-009 | FN-03 | Como uma proprietária que organiza o orçamento familiar, eu quero lançar uma despesa direta com veículo, data, categoria e valor, para que eu possa incluir o pagamento no orçamento do carro. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |
| HU-010 | FN-03 | Como um motorista de aplicativo, eu quero consultar as despesas do meu carro e a origem de cada valor, para que eu possa conferir quais pagamentos já registrei. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |
| HU-011 | FN-03 | Como uma proprietária que confere seus comprovantes, eu quero corrigir uma despesa direta, para que o histórico e o resumo reflitam o valor efetivamente pago. | 🟠 ALTA | 3 | ⬜ Não iniciado |
| HU-012 | FN-03 | Como uma proprietária que organiza o orçamento, eu quero excluir uma despesa direta lançada por engano, para que o valor deixe de compor os gastos do veículo. | 🟠 ALTA | 2 | ⬜ Não iniciado |
| HU-013 | FN-03 | Como uma proprietária que planeja os gastos do mês, eu quero filtrar despesas por período e categoria e obter o total selecionado, para que eu possa saber quanto do orçamento foi consumido por cada categoria. | 🔴 CRÍTICA | 5 | ⬜ Não iniciado |
| HU-014 | FN-04 | Como um motorista de aplicativo, eu quero registrar data e hora, valor, litros, hodômetro e se completei o tanque do meu carro, para que eu possa relacionar cada pagamento à distância percorrida. | 🟠 ALTA | 3 | ⬜ Não iniciado |
| HU-015 | FN-04 | Como um motorista de aplicativo, eu quero consultar os abastecimentos em ordem de data, para que eu possa localizar o comprovante correspondente a cada parada. | 🟠 ALTA | 2 | ⬜ Não iniciado |
| HU-016 | FN-04 | Como um motorista de aplicativo, eu quero corrigir ou excluir um abastecimento incorreto, para que meus gastos e indicadores voltem a refletir os registros válidos. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-017 | FN-04 | Como um motorista de aplicativo, eu quero confirmar os abastecimentos entre dois tanques cheios consecutivos e consultar o consumo médio, para que eu possa comparar quantos quilômetros percorri por litro em cada intervalo válido. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-018 | FN-04 | Como um motorista de aplicativo, eu quero calcular o gasto total registrado por quilômetro no mesmo intervalo das leituras, para que eu possa estimar quanto custou rodar com meu carro. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-019 | FN-05 | Como uma proprietária que acompanha as revisões, eu quero registrar o serviço realizado, sua quilometragem e o eventual pagamento, vinculando a preventiva atendida, para que eu possa comprovar o gasto e reconhecer a pendência resolvida. | 🔴 CRÍTICA | 5 | ⬜ Não iniciado |
| HU-020 | FN-05 | Como uma proprietária de dois carros, eu quero consultar os serviços realizados no veículo selecionado, para que eu possa verificar em qual carro a última revisão ocorreu. | 🔴 CRÍTICA | 2 | ⬜ Não iniciado |
| HU-021 | FN-05 | Como uma proprietária que confere notas da oficina, eu quero corrigir ou excluir um serviço lançado por engano, para que o gasto e a situação da preventiva vinculada correspondam ao que foi realizado. | 🟠 ALTA | 8 | ⬜ Não iniciado |
| HU-022 | FN-05 | Como uma proprietária de veículo, eu quero programar uma preventiva por data, quilometragem ou ambos, para que eu possa planejar quando providenciar o próximo serviço. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |
| HU-023 | FN-05 | Como uma proprietária de dois carros, eu quero identificar a situação de cada preventiva pelos prazos e leituras do carro selecionado, para que eu possa priorizar os serviços próximos ou atrasados. | 🔴 CRÍTICA | 5 | ⬜ Não iniciado |
| HU-024 | FN-06 | Como uma proprietária que planeja o orçamento familiar, eu quero ver no painel o total gasto com meu carro no período escolhido, para que eu possa conferir o impacto do veículo no orçamento do mês. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |
| HU-025 | FN-06 | Como um motorista de aplicativo, eu quero ver no painel o consumo e o custo por quilômetro com intervalo, unidade e disponibilidade de cada medida, para que eu possa interpretar os valores mesmo quando apenas um deles estiver disponível. | 🟠 ALTA | 3 | ⬜ Não iniciado |
| HU-026 | FN-06 | Como uma proprietária de veículo, eu quero consultar o índice de manutenção de 0 a 100, sua classificação e os registros que o explicam, ou o motivo da indisponibilidade, para que eu possa avaliar a regularidade das preventivas cadastradas. | 🔴 CRÍTICA | 5 | ⬜ Não iniciado |
| HU-027 | FN-06 | Como uma proprietária de dois carros, eu quero ver as preventivas próximas ou atrasadas do veículo mesmo com índice alto ou indisponível, para que eu possa decidir qual serviço providenciar antes de viajar. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |

---

## 2.3. ESPECIFICAÇÃO DETALHADA DAS HISTÓRIAS DE USUÁRIO

<!-- Estrutura do template reservada para preenchimento posterior. -->

### FN-__: [Nome da funcionalidade]

**Valor de Negócio:**

#### HU-___:

**Descrição (Padrão Connextra):**

**Dependências:**

**Estimativa (Planning Poker):**

**Prioridade:**

**Critérios de Aceitação (Formato BDD - Gherkin):**

---

#### **Especificação de Interface para a Funcionalidade (Wireframe):**

**Localização da imagem:**
