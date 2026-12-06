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

A prioridade refere-se à história. A tabela e as fichas adotam a estimativa técnica de trabalho de 106 pontos, na escala relativa de Planning Poker (1, 2, 3, 5, 8 e 13). A seção 3.1 registra a revisão e reserva os campos de votação para a validação coletiva.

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
| HU-014 | FN-04 | Como um motorista de aplicativo, eu quero registrar data e hora, valor, litros, hodômetro e se completei o tanque do meu carro, para que eu possa relacionar cada pagamento à distância percorrida. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-015 | FN-04 | Como um motorista de aplicativo, eu quero consultar os abastecimentos em ordem de data, para que eu possa localizar o comprovante correspondente a cada parada. | 🟠 ALTA | 2 | ⬜ Não iniciado |
| HU-016 | FN-04 | Como um motorista de aplicativo, eu quero corrigir ou excluir um abastecimento incorreto, para que meus gastos e indicadores voltem a refletir os registros válidos. | 🟠 ALTA | 8 | ⬜ Não iniciado |
| HU-017 | FN-04 | Como um motorista de aplicativo, eu quero confirmar os abastecimentos entre dois tanques cheios consecutivos e consultar o consumo médio, para que eu possa comparar quantos quilômetros percorri por litro em cada intervalo válido. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-018 | FN-04 | Como um motorista de aplicativo, eu quero calcular o gasto total registrado por quilômetro no mesmo intervalo das leituras, para que eu possa estimar quanto custou rodar com meu carro. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-019 | FN-05 | Como uma proprietária que acompanha as revisões, eu quero registrar um serviço realizado e consultar o histórico de serviços do carro selecionado, para que eu possa conferir o que foi feito, quanto paguei e qual preventiva foi atendida. | 🔴 CRÍTICA | 5 | ⬜ Não iniciado |
| HU-020 | FN-05 | Como uma proprietária que confere notas da oficina, eu quero editar um serviço realizado, para que o histórico, o valor pago e a situação da preventiva vinculada reflitam a correção. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-021 | FN-05 | Como uma proprietária de veículo, eu quero excluir um serviço lançado por engano, para que seu valor deixe de compor os gastos e a preventiva vinculada seja reavaliada. | 🟠 ALTA | 5 | ⬜ Não iniciado |
| HU-022 | FN-05 | Como uma proprietária de veículo, eu quero programar uma preventiva por data, quilometragem ou ambos, para que eu possa planejar quando providenciar o próximo serviço. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |
| HU-023 | FN-05 | Como uma proprietária de dois carros, eu quero identificar a situação de cada preventiva pelos prazos e leituras do carro selecionado, para que eu possa priorizar os serviços próximos ou atrasados. | 🔴 CRÍTICA | 5 | ⬜ Não iniciado |
| HU-024 | FN-06 | Como uma proprietária que planeja o orçamento familiar, eu quero ver no painel o total gasto com meu carro no período escolhido, para que eu possa conferir o impacto do veículo no orçamento do mês. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |
| HU-025 | FN-06 | Como um motorista de aplicativo, eu quero ver no painel o consumo e o custo por quilômetro com intervalo, unidade e disponibilidade de cada medida, para que eu possa interpretar os valores mesmo quando apenas um deles estiver disponível. | 🟠 ALTA | 3 | ⬜ Não iniciado |
| HU-026 | FN-06 | Como uma proprietária de veículo, eu quero consultar o índice de manutenção de 0 a 100, sua classificação e os registros que o explicam, ou o motivo da indisponibilidade, para que eu possa avaliar a regularidade das preventivas cadastradas. | 🔴 CRÍTICA | 5 | ⬜ Não iniciado |
| HU-027 | FN-06 | Como uma proprietária de dois carros, eu quero ver as preventivas próximas ou atrasadas do veículo mesmo com índice alto ou indisponível, para que eu possa decidir qual serviço providenciar antes de viajar. | 🔴 CRÍTICA | 3 | ⬜ Não iniciado |

---

## 2.3. ESPECIFICAÇÃO DETALHADA DAS HISTÓRIAS DE USUÁRIO

As dependências indicam de onde vêm as capacidades e os dados em uso. Consultas podem ser desenvolvidas com registros de teste antes da entrega dos respectivos cadastros. A autenticação e a verificação do titular aplicam-se a todas as operações protegidas. As estimativas abaixo são a referência técnica adotada para o planejamento. A validação coletiva permanece pendente.

### FN-01 — Cadastro e autenticação de usuários

**Valor de Negócio:** Marina, Rafael e Helena mantêm informações financeiras e veiculares pessoais. O acesso por conta permite que cada titular consulte seu próprio histórico, recupere o acesso e encerre a sessão quando terminar.

#### HU-001 — Cadastrar conta

**Descrição (Padrão Connextra):** Como uma visitante que possui um veículo, eu quero criar minha conta com e-mail e senha, para que eu possa manter um histórico de gastos e revisões sob meu acesso.

**Dependências:** Nenhuma.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Criar uma conta com identificador único. Conferir entradas inválidas e tentativa de reutilizar e-mail já cadastrado.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-001 — Cadastrar conta

  Cenário: HU-001.1 — Criar uma conta
    Dado que o e-mail de Marina ainda não possui conta
    Quando Marina informa esse e-mail e a senha de oito caracteres «abcdefgh» com confirmação idêntica
    Então uma única conta é criada e Marina pode autenticar-se com as credenciais informadas

  Esquema do Cenário: HU-001.2 — Validar os dados de cadastro
    Dado que o formulário corresponde a um e-mail ainda livre
    Quando a visitante envia o cadastro com <entrada>
    Então a conta não é criada e o campo <campo> é identificado para correção

    Exemplos:
      | entrada | campo |
      | e-mail ausente | e-mail |
      | senha ausente | senha |
      | senha de sete caracteres | senha |
      | confirmação ausente | confirmação de senha |
      | confirmação diferente da senha | confirmação de senha |

  Cenário: HU-001.3 — Evitar conta duplicada
    Dado que Marina já possui conta com seu e-mail
    Quando outra visitante tenta cadastrar o mesmo e-mail
    Então nenhuma segunda conta é criada e as credenciais originais continuam válidas
```

#### HU-002 — Autenticar usuário

**Descrição (Padrão Connextra):** Como um titular de conta, eu quero entrar com minhas credenciais, para que eu possa consultar exclusivamente meus veículos e registros.

**Dependências:** Depende de: HU-001.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Verificar credenciais válidas e inválidas, acesso por teclado e acesso apenas à conta autenticada.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-002 — Autenticar usuário

  Cenário: HU-002.1 — Entrar com a conta do titular
    Dado que Rafael possui conta e um veículo A
    Quando informa pelo teclado o e-mail e a senha válidos
    Então a sessão é aberta e Rafael pode consultar A

  Esquema do Cenário: HU-002.2 — Recusar credenciais inválidas
    Dado que existe uma conta com e-mail e senha conhecidos
    Quando o visitante tenta entrar com <credencial>
    Então nenhuma sessão autorizada é aberta

    Exemplos:
      | credencial |
      | senha incorreta para o e-mail cadastrado |
      | e-mail sem cadastro |

  Cenário: HU-002.3 — Restringir a consulta após o login
    Dado que Marina e Rafael possuem respectivamente A e B
    Quando Marina entra e solicita diretamente o histórico de B
    Então a consulta é recusada e nenhum registro de B é exibido
```

#### HU-003 — Recuperar senha

**Descrição (Padrão Connextra):** Como um titular que esqueceu a senha, eu quero receber no meu e-mail instruções com um token temporário de uso único, para que eu possa recuperar o acesso ao meu histórico.

**Dependências:** Depende de: HU-001.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Para e-mail conhecido, enviar instruções com token de uso único. Comparar a resposta genérica para e-mail desconhecido. Verificar nova senha segundo a regra do cadastro, token válido antes de 30 minutos, expirado a partir desse limite e já utilizado.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-003 — Recuperar senha

  Cenário: HU-003.1 — Solicitar instruções sem expor cadastros
    Dado que apenas um dos dois endereços consultados pertence a uma conta
    Quando é solicitada recuperação para cada endereço
    Então a mensagem exibida é idêntica nas duas solicitações e somente o endereço cadastrado recebe as instruções

  Esquema do Cenário: HU-003.2 — Respeitar validade e uso único
    Dado que um token emitido às 10h está <uso>
    Quando o titular envia a nova senha «abcdefgh», com confirmação idêntica, às <hora>
    Então a redefinição é <resultado>

    Exemplos:
      | uso | hora | resultado |
      | sem uso | 10h29 | aceita e o token é consumido |
      | sem uso | 10h30 | recusada e a senha anterior continua válida |
      | já utilizado | 10h10 | recusada e a senha vigente continua válida |

  Esquema do Cenário: HU-003.3 — Aplicar a regra de senha do cadastro
    Dado que o titular possui token válido ainda não usado
    Quando envia a redefinição com <entrada>
    Então a troca é recusada e as credenciais anteriores continuam válidas

    Exemplos:
      | entrada |
      | senha ausente |
      | senha de sete caracteres |
      | confirmação ausente |
      | confirmação diferente da senha |
```

#### HU-004 — Encerrar sessão

**Descrição (Padrão Connextra):** Como uma usuária autenticada, eu quero encerrar minha sessão, para que meus registros deixem de estar acessíveis naquele navegador com a sessão encerrada.

**Dependências:** Depende de: HU-002.

**Estimativa (Planning Poker):** 2 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Encerrar a sessão e verificar se o acesso posterior a recursos protegidos exige nova autenticação, inclusive ao retornar a uma página já visitada.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-004 — Encerrar sessão

  Cenário: HU-004.1 — Sair da conta atual
    Dado que Marina está autenticada
    Quando seleciona encerrar sessão
    Então a sessão é encerrada e o acesso à conta passa a exigir autenticação

  Cenário: HU-004.2 — Bloquear nova consulta com a sessão encerrada
    Dado que o titular encerrou a sessão que permitia consultar A
    Quando solicita novamente o histórico de A com a sessão anterior
    Então a consulta exige nova autenticação e não devolve o histórico

  Cenário: HU-004.3 — Autenticar novamente após sair
    Dado que Rafael encerrou sua sessão
    Quando entra novamente com suas credenciais válidas
    Então pode consultar os registros de sua conta na nova sessão
```

#### **Especificação de Interface para a Funcionalidade (Wireframe):**

**Entrar** — HU-002, HU-004

![Wireframe — Entrar](./img/wireframe-fn01-login.png)

**Criar conta** — HU-001

![Wireframe — Criar conta](./img/wireframe-fn01-cadastro.png)

**Recuperar acesso** — HU-003

![Wireframe — Recuperar acesso](./img/wireframe-fn01-recuperacao.png)

### FN-02 — Gerenciamento de veículos

**Valor de Negócio:** Helena precisa distinguir dois carros com gastos e revisões diferentes. Identificar o veículo e manter sua quilometragem permite interpretar o histórico correto antes de decidir qual carro usar.

#### HU-005 — Cadastrar veículo

**Descrição (Padrão Connextra):** Como uma proprietária de dois carros, eu quero cadastrar cada veículo na minha conta, para que eu possa atribuir os gastos e serviços ao carro correto.

**Dependências:** Depende de: HU-002.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Cadastrar na conta correta. Verificar dados inválidos e a leitura inicial obrigatória e não negativa. O novo veículo deve ficar disponível somente ao titular.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-005 — Cadastrar veículo

  Esquema do Cenário: HU-005.1 — Cadastrar carro com leitura inicial
    Dado que Helena está autenticada e ainda não cadastrou A
    Quando às 10h de 05/12 cadastra um Ford Ka de 2020, sem placa, com 0 km e <referencia>
    Então o veículo aparece uma vez e a leitura inicial de 0 km fica associada a <instante>

    Exemplos:
      | referencia | instante |
      | sem informar outro instante | 05/12 às 10h |
      | leitura válida informada em 04/12 às 17h | 04/12 às 17h |

  Esquema do Cenário: HU-005.2 — Validar o cadastro do veículo
    Dado que Helena está preenchendo o primeiro cadastro de veículo
    Quando envia <entrada>
    Então o cadastro é recusado e a lista continua vazia

    Exemplos:
      | entrada |
      | somente marca em branco |
      | somente modelo em branco |
      | somente ano de fabricação em branco |
      | somente quilometragem inicial em branco |
      | dados cadastrais válidos com leitura inicial de −1 km |

  Cenário: HU-005.3 — Restringir a titularidade do cadastro
    Dado que Helena e Marina têm contas distintas
    Quando Helena cadastra A em sua conta
    Então A aparece para Helena e a consulta de Marina a A é recusada
```

#### HU-006 — Consultar veículos cadastrados

**Descrição (Padrão Connextra):** Como uma proprietária de dois carros, eu quero consultar meus veículos e selecionar um deles, para que eu possa abrir o histórico do carro que pretendo usar.

**Dependências:** Depende de: HU-005.

**Estimativa (Planning Poker):** 2 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Listar os carros da conta, tratar a lista vazia e selecionar o carro cujo histórico será consultado. Conferir o resultado com duas contas.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-006 — Consultar veículos cadastrados

  Cenário: HU-006.1 — Selecionar o histórico entre dois carros
    Dado que Helena possui A com um serviço e B sem serviços
    Quando seleciona A e depois B na lista
    Então a consulta de A mostra um serviço e a de B mostra histórico vazio

  Cenário: HU-006.2 — Consultar conta sem veículos
    Dado que Marina tem uma conta sem carros cadastrados
    Quando abre a lista de veículos
    Então a lista contém zero veículos e nenhum carro fica selecionado

  Cenário: HU-006.3 — Listar somente os veículos da conta
    Dado que Helena possui A e B e Rafael possui C
    Quando Rafael consulta seus veículos
    Então a lista contém apenas C
```

#### HU-007 — Atualizar dados e quilometragem do veículo

**Descrição (Padrão Connextra):** Como uma proprietária de dois carros, eu quero corrigir os dados de um carro e atualizar a leitura do hodômetro com data e hora, para que eu possa acompanhar os vencimentos pela quilometragem correta.

**Dependências:** Depende de: HU-005.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Verificar separadamente a edição cadastral sem mudança de leitura e a atualização do hodômetro. Aceitar leitura igual compatível e retroativa entre as vizinhas. Recusar leitura negativa, regressão cronológica ou valores diferentes no mesmo instante. A leitura mais recente determina o hodômetro atual.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-007 — Atualizar dados e quilometragem do veículo

  Cenário: HU-007.1 — Corrigir o modelo sem alterar o hodômetro
    Dado que o carro de Helena está cadastrado como Fiesta SE e tem uma única leitura de 50.000 km
    Quando Helena corrige o modelo para Fiesta Titanium sem registrar uma leitura
    Então o cadastro apresenta Fiesta Titanium e o histórico conserva apenas a leitura original de 50.000 km

  Esquema do Cenário: HU-007.2 — Inserir leitura entre duas leituras conhecidas
    Dado que A possui 100 km às 10h e 200 km às 12h do mesmo dia
    Quando Helena informa <km> km às <hora>
    Então a leitura é <resultado> e o hodômetro atual permanece em 200 km

    Exemplos:
      | km | hora | resultado |
      | 100 | 11h | aceita |
      | 150 | 11h | aceita |
      | 201 | 11h | recusada |
      | 101 | 10h | recusada |
      | −1 | 11h | recusada |

  Cenário: HU-007.3 — Atualizar a leitura mais recente
    Dado que a última leitura de A é de 200 km às 12h
    Quando Helena registra 220 km às 13h do mesmo dia
    Então a quilometragem atual passa a 220 km

  Cenário: HU-007.4 — Recusar edição por outro titular
    Dado que A pertence a Helena e registra 200 km
    Quando Marina solicita alterar sua leitura para 300 km
    Então a edição é recusada e Helena continua vendo 200 km
```

#### HU-008 — Excluir veículo

**Descrição (Padrão Connextra):** Como uma proprietária de veículo, eu quero conferir o veículo e a quantidade de registros afetados antes de confirmar sua exclusão definitiva, para que eu possa decidir se desejo remover todo aquele histórico.

**Dependências:** Depende de: HU-005.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Exibir identificação, quantidade de registros e irreversibilidade. Verificar cancelamento, confirmação, tentativa por outro titular e falha durante a remoção. O resultado deve ser integral e preservar os demais veículos.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-008 — Excluir veículo

  Cenário: HU-008.1 — Confirmar remoção integral
    Dado que Helena possui A com apenas uma despesa de R$ 40 e B com uma despesa de R$ 20
    E a prévia de exclusão identifica A, informa uma despesa afetada e avisa que a remoção é irreversível
    Quando Helena confirma explicitamente a exclusão de A
    Então A e sua despesa são removidos definitivamente e B conserva sua despesa de R$ 20

  Cenário: HU-008.2 — Cancelar a remoção
    Dado que A possui um serviço pago de R$ 80 e a confirmação de exclusão está aberta
    Quando Helena cancela
    Então A continua disponível com o serviço e o total de R$ 80

  Cenário: HU-008.3 — Preservar o conjunto após falha
    Dado que A possui uma despesa de R$ 50 e um serviço sem desembolso
    Quando ocorre uma falha durante a exclusão confirmada de A
    Então A, a despesa e o serviço continuam consultáveis e o total permanece R$ 50

  Cenário: HU-008.4 — Impedir remoção por outra conta
    Dado que A pertence a Helena
    Quando Rafael solicita diretamente a exclusão de A
    Então a operação é recusada e A permanece na conta de Helena
```

#### **Especificação de Interface para a Funcionalidade (Wireframe):**

**Meus veículos** — HU-004, HU-005, HU-006, HU-007, HU-008

![Wireframe — Meus veículos](./img/wireframe-fn02-veiculos.png)

**Cadastrar ou editar veículo** — HU-005, HU-007

![Wireframe — Cadastrar ou editar veículo](./img/wireframe-fn02-formulario-veiculo.png)

**Excluir veículo** — HU-008

![Wireframe — Excluir veículo](./img/wireframe-fn02-exclusao-veiculo.png)

**Meus veículos · mobile** — HU-005, HU-006

![Wireframe — Meus veículos em 360 px](./img/wireframe-mobile-veiculos.png)

### FN-03 — Controle de despesas

**Valor de Negócio:** Marina reúne pagamentos antes dispersos para apurar quanto gastou no mês. A identificação da origem permite conferir o orçamento e corrigir lançamentos sem duplicar combustível ou serviços.

#### HU-009 — Registrar despesa direta

**Descrição (Padrão Connextra):** Como uma proprietária que organiza o orçamento familiar, eu quero lançar uma despesa direta com veículo, data, categoria e valor, para que eu possa incluir o pagamento no orçamento do carro.

**Dependências:** Depende de: HU-005.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Registrar data e hora, categoria e valor positivo no carro escolhido. Recusar categoria reservada a combustível ou serviço pago e valor inválido. Conferir entrada por teclado.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-009 — Registrar despesa direta

  Cenário: HU-009.1 — Lançar gasto no carro selecionado
    Dado que A totaliza R$ 20 e B totaliza R$ 10
    Quando Marina registra em A estacionamento de R$ 30 com data e hora
    Então A totaliza R$ 50 e B continua com R$ 10

  Esquema do Cenário: HU-009.2 — Recusar desembolso inválido
    Dado que A totaliza R$ 20
    Quando Marina informa <valor> para estacionamento
    Então o campo valor é indicado como inválido, os demais dados válidos são preservados e o total continua R$ 20

    Exemplos:
      | valor |
      | R$ 0,00 |
      | −R$ 1,00 |

  Esquema do Cenário: HU-009.3 — Reservar as categorias de origem
    Dado que A tem histórico vazio
    Quando Marina tenta lançar uma despesa direta de R$ 70 na categoria <categoria>
    Então nenhum lançamento é criado e o total de A permanece zero

    Exemplos:
      | categoria |
      | combustível |
      | serviço pago |
```

#### HU-010 — Consultar histórico de despesas

**Descrição (Padrão Connextra):** Como um motorista de aplicativo, eu quero consultar as despesas do meu carro e a origem de cada valor, para que eu possa conferir quais pagamentos já registrei.

**Dependências:** Depende de: HU-005. Condicionalmente, HU-009 para despesas diretas, HU-014 para abastecimentos e HU-019 para serviços pagos.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Identificar a origem de cada pagamento, consultar histórico vazio e conferir isolamento. Avaliar a meta do histórico financeiro nas condições de RNF-005.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-010 — Consultar histórico de despesas

  Cenário: HU-010.1 — Identificar três origens
    Dado que A tem estacionamento de R$ 10, abastecimento de R$ 40 e serviço pago de R$ 50
    Quando Marina consulta o histórico de A
    Então vê três lançamentos com suas respectivas origens e total de R$ 100

  Cenário: HU-010.2 — Consultar histórico vazio
    Dado que A não possui despesas e B possui uma despesa de R$ 50
    Quando Marina consulta A
    Então o histórico está vazio e o total é R$ 0,00

  Cenário: HU-010.3 — Isolar a consulta financeira
    Dado que B pertence a Rafael e tem despesa de R$ 50
    Quando Marina solicita diretamente o histórico de B
    Então nenhum lançamento ou total de B é revelado
```

#### HU-011 — Editar despesa direta

**Descrição (Padrão Connextra):** Como uma proprietária que confere seus comprovantes, eu quero corrigir uma despesa direta, para que o histórico e o resumo reflitam o valor efetivamente pago.

**Dependências:** Depende de: HU-009.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Corrigir o valor no mesmo registro e reconciliar histórico e total. Recusar valor inválido e impedir edição direta de gasto derivado ou pertencente a outro titular.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-011 — Editar despesa direta

  Cenário: HU-011.1 — Corrigir a mesma despesa
    Dado que A tem despesas diretas de R$ 10 e R$ 40
    Quando Marina corrige de R$ 10 para R$ 15 o primeiro lançamento
    Então o histórico contém dois lançamentos e o total passa de R$ 50 para R$ 55

  Cenário: HU-011.2 — Recusar correção inválida
    Dado que A tem um lançamento direto de R$ 15
    Quando Marina tenta alterar o valor para zero
    Então o valor é recusado e o lançamento e o total permanecem em R$ 15

  Esquema do Cenário: HU-011.3 — Proteger a origem de um gasto derivado
    Dado que A contém um gasto de <origem> de R$ 60
    Quando Marina tenta editar esse valor pelo controle de despesas diretas
    Então a alteração é recusada e o valor de origem e o total continuam em R$ 60

    Exemplos:
      | origem |
      | abastecimento |
      | manutenção paga |
```

#### HU-012 — Excluir despesa direta

**Descrição (Padrão Connextra):** Como uma proprietária que organiza o orçamento, eu quero excluir uma despesa direta lançada por engano, para que o valor deixe de compor os gastos do veículo.

**Dependências:** Depende de: HU-009.

**Estimativa (Planning Poker):** 2 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Retirar o lançamento próprio e sua contribuição do total. Preservar os demais lançamentos e impedir exclusão direta de valor originado em abastecimento ou manutenção.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-012 — Excluir despesa direta

  Cenário: HU-012.1 — Retirar um lançamento direto
    Dado que A tem estacionamento de R$ 20 e pedágio de R$ 30
    Quando Marina exclui o estacionamento
    Então apenas o pedágio permanece e o total cai de R$ 50 para R$ 30

  Esquema do Cenário: HU-012.2 — Impedir exclusão fora da origem
    Dado que A contém apenas um gasto de <origem> de R$ 60
    Quando Marina solicita sua exclusão como despesa direta
    Então o gasto e sua origem permanecem e o total continua em R$ 60

    Exemplos:
      | origem |
      | abastecimento |
      | serviço pago |

  Cenário: HU-012.3 — Preservar a despesa de outra conta
    Dado que Rafael possui despesa direta de R$ 40 em B
    Quando Marina solicita diretamente excluir essa despesa
    Então a exclusão é recusada e Rafael continua vendo R$ 40
```

#### HU-013 — Consolidar e filtrar despesas

**Descrição (Padrão Connextra):** Como uma proprietária que planeja os gastos do mês, eu quero filtrar despesas por período e categoria e obter o total selecionado, para que eu possa saber quanto do orçamento foi consumido por cada categoria.

**Dependências:** Depende de: HU-010.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Aplicar período e categoria isoladamente e em conjunto. Verificar seleção vazia e soma dos pagamentos distintos, incluindo os originados em outros históricos.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-013 — Consolidar e filtrar despesas

  Esquema do Cenário: HU-013.1 — Filtrar e somar a seleção
    Dado que A tem pedágios de R$ 10 em maio e R$ 20 em junho e estacionamento de R$ 30 em junho
    Quando Marina aplica <filtro>
    Então o total selecionado é <total>

    Exemplos:
      | filtro | total |
      | apenas junho | R$ 50 |
      | apenas pedágio | R$ 30 |
      | junho e pedágio | R$ 20 |

  Cenário: HU-013.2 — Consolidar pagamentos sem duplicar
    Dado que em junho A tem combustível de R$ 80, serviço pago de R$ 100 e preventiva apenas programada
    Quando Marina consolida junho para A
    Então o total é R$ 180 em dois lançamentos

  Cenário: HU-013.3 — Tratar seleção sem resultados
    Dado que em junho A só tem um pedágio de R$ 20
    Quando Marina filtra junho e estacionamento
    Então nenhum lançamento é selecionado e o total é R$ 0,00
```

#### **Especificação de Interface para a Funcionalidade (Wireframe):**

**Histórico de despesas** — HU-009, HU-010, HU-011, HU-012, HU-013

![Wireframe — Histórico de despesas](./img/wireframe-fn03-despesas.png)

**Registrar ou editar despesa** — HU-009, HU-011

![Wireframe — Registrar ou editar despesa](./img/wireframe-fn03-formulario-despesa.png)

**Excluir despesa direta** — HU-012

![Wireframe — Excluir despesa direta](./img/wireframe-fn03-exclusao-despesa.png)

### FN-04 — Controle de abastecimentos

**Valor de Negócio:** Para Rafael, o preço de um abastecimento isolado explica pouco sobre o custo de trabalhar com o carro. O histórico permite relacionar litros, desembolsos e distância em intervalos comparáveis.

#### HU-014 — Registrar abastecimento

**Descrição (Padrão Connextra):** Como um motorista de aplicativo, eu quero registrar data e hora, valor, litros, hodômetro e se completei o tanque do meu carro, para que eu possa relacionar cada pagamento à distância percorrida.

**Dependências:** Depende de: HU-005.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Registrar data e hora, valor, litros, leitura e tanque cheio ou parcial. Validar volume e valor positivos e ordem do hodômetro. Conferir que uma falha preserve a coerência entre o abastecimento e seu único lançamento financeiro.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-014 — Registrar abastecimento

  Esquema do Cenário: HU-014.1 — Registrar a parada uma única vez
    Dado que A totaliza R$ 10 e tem última leitura de 900 km
    Quando Rafael registra às 09h de 05/12 um abastecimento <tipo> de 10 L por R$ 60 aos 1.000 km
    Então o histórico mostra data, hora, leitura, volume e marcação <tipo> e o total passa a R$ 70 com uma única contribuição de R$ 60

    Exemplos:
      | tipo |
      | cheio |
      | parcial |

  Esquema do Cenário: HU-014.2 — Validar volume e preço
    Dado que o veículo não tem gastos registrados
    Quando Rafael informa <litros> L e R$ <valor> com leitura válida
    Então o abastecimento é recusado e o histórico financeiro permanece vazio

    Exemplos:
      | litros | valor |
      | 0 | 60 |
      | 10 | 0 |
      | −1 | 60 |

  Esquema do Cenário: HU-014.3 — Respeitar a sequência cronológica
    Dado que A tem leituras de 900 km às 09h e 1.000 km às 11h
    Quando Rafael lança retroativamente um abastecimento às 10h com <km> km
    Então o registro é <resultado> e a leitura atual continua em 1.000 km

    Exemplos:
      | km | resultado |
      | 950 | aceito |
      | 1001 | recusado |
      | 899 | recusado |

  Cenário: HU-014.4 — Manter os históricos após falha
    Dado que A tem um abastecimento de R$ 60 e total de R$ 60
    Quando a gravação de outro abastecimento de R$ 30 falha antes da conclusão
    Então continua existindo um abastecimento e o total permanece R$ 60
```

#### HU-015 — Consultar histórico de abastecimentos

**Descrição (Padrão Connextra):** Como um motorista de aplicativo, eu quero consultar os abastecimentos em ordem de data, para que eu possa localizar o comprovante correspondente a cada parada.

**Dependências:** Depende de: HU-005. Condicionalmente, HU-014 para histórico preenchido.

**Estimativa (Planning Poker):** 2 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Conferir consulta vazia e com diversos abastecimentos em ordem de data do carro selecionado, inclusive quando outro veículo tem registros no mesmo período.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-015 — Consultar histórico de abastecimentos

  Cenário: HU-015.1 — Ordenar pelo instante do abastecimento
    Dado que Rafael registrou em A primeiro uma parada das 12h e depois outra das 08h do mesmo dia
    Quando consulta o histórico em ordem cronológica crescente
    Então vê a parada das 08h antes da parada das 12h

  Cenário: HU-015.2 — Consultar veículo sem abastecimentos
    Dado que A está sem registros e B tem uma parada às 09h
    Quando Rafael consulta A
    Então a lista de A tem zero abastecimentos

  Cenário: HU-015.3 — Proteger paradas de outra conta
    Dado que Helena possui um abastecimento em B
    Quando Rafael solicita diretamente as paradas de B
    Então a consulta é recusada e a parada de Helena não é exibida
```

#### HU-016 — Corrigir ou excluir abastecimento

**Descrição (Padrão Connextra):** Como um motorista de aplicativo, eu quero corrigir ou excluir um abastecimento incorreto, para que meus gastos e indicadores voltem a refletir os registros válidos.

**Dependências:** Depende de: HU-014.

**Estimativa (Planning Poker):** 8 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Edição: corrigir o registro, preservar a sequência de leituras e atualizar o mesmo desembolso. Exclusão: remover registro e contribuição financeira. Em ambos os casos, recalcular os indicadores afetados ou indicar indisponibilidade se faltar uma fronteira.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-016 — Corrigir ou excluir abastecimento

  Cenário: HU-016.1 — Corrigir litros e valor na origem
    Dado que há dois tanques cheios a 100 e 200 km com intervalo confirmado, 10 L finais e único gasto do intervalo de R$ 60
    Quando Rafael corrige o fechamento para 8 L e R$ 48 e confirma a completude do intervalo corrigido
    Então o mesmo pagamento passa a R$ 48, o consumo passa de 10 para 12,5 km/L e o custo passa de R$ 0,60 para R$ 0,48 por km

  Cenário: HU-016.2 — Excluir um abastecimento intermediário
    Dado que entre tanques cheios a 100 e 200 km há uma parada parcial indevida de 5 L por R$ 30 e fechamento de 10 L por R$ 60
    Quando Rafael exclui a parada indevida e confirma a completude dos registros restantes
    Então o total do intervalo cai de R$ 90 para R$ 60, o consumo é 10 km/L e o custo é R$ 0,60/km

  Cenário: HU-016.3 — Preservar dados diante de falha
    Dado que A tem um abastecimento de R$ 60 aos 100 km
    Quando a exclusão desse registro falha antes da conclusão
    Então o registro, a leitura de 100 km e o lançamento de R$ 60 permanecem disponíveis

  Cenário: HU-016.4 — Impedir edição cronologicamente incompatível
    Dado que a leitura de abastecimento de 100 km às 10h precede uma leitura de 120 km às 11h
    Quando Rafael tenta alterar a primeira para 130 km
    Então a correção é recusada e ambas as leituras originais são preservadas
```

#### HU-017 — Calcular consumo médio de combustível

**Descrição (Padrão Connextra):** Como um motorista de aplicativo, eu quero confirmar os abastecimentos entre dois tanques cheios consecutivos e consultar o consumo médio, para que eu possa comparar quantos quilômetros percorri por litro em cada intervalo válido.

**Dependências:** Depende de: HU-014.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Entre tanques cheios consecutivos, excluir os litros iniciais, incluir os intermediários e finais e dividir a distância pelo volume. Exigir confirmação de completude, distância e volume positivos. Sem os dados necessários, indicar indisponibilidade.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-017 — Calcular consumo médio de combustível

  Cenário: HU-017.1 — Calcular entre cheios consecutivos
    Dado que A tem tanque cheio aos 10.000 km com 45 L, parada parcial de 10 L e próximo tanque cheio aos 10.400 km com 30 L
    Quando Rafael confirma todos os registros e consulta esse intervalo
    Então o cálculo usa 400 km e 40 L e apresenta 10 km/L, excluindo os 45 L da abertura

  Cenário: HU-017.2 — Exigir confirmação de completude
    Dado que há dois cheios consecutivos, distância de 400 km e reposição de 40 L
    Quando Rafael consulta o intervalo sem confirmar todos os abastecimentos
    Então o consumo está indisponível

  Esquema do Cenário: HU-017.3 — Recusar intervalo sem base de cálculo
    Dado que para o carro selecionado o intervalo apresenta <condicao>
    Quando Rafael consulta o consumo
    Então a medida fica indisponível, sem apresentar valor numérico

    Exemplos:
      | condicao |
      | apenas um tanque cheio |
      | distância de zero entre dois cheios |
      | volume total desconhecido entre os cheios |
```

#### HU-018 — Calcular custo por quilômetro

**Descrição (Padrão Connextra):** Como um motorista de aplicativo, eu quero calcular o gasto total registrado por quilômetro no mesmo intervalo das leituras, para que eu possa estimar quanto custou rodar com meu carro.

**Dependências:** Depende de: HU-013. Condicionalmente, HU-007 ou HU-014 ou HU-019 conforme a origem das leituras de fronteira.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Somar pagamentos do carro após a abertura e até o fechamento inclusive e dividir pela distância entre as mesmas fronteiras. Conferir duas casas decimais, distância desconhecida ou não positiva e independência da confirmação exigida para km/L.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-018 — Calcular custo por quilômetro

  Cenário: HU-018.1 — Usar as fronteiras do custo
    Dado que A tem 10.000 km às 08h e 10.400 km às 18h, R$ 120 às 08h, R$ 240 depois das 08h e serviço de R$ 60 às 18h
    Quando Rafael consulta o custo nesse intervalo
    Então somente R$ 300 entram no numerador e o custo registrado é R$ 0,75/km, com duas casas decimais

  Cenário: HU-018.2 — Apurar custo sem confirmação de consumo
    Dado que A tem leituras a 100 e 200 km, R$ 50 registrados entre elas e nenhuma confirmação de abastecimentos
    Quando Rafael consulta as medidas
    Então o custo é R$ 0,50/km e o consumo fica indisponível

  Esquema do Cenário: HU-018.3 — Recusar distância sem base para divisão
    Dado que o intervalo tem despesas de R$ 50 e <leituras>
    Quando Rafael consulta o custo por quilômetro
    Então o custo é apresentado como indisponível

    Exemplos:
      | leituras |
      | leituras inicial e final de 100 km |
      | leitura de fechamento ausente |
```

#### **Especificação de Interface para a Funcionalidade (Wireframe):**

**Histórico de abastecimentos** — HU-014, HU-015, HU-016

![Wireframe — Histórico de abastecimentos](./img/wireframe-fn04-abastecimentos.png)

**Registrar ou editar abastecimento** — HU-014, HU-016

![Wireframe — Registrar ou editar abastecimento](./img/wireframe-fn04-formulario-abastecimento.png)

**Indicadores de utilização** — HU-017, HU-018

![Wireframe — Indicadores de utilização](./img/wireframe-fn04-indicadores.png)

**Novo abastecimento · mobile** — HU-014

![Wireframe — Novo abastecimento em 360 px](./img/wireframe-mobile-abastecimento.png)

### FN-05 — Controle de manutenções

**Valor de Negócio:** Marina precisa saber o que pagou à oficina e Helena precisa saber em qual carro o serviço foi feito. Consultar o histórico e programar a próxima revisão ajuda ambas a distinguir o gasto realizado da manutenção que ainda exige atenção.

#### HU-019 — Registrar e consultar manutenções realizadas

**Descrição (Padrão Connextra):** Como uma proprietária que acompanha as revisões, eu quero registrar um serviço realizado e consultar o histórico de serviços do carro selecionado, para que eu possa conferir o que foi feito, quanto paguei e qual preventiva foi atendida.

**Dependências:** Depende de: HU-005. Condicionalmente, HU-022 quando houver preventiva atendida.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Registrar serviço com data, quilometragem, valor opcional e vínculo quando aplicável. Serviço pago gera um desembolso; serviço sem custo não gera despesa. Consultar em outro acesso todo o histórico do veículo, inclusive serviços anteriores, e tratar histórico vazio.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-019 — Registrar e consultar manutenções realizadas

  Esquema do Cenário: HU-019.1 — Registrar serviço e consultar o histórico completo
    Dado que A possui uma inspeção anterior sem custo, um pedágio de R$ 20 e uma preventiva ativa de troca de óleo
    Quando Marina registra em A a troca de óleo com <pagamento>, data, hora, leitura válida e vínculo com a preventiva correspondente
    Então a preventiva fica concluída e, em outro acesso, o histórico de A apresenta a inspeção e a troca de óleo
    E o histórico financeiro contém <lancamentos> e o total passa a <total>

    Exemplos:
      | pagamento | lancamentos | total |
      | valor de R$ 80 | o pedágio e um único pagamento de R$ 80 | R$ 100 |
      | campo de valor pago em branco | apenas o pedágio original | R$ 20 |

  Cenário: HU-019.2 — Consultar um histórico sem serviços
    Dado que A tem uma preventiva programada e nenhum serviço realizado
    Quando Helena consulta os serviços realizados em A
    Então o histórico está vazio e o total financeiro é zero

  Esquema do Cenário: HU-019.3 — Impedir conclusão por vínculo inválido
    Dado que uma preventiva ativa de troca de óleo pertence a Marina e ao carro A
    Quando é solicitada a conclusão usando <servico>
    Então o vínculo é recusado e a preventiva permanece ativa

    Exemplos:
      | servico |
      | identificador de serviço inexistente |
      | serviço de outro titular |
      | troca de óleo do carro B da mesma titular |
      | troca de pneus de A que não atende à preventiva |
```

#### HU-020 — Editar manutenção realizada

**Descrição (Padrão Connextra):** Como uma proprietária que confere notas da oficina, eu quero editar um serviço realizado, para que o histórico, o valor pago e a situação da preventiva vinculada reflitam a correção.

**Dependências:** Depende de: HU-019. Condicionalmente, HU-022 se houver vínculo.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Corrigir um serviço existente mantendo sua identidade. Alterar o mesmo lançamento financeiro, conferir leitura retroativa e reavaliar a preventiva vinculada com os registros remanescentes. Verificar que uma edição inválida preserve o histórico. Com outro serviço válido, a preventiva continua concluída. Sem vínculo válido, volta a ativa com os prazos originais e é reclassificada pelos valores atuais. Uma preventiva cancelada permanece cancelada.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-020 — Editar manutenção realizada

  Cenário: HU-020.1 — Corrigir somente o pagamento
    Dado que A tem um serviço de R$ 80 que concluiu sua única preventiva e total financeiro de R$ 80
    Quando Marina corrige exclusivamente o valor do serviço para R$ 95
    Então o mesmo serviço consta uma vez, o total sobe a R$ 95 e a preventiva permanece concluída

  Esquema do Cenário: HU-020.2 — Reavaliar após invalidar o vínculo
    Dado que a preventiva de óleo P venceu ontem e está concluída por um serviço registrado como troca de óleo; há <outros> outros serviços válidos para P
    Quando Marina corrige o serviço para troca de pneus, que não atende P
    Então P fica <estado> e a data original de vencimento é preservada

    Exemplos:
      | outros | estado |
      | 0 | ativa e atrasada |
      | 1 | concluída |

  Cenário: HU-020.3 — Recusar correção que quebra a sequência
    Dado que o serviço de R$ 80 às 10h registra 100 km, há leitura de 110 km às 11h e a preventiva está concluída
    Quando Marina tenta corrigir o serviço para 120 km e R$ 95
    Então a alteração é recusada, permanecem os 100 km e os R$ 80 e a preventiva continua concluída

  Cenário: HU-020.4 — Preservar estado integral se a edição falhar
    Dado que o serviço pago de R$ 80 aos 100 km é o único vínculo válido e o painel não lista a preventiva concluída
    Quando falha a operação que alteraria o valor, a leitura e o vínculo desse serviço
    Então o serviço e o lançamento permanecem em R$ 80, a leitura permanece em 100 km e a preventiva continua concluída e fora da lista
```

#### HU-021 — Excluir manutenção realizada

**Descrição (Padrão Connextra):** Como uma proprietária de veículo, eu quero excluir um serviço lançado por engano, para que seu valor deixe de compor os gastos e a preventiva vinculada seja reavaliada.

**Dependências:** Depende de: HU-019. Condicionalmente, HU-022 se houver vínculo.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Excluir o serviço próprio e retirar sua contribuição financeira sem órfãos. Preservar outros serviços e reavaliar eventual preventiva vinculada. Comparar os casos com e sem outro serviço associado. Com outro serviço válido, a preventiva continua concluída. Sem vínculo válido, volta a ativa com os prazos originais e é reclassificada pelos valores atuais. Uma preventiva cancelada permanece cancelada.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-021 — Excluir manutenção realizada

  Cenário: HU-021.1 — Reabrir e recalcular após excluir o último vínculo
    Dado que P é a única preventiva, venceu ontem aos 1.000 km e foi concluída pelo único serviço de R$ 80 aos 990 km; há uma leitura posterior de 1.010 km
    Quando Marina exclui esse serviço
    Então o serviço, sua leitura de 990 km e seu pagamento saem dos históricos
    E P volta a ativa com os prazos originais, aparece atrasada no painel e seu índice é 0

  Esquema do Cenário: HU-021.2 — Conservar a conclusão ou o cancelamento
    Dado que um serviço de R$ 80 vinculado a P é o único desembolso, P está <anterior> e há <outros> outros serviços válidos sem custo que a atendem
    Quando Marina exclui o serviço pago
    Então o total passa a zero e P continua <anterior>, fora da lista de pendências

    Exemplos:
      | anterior | outros |
      | concluída | 1 |
      | cancelada | 0 |

  Cenário: HU-021.3 — Preservar os registros após falha
    Dado que P está concluída por seu único serviço de R$ 80 aos 990 km
    Quando a operação de exclusão desse serviço falha
    Então continuam disponíveis serviço, pagamento, leitura e vínculo
    E P continua concluída e o painel conserva seu estado anterior

  Cenário: HU-021.4 — Impedir exclusão por outra conta
    Dado que o serviço de Helena em B custa R$ 80 e conclui a preventiva P
    Quando Marina solicita diretamente excluir esse serviço
    Então a exclusão é recusada, o total de B permanece R$ 80 e P continua concluída
```

#### HU-022 — Programar manutenção preventiva

**Descrição (Padrão Connextra):** Como uma proprietária de veículo, eu quero programar uma preventiva por data, quilometragem ou ambos, para que eu possa planejar quando providenciar o próximo serviço.

**Dependências:** Depende de: HU-005.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Registrar o prazo escolhido pelo titular por data, quilometragem ou ambos. Exigir ao menos um critério e conferir que a programação não acrescente uma despesa.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-022 — Programar manutenção preventiva

  Esquema do Cenário: HU-022.1 — Programar pelos critérios escolhidos
    Dado que A está a 1.000 km em 05/12 e tem total financeiro zero
    Quando Marina programa revisão com <criterio>
    Então a preventiva fica ativa com <criterio> e o total financeiro continua zero

    Exemplos:
      | criterio |
      | data de 20 de dezembro |
      | leitura de 1.400 km |
      | data de 20 de dezembro e leitura de 1.400 km |

  Cenário: HU-022.2 — Exigir ao menos um vencimento
    Dado que A não tem preventivas
    Quando Marina solicita programação sem data nem quilometragem limite
    Então nenhuma preventiva é criada e a ausência de critério é indicada

  Cenário: HU-022.3 — Recusar programação para veículo alheio
    Dado que B pertence a Rafael
    Quando Marina solicita programar revisão em B para 20 de dezembro
    Então a operação é recusada e o histórico de preventivas de B permanece inalterado
```

#### HU-023 — Identificar situação de vencimento das manutenções

**Descrição (Padrão Connextra):** Como uma proprietária de dois carros, eu quero identificar a situação de cada preventiva pelos prazos e leituras do carro selecionado, para que eu possa priorizar os serviços próximos ou atrasados.

**Dependências:** Depende de: HU-022. Condicionalmente, HU-007, HU-014 ou HU-019 se fornecerem a leitura para um limite em km.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Comparar 31, 30, zero e menos um dia; 501, 500, zero e menos um quilômetro restante. Com dois critérios, aplicar o mais urgente. Verificar leitura ausente e distinção entre preventiva ativa, concluída e cancelada.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-023 — Identificar situação de vencimento das manutenções

  Esquema do Cenário: HU-023.1 — Classificar por dias restantes
    Dado que P está ativa e seu vencimento por data tem saldo de <saldo> dias em relação a hoje
    Quando Marina consulta P
    Então a situação é <estado>

    Exemplos:
      | saldo | estado |
      | 31 | em dia |
      | 30 | próxima do vencimento |
      | 0 | próxima do vencimento |
      | −1 | atrasada |

  Esquema do Cenário: HU-023.2 — Classificar por quilômetros restantes
    Dado que P está ativa com limite de 10.000 km e a leitura atual é <km> km
    Quando Helena consulta P
    Então a situação é <estado>

    Exemplos:
      | km | estado |
      | 9.499 | em dia |
      | 9.500 | próxima do vencimento |
      | 10.000 | próxima do vencimento |
      | 10.001 | atrasada |

  Esquema do Cenário: HU-023.3 — Usar o limite mais urgente
    Dado que P vence em <dias> dias e faltam <km> km até seu limite
    Quando Helena consulta a situação
    Então P aparece como <estado>

    Exemplos:
      | dias | km | estado |
      | 31 | 500 | próxima do vencimento |
      | −1 | 501 | atrasada |
      | 30 | −1 | atrasada |

  Esquema do Cenário: HU-023.4 — Classificar preventiva com leitura indisponível
    Dado que P e Q são as únicas preventivas ativas do veículo e Q está atrasada por data
    E P possui limite de 10.000 km, sem leitura atual, e <prazo>
    Quando Helena consulta as situações e o painel
    Então P apresenta <situacao> e o índice apresenta <indice>
    E a lista de pendências conhecidas contém <lista>

    Exemplos:
      | prazo | situacao | indice | lista |
      | vencimento ontem | atrasada | 0 pontos | P e Q |
      | vencimento hoje | Dados insuficientes | Dados insuficientes | somente Q |
      | vencimento em 31 dias | Dados insuficientes | Dados insuficientes | somente Q |
      | nenhum critério por data | Dados insuficientes | Dados insuficientes | somente Q |
```

#### **Especificação de Interface para a Funcionalidade (Wireframe):**

**Manutenções** — HU-019, HU-020, HU-021, HU-022, HU-023

![Wireframe — Manutenções](./img/wireframe-fn05-manutencoes.png)

**Registrar serviço realizado** — HU-019

![Wireframe — Registrar serviço realizado](./img/wireframe-fn05-registro-servico.png)

**Programar preventiva** — HU-022, HU-023

![Wireframe — Programar preventiva](./img/wireframe-fn05-programacao.png)

**Editar serviço realizado** — HU-020, HU-021

![Wireframe — Editar serviço realizado](./img/wireframe-fn05-edicao-exclusao.png)

### FN-06 — Dashboard e índice de manutenção veicular

**Valor de Negócio:** O painel reúne o orçamento de Marina, os indicadores de uso de Rafael e as pendências de cada carro de Helena. O proprietário pode conferir uma revisão atrasada mesmo quando a média das demais preventivas é alta.

#### HU-024 — Visualizar resumo financeiro

**Descrição (Padrão Connextra):** Como uma proprietária que planeja o orçamento familiar, eu quero ver no painel o total gasto com meu carro no período escolhido, para que eu possa conferir o impacto do veículo no orçamento do mês.

**Dependências:** Depende de: HU-013.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Conciliar no painel o total do período com os pagamentos distintos do veículo. Verificar total após correção ou exclusão e ao alternar veículos.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-024 — Visualizar resumo financeiro

  Cenário: HU-024.1 — Conciliar painel e histórico do período
    Dado que A tem em junho estacionamento de R$ 20, abastecimento de R$ 60 e serviço de R$ 80, além de R$ 10 em maio
    Quando Marina consulta junho para A
    Então o painel e o histórico filtrado mostram R$ 160

  Esquema do Cenário: HU-024.2 — Refletir alteração na origem
    Dado que A tem em junho apenas um serviço pago de R$ 80
    Quando Marina <acao> e consulta junho
    Então o painel e o histórico financeiro de A mostram <total>

    Exemplos:
      | acao | total |
      | edita o mesmo serviço para R$ 95 | R$ 95 |
      | exclui o serviço | R$ 0 |

  Cenário: HU-024.3 — Alternar veículos sem misturar contas
    Dado que Helena tem A com R$ 20 e B com R$ 50 no mês; Rafael tem C com R$ 70
    Quando Helena alterna de A para B no painel do mês
    Então o total muda de R$ 20 para R$ 50 e C não aparece na seleção
```

#### HU-025 — Visualizar indicadores de utilização do veículo

**Descrição (Padrão Connextra):** Como um motorista de aplicativo, eu quero ver no painel o consumo e o custo por quilômetro com intervalo, unidade e disponibilidade de cada medida, para que eu possa interpretar os valores mesmo quando apenas um deles estiver disponível.

**Dependências:** Depende de: HU-017, HU-018.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🟠 ALTA

**Escopo da história.** Apresentar veículo, intervalo e unidades de km/L e R$/km. Verificar ambos disponíveis, somente uma medida disponível e nenhuma disponível.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-025 — Visualizar indicadores de utilização do veículo

  Cenário: HU-025.1 — Apresentar unidades e intervalo
    Dado que A percorreu 400 km entre 08h e 18h no dia 05/12, com 40 L válidos confirmados e R$ 300 gastos no intervalo
    Quando Rafael seleciona A e esse intervalo
    Então o painel identifica A, intervalo de 08h a 18h em 05/12, consumo de 10 km/L e custo de R$ 0,75/km

  Esquema do Cenário: HU-025.2 — Exibir a disponibilidade de cada indicador
    Dado que para o intervalo selecionado as fontes de A fornecem <consumo> para km/L e <custo> para R$/km
    Quando Rafael abre os indicadores
    Então o campo de consumo apresenta <consumo> e o de custo apresenta <custo>, cada qual com a unidade correspondente quando numérico

    Exemplos:
      | consumo | custo |
      | 10 | indisponível |
      | indisponível | 0,75 |
      | indisponível | indisponível |

  Cenário: HU-025.3 — Trocar o contexto dos indicadores
    Dado que as medidas válidas para A são 10 km/L e R$ 0,75/km e para B são 8 km/L e R$ 1,00/km no mesmo período
    Quando Helena troca A por B
    Então os indicadores passam a 8 km/L e R$ 1,00/km e identificam o veículo B
```

#### HU-026 — Visualizar índice de manutenção veicular

**Descrição (Padrão Connextra):** Como uma proprietária de veículo, eu quero consultar o índice de manutenção de 0 a 100, sua classificação e os registros que o explicam, ou o motivo da indisponibilidade, para que eu possa avaliar a regularidade das preventivas cadastradas.

**Dependências:** Depende de: HU-023.

**Estimativa (Planning Poker):** 5 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Calcular a média das preventivas ativas: 100 em dia, 50 próxima e zero atrasada. Arredondar ao inteiro mais próximo, com meio ponto para cima. Conferir faixas 90–100 Excelente, 70–89 Bom, 50–69 Atenção e 0–49 Manutenções prioritárias. Sem ativas ou com alguma situação indeterminada, informar motivo e dados insuficientes. Explicitar o caráter informativo, sem diagnóstico mecânico ou garantia de segurança.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-026 — Visualizar índice de manutenção veicular

  Cenário: HU-026.1 — Explicar a média informativa
    Dado que A tem três preventivas ativas em dia, uma próxima e uma atrasada
    Quando Marina consulta o índice e seus fundamentos
    Então vê (100 + 100 + 100 + 50 + 0) / 5 = 70, classificação Bom e a atrasada na lista
    E o painel identifica regularidade dos registros, sem diagnóstico mecânico nem garantia de segurança

  Esquema do Cenário: HU-026.2 — Classificar os extremos de cada faixa
    Dado que entre 100 preventivas ativas de A há <emdia> em dia e <atrasadas> atrasadas
    Quando Marina abre o índice
    Então o painel apresenta <emdia> pontos e classificação <classe>

    Exemplos:
      | emdia | atrasadas | classe |
      | 0 | 100 | Manutenções prioritárias |
      | 49 | 51 | Manutenções prioritárias |
      | 50 | 50 | Atenção |
      | 69 | 31 | Atenção |
      | 70 | 30 | Bom |
      | 89 | 11 | Bom |
      | 90 | 10 | Excelente |
      | 100 | 0 | Excelente |

  Cenário: HU-026.3 — Arredondar antes de classificar
    Dado que A tem 139 preventivas em dia e 61 atrasadas, todas ativas
    Quando Marina consulta a média
    Então o valor de 69,5 é arredondado para 70 pontos e classificado como Bom

  Esquema do Cenário: HU-026.4 — Explicar a indisponibilidade sem média parcial
    Dado que o veículo tem <base>
    Quando Marina consulta o índice
    Então o painel apresenta “Dados insuficientes”, sem pontuação nem média parcial, e informa <motivo>
    E a lista de pendências conhecidas exibe <pendencias>

    Exemplos:
      | base | motivo | pendencias |
      | somente preventivas concluídas ou canceladas | ausência de preventivas ativas | nenhuma |
      | Freios atrasada por data e Óleo com limite em km sem leitura | falta a quilometragem atual para Óleo | Freios |
      | Filtros próxima por data, Óleo e Correia com limites em km sem leitura | falta a quilometragem atual para Óleo e Correia | Filtros |
```

#### HU-027 — Visualizar manutenções pendentes

**Descrição (Padrão Connextra):** Como uma proprietária de dois carros, eu quero ver as preventivas próximas ou atrasadas do veículo mesmo com índice alto ou indisponível, para que eu possa decidir qual serviço providenciar antes de viajar.

**Dependências:** Depende de: HU-023.

**Estimativa (Planning Poker):** 3 pontos

**Prioridade:** 🔴 CRÍTICA

**Escopo da história.** Listar todas as preventivas conhecidas próximas ou atrasadas para o carro selecionado, inclusive quando o índice for alto ou estiver indisponível. Verificar também o caso sem pendências identificadas.

**Critérios de Aceitação (Formato BDD - Gherkin):**

```gherkin
# language: pt
Funcionalidade: HU-027 — Visualizar manutenções pendentes

  Cenário: HU-027.1 — Exibir atraso mesmo com média excelente
    Dado que A tem nove preventivas em dia e uma atrasada; B tem outra atrasada
    Quando Helena consulta o painel de A
    Então vê 90 pontos, Excelente, e a lista contém exatamente a atrasada de A

  Cenário: HU-027.2 — Listar pendências conhecidas sem índice
    Dado que A tem uma preventiva atrasada por data, outra próxima por data e uma por quilometragem sem leitura atual
    Quando Marina consulta o painel
    Então o índice indica Dados insuficientes e a lista mostra as duas pendências com situação conhecida

  Cenário: HU-027.3 — Mostrar lista vazia sem incluir histórico encerrado
    Dado que A tem uma preventiva em dia, uma concluída e uma cancelada
    Quando Helena consulta as pendências de A
    Então a lista tem zero preventivas próximas ou atrasadas
```

#### **Especificação de Interface para a Funcionalidade (Wireframe):**

**Dashboard** — HU-024, HU-025, HU-026, HU-027

![Wireframe — Dashboard](./img/wireframe-fn06-dashboard.png)

**Dashboard · dados insuficientes** — HU-024, HU-025, HU-026, HU-027

![Wireframe — Dashboard · dados insuficientes](./img/wireframe-fn06-dados-insuficientes.png)

Na prancha de indisponibilidade, o painel identifica a preventiva e o dado ausente. Se houver várias preventivas indeterminadas, deve identificar todas. Um atraso já constatado por data continua visível mesmo sem leitura de quilometragem.

**Dashboard · mobile** — HU-024, HU-025, HU-026, HU-027

![Wireframe — Dashboard em 360 px](./img/wireframe-mobile-dashboard.png)

## 3. Validação das Histórias de Usuário — INVEST

A avaliação considera o valor para as personas da descoberta, os requisitos, as dependências descritas na seção 2.3, os cenários e as pranchas aprovadas. Os perfis representam hipóteses de público-alvo. Os estados de sucesso, erro e ausência de dados apresentados na mesma prancha são alternativas de uso.

**Critérios de julgamento.** Independente (I) avalia se a responsabilidade pode ser desenvolvida e verificada com dados preparados ou resultados fornecidos por outra funcionalidade. Negociável (N) preserva liberdade de implementação dentro das regras aprovadas. Valiosa (V) exige benefício identificável para o titular. Estimável (E) considera limites do escopo, integrações e incerteza. Pequena (S) considera a referência de dois a três dias do template, sem converter pontos em dias. Testável (T) exige condições, ações e resultados observáveis.

“Atende” indica evidência documental suficiente. “Atende com ressalvas” identifica uma questão específica de cobertura, dependência ou esforço. “Não atende” indica ausência de evidência suficiente para sustentar o princípio. O parecer individual acompanha o princípio com maior restrição. A autenticação prévia é uma condição transversal das operações protegidas. A disposição visual das telas e as escolhas técnicas permanecem negociáveis.

| História | I | N | V | E | S | T | Parecer | Justificativa |
|---|---|---|---|---|---|---|---|---|
| HU-001 — Cadastrar conta | Atende | Atende | Atende | Atende | Atende | Atende | Atende | A criação de uma conta entrega acesso individual. O exemplo de oito caracteres e as recusas por duplicidade e confirmação divergente delimitam o cadastro. |
| HU-002 — Autenticar usuário | Atende | Atende | Atende | Atende | Atende | Atende | Atende | Uma conta preparada basta para conferir credenciais válidas, inválidas e o isolamento do histórico. A escolha de tecnologia de autenticação permanece aberta. |
| HU-003 — Recuperar senha | Atende | Atende | Atende | Atende com ressalvas | Atende | Atende | Atende com ressalvas | A recuperação tem resultado verificável aos 29 e 30 minutos e após reutilização. Confirmar se envio de e-mail e controle do relógio no ambiente de validação cabem nos cinco pontos. |
| HU-004 — Encerrar sessão | Atende | Atende | Atende | Atende | Atende | Atende | Atende | Marina pode sair de um navegador compartilhado. Uma sessão preparada permite distinguir encerramento efetivo, recusa de consulta posterior e novo login. |
| HU-005 — Cadastrar veículo | Atende | Atende | Atende | Atende | Atende | Atende | Atende | O cadastro identifica o carro de Helena. Campos obrigatórios, placa opcional, leitura zero e instante informado ou assumido tornam a entrega delimitada. |
| HU-006 — Consultar veículos cadastrados | Atende | Atende | Atende | Atende | Atende | Atende | Atende | A lista vazia pode ser verificada isoladamente. Dois carros de Helena e um de Rafael permitem conferir seleção, troca de histórico e titularidade. |
| HU-007 — Atualizar dados e quilometragem do veículo | Atende | Atende | Atende | Atende | Atende com ressalvas | Atende | Atende com ressalvas | O modelo anterior e o corrigido são explícitos, e a leitura de 50.000 km permanece única. Confirmar o tamanho das entregas cadastral e cronológica agrupadas. |
| HU-008 — Excluir veículo | Atende | Atende | Atende | Atende com ressalvas | Atende com ressalvas | Atende | Atende com ressalvas | A remoção do carro é uma decisão única para Helena, mas exige consistência de todos os históricos. Há exemplos de confirmação, cancelamento, acesso alheio e falha. Estimar a verificação de remoção parcial com a equipe. |
| HU-009 — Registrar despesa direta | Atende | Atende | Atende | Atende | Atende | Atende | Atende | Marina atribui um pagamento ao carro certo. O acréscimo de R$ 30, a recusa de valores não positivos e as categorias reservadas distinguem este fluxo dos gastos derivados. |
| HU-010 — Consultar histórico de despesas | Atende | Atende | Atende | Atende | Atende | Atende | Atende | Rafael confere a origem dos três pagamentos. Um conjunto preparado de gastos diretos, combustível e oficina permite construir e validar a consulta sem exigir as três telas de cadastro prontas. |
| HU-011 — Editar despesa direta | Atende | Atende | Atende | Atende | Atende | Atende | Atende | A correção conserva a identidade de uma despesa direta. O total de R$ 50 passa a R$ 55 e há resultados definidos para correção inválida ou na origem errada. |
| HU-012 — Excluir despesa direta | Atende | Atende | Atende | Atende | Atende | Atende | Atende | A exclusão de um pedágio tem efeito observável no saldo. Os casos de gasto derivado e titular alheio delimitam quem pode remover o lançamento e por qual fluxo. |
| HU-013 — Consolidar e filtrar despesas | Atende | Atende | Atende | Atende | Atende | Atende | Atende | A consolidação responde à pergunta de Marina sobre gastos por categoria. Dados com meses e categorias diferentes permitem conferir filtros separados e combinados sem depender do painel. |
| HU-014 — Registrar abastecimento | Atende | Atende | Atende | Atende com ressalvas | Atende com ressalvas | Atende | Atende com ressalvas | A estimativa de 5 pontos contempla a validação cronológica da leitura, o lançamento financeiro único e a preservação dos dois históricos em caso de falha. A equipe ainda deve avaliar o esforço integrado. |
| HU-015 — Consultar histórico de abastecimentos | Atende | Atende | Atende | Atende | Atende | Atende | Atende | Rafael localiza a parada pela ordem de data. Dois registros fora da ordem de inserção bastam para diferenciar ordenação cronológica de ordem de cadastro. |
| HU-016 — Corrigir ou excluir abastecimento | Atende com ressalvas | Atende | Atende | Atende com ressalvas | Atende com ressalvas | Atende | Atende com ressalvas | A estimativa de 8 pontos reflete os efeitos da edição e da exclusão no pagamento, nas leituras e nos indicadores. Cada operação admite verificação própria. A equipe deve avaliar se ambas cabem na janela de dois a três dias do template. |
| HU-017 — Calcular consumo médio de combustível | Atende | Atende | Atende | Atende | Atende | Atende | Atende | O consumo atende à comparação de Rafael. Dois tanques cheios e um parcial formam um intervalo com resposta numérica conhecida. A falta de confirmação ou de volume impede a medida. |
| HU-018 — Calcular custo por quilômetro | Atende com ressalvas | Atende | Atende | Atende | Atende | Atende | Atende com ressalvas | O custo atende a uma pergunta distinta do consumo. Exige alinhar o total de despesas às leituras dos mesmos instantes. Preparar as duas fontes em conjunto para preservar as fronteiras do intervalo. |
| HU-019 — Registrar e consultar manutenções realizadas | Atende | Atende | Atende | Atende | Atende com ressalvas | Atende | Atende com ressalvas | O registro de serviço pago ou sem desembolso é verificável no histórico completo, no vínculo e no total financeiro. Confirmar o tamanho conjunto de registro e consulta. |
| HU-020 — Editar manutenção realizada | Atende | Atende | Atende | Atende com ressalvas | Atende com ressalvas | Atende | Atende com ressalvas | Editar valor conserva o mesmo lançamento; invalidar o vínculo pode alterar a preventiva. Os estados com zero ou outro serviço válido são verificáveis, mas a conciliação em caso de falha pesa no prazo. |
| HU-021 — Excluir manutenção realizada | Atende | Atende | Atende | Atende com ressalvas | Atende com ressalvas | Atende | Atende com ressalvas | Excluir o último vínculo pode reabrir a preventiva e alterar índice, pagamento e leitura. Os quatro cenários delimitam os efeitos e a preservação em falha; confirmar o esforço integrado antes do compromisso de iteração. |
| HU-022 — Programar manutenção preventiva | Atende | Atende | Atende | Atende | Atende | Atende | Atende | Marina programa data, quilometragem ou ambas. Os exemplos distinguem uma programação sem gasto de um serviço pago e cobrem ausência de critério e veículo alheio. |
| HU-023 — Identificar situação de vencimento das manutenções | Atende com ressalvas | Atende | Atende | Atende | Atende | Atende | Atende com ressalvas | Os saldos e casos mistos têm resultado definido, inclusive com leitura ausente. Permanece a dependência de combinar os prazos com as leituras de origem. |
| HU-024 — Visualizar resumo financeiro | Atende | Atende | Atende | Atende | Atende | Atende | Atende | O painel de Marina reaproveita o total do veículo e período. A comparação com o histórico após correção ou exclusão verifica a apresentação sem duplicar o cálculo. |
| HU-025 — Visualizar indicadores de utilização do veículo | Atende | Atende | Atende | Atende | Atende | Atende | Atende | Rafael precisa ler km/L e R$/km com intervalo e disponibilidade próprios. Valores preparados nas duas fontes permitem verificar a apresentação mesmo com apenas uma medida disponível. |
| HU-026 — Visualizar índice de manutenção veicular | Atende | Atende | Atende | Atende com ressalvas | Atende com ressalvas | Atende | Atende com ressalvas | As faixas, o arredondamento e a identificação de todas as preventivas indeterminadas têm exemplos verificáveis. Confirmar o esforço de integrar a classificação, os motivos e a lista de pendências. |
| HU-027 — Visualizar manutenções pendentes | Atende | Atende | Atende | Atende | Atende | Atende | Atende | Helena precisa ver uma revisão atrasada mesmo com índice 90 ou indisponível. A lista depende da classificação individual e pode ser exercitada sem uma pontuação calculada. |

**Conclusão documental.** 16 histórias atendem aos seis princípios, 11 atendem com ressalvas e nenhuma recebeu “Não atende”. As 27 histórias somam 106 pontos na estimativa de trabalho adotada, ante 101 na base anterior. A equipe deverá confrontar o tamanho das operações integradas com sua capacidade e discutir as ressalvas de independência, estimabilidade e tamanho antes de consensuar os pontos.

| Princípio | Atende | Atende com ressalvas | Não atende |
|---|---:|---:|---:|
| Independência | 24 | 3 | 0 |
| Negociabilidade | 27 | 0 | 0 |
| Valor | 27 | 0 | 0 |
| Estimabilidade | 20 | 7 | 0 |
| Tamanho | 19 | 8 | 0 |
| Testabilidade | 27 | 0 | 0 |

### 3.1 Planning Poker — validação coletiva pendente

Por decisão do responsável pela solicitação, o projeto adota a revisão técnica de 106 pontos como referência de trabalho para as 27 histórias. Os cinco pontos adicionais concentram-se em FN-04.

| Funcionalidade | Base anterior | Estimativa de trabalho |
|---|---:|---:|
| FN-01 — Cadastro e autenticação | 13 | 13 |
| FN-02 — Gerenciamento de veículos | 15 | 15 |
| FN-03 — Controle de despesas | 16 | 16 |
| FN-04 — Controle de abastecimentos | 20 | 25 |
| FN-05 — Controle de manutenções | 23 | 23 |
| FN-06 — Dashboard e índice de manutenção | 14 | 14 |
| **Total** | **101** | **106** |

**HU-014 — de 3 para 5 pontos.** Registrar um abastecimento exige validar a leitura na sequência cronológica do veículo e registrar o pagamento uma única vez. Uma falha precisa preservar a consistência entre o histórico e o total financeiro.

**HU-016 — de 5 para 8 pontos.** Tanto a edição quanto a exclusão exigem reconciliar o pagamento, preservar a sequência do hodômetro e reavaliar os indicadores do intervalo. FN-04 já possui cinco histórias. O planejamento mantém a HU-016 e separa o trabalho em duas tarefas verificáveis: corrigir o registro e atualizar sua contribuição financeira; excluir o registro e retirar essa contribuição. Cada tarefa inclui conferir as leituras e os indicadores afetados. Criar uma sexta história excederia o limite do professor. Se a equipe considerar indispensável separar as entregas, deverá deliberar sobre uma redistribuição dentro de FN-04.

Por autorização de Enrico Machado, as estimativas de trabalho foram registradas como seu voto para as 27 histórias. Os votos de João Caramori e Murilo Samogin e a estimativa consensual aguardam confirmação.

| História | Base anterior | Estimativa de trabalho | Enrico Machado | João Caramori | Murilo Samogin | Estimativa consensual | Observações |
|---|---:|---:|---|---|---|---|---|
| HU-001 | 3 | 3 | 3 | | | | |
| HU-002 | 3 | 3 | 3 | | | | |
| HU-003 | 5 | 5 | 5 | | | | |
| HU-004 | 2 | 2 | 2 | | | | |
| HU-005 | 3 | 3 | 3 | | | | |
| HU-006 | 2 | 2 | 2 | | | | |
| HU-007 | 5 | 5 | 5 | | | | |
| HU-008 | 5 | 5 | 5 | | | | |
| HU-009 | 3 | 3 | 3 | | | | |
| HU-010 | 3 | 3 | 3 | | | | |
| HU-011 | 3 | 3 | 3 | | | | |
| HU-012 | 2 | 2 | 2 | | | | |
| HU-013 | 5 | 5 | 5 | | | | |
| HU-014 | 3 | 5 | 5 | | | | |
| HU-015 | 2 | 2 | 2 | | | | |
| HU-016 | 5 | 8 | 8 | | | | |
| HU-017 | 5 | 5 | 5 | | | | |
| HU-018 | 5 | 5 | 5 | | | | |
| HU-019 | 5 | 5 | 5 | | | | |
| HU-020 | 5 | 5 | 5 | | | | |
| HU-021 | 5 | 5 | 5 | | | | |
| HU-022 | 3 | 3 | 3 | | | | |
| HU-023 | 5 | 5 | 5 | | | | |
| HU-024 | 3 | 3 | 3 | | | | |
| HU-025 | 3 | 3 | 3 | | | | |
| HU-026 | 5 | 5 | 5 | | | | |
| HU-027 | 3 | 3 | 3 | | | | |
