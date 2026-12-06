# ControlCar — Product Backlog inicial

O backlog reúne as seis funcionalidades do MVP e os requisitos associados a cada uma. Marina Duarte (persona 01, principal) precisa conciliar orçamento e revisões. Rafael Nunes (persona 02) acompanha o custo de uso do próprio carro. Helena Reis (persona 03) precisa distinguir os registros de dois veículos. Esses perfis são hipóteses de público-alvo. [Visão do produto](01_visao_do_produto.md) e [Personas](02_personas.md).

## Funcionalidades e prioridades

A prioridade **CRÍTICA** identifica o que é essencial ao funcionamento do MVP. **ALTA** indica uma contribuição importante para a experiência do usuário, **MÉDIA** indica valor complementar e **BAIXA** indica um item que pode ser implementado futuramente. As prioridades propostas orientam a ordem de trabalho. A coluna de escopo identifica o compromisso de entrega.

| ID e nome | Descrição | Problema atendido | Valor de negócio para o proprietário | Personas beneficiadas | Prioridade | Escopo |
|---|---|---|---|---|---|---|
| FN-01 — Cadastro e autenticação de usuários | Criar a conta e controlar o acesso a ela. | O histórico financeiro e veicular exige identificação do titular. | Preservar o acesso individual aos registros, inclusive após o esquecimento da senha. | Marina, Rafael e Helena | CRÍTICA | Dentro do MVP |
| FN-02 — Gerenciamento de veículos | Manter os dados e a quilometragem de cada veículo da conta. | Recibos e serviços podem ser atribuídos ao veículo errado. | Saber a qual carro pertence cada gasto ou pendência. | Helena, em especial, além de Marina e Rafael | CRÍTICA | Dentro do MVP |
| FN-03 — Controle de despesas | Registrar, corrigir e consolidar os desembolsos por veículo. | Comprovantes dispersos dificultam apurar o total gasto. | Planejar o orçamento a partir de valores conferíveis por período e categoria. | Marina, Rafael e Helena | CRÍTICA | Dentro do MVP |
| FN-04 — Controle de abastecimentos | Manter o histórico de combustível e calcular indicadores de utilização. | O valor de um comprovante isolado pouco informa sobre consumo ou gasto por distância. | Relacionar os gastos registrados à quilometragem percorrida. | Rafael, em especial, além de Marina e Helena | ALTA | Dentro do MVP |
| FN-05 — Controle de manutenções | Registrar, consultar, editar e excluir serviços realizados e programar os preventivos. | O proprietário pode esquecer uma revisão ou perder a referência do último serviço. | Providenciar a manutenção em tempo e considerar as pendências no orçamento. | Marina, Helena e Rafael | CRÍTICA | Dentro do MVP |
| FN-06 — Dashboard e índice de manutenção veicular | Apresentar resumo financeiro, consumo, custo por quilômetro, índice de manutenção e lista de preventivas próximas ou atrasadas do veículo selecionado. | Consultar históricos separados dificulta relacionar os gastos às próximas revisões. | Apoiar a decisão sobre quanto reservar e qual pendência verificar. | Marina, Rafael e Helena | CRÍTICA | Dentro do MVP |

### Dependências e distribuição prevista

| Funcionalidade | Requisitos associados | Dependências entre funcionalidades | Histórias previstas |
|---|---|---|---:|
| FN-01 | RF-001 a RF-004 | Nenhuma funcionalidade anterior. | 4 |
| FN-02 | RF-005 a RF-008 | FN-01 identifica o titular. | 4 |
| FN-03 | RF-009 a RF-012 e RF-024 | FN-02 identifica o veículo. O histórico aceita despesas diretas desde o início e incorpora gastos de FN-04 e FN-05 conforme esses registros passam a existir. | 5 |
| FN-04 | RF-013 a RF-016 e RF-025 | FN-02 identifica o veículo. O cálculo de custo por quilômetro consulta o total de FN-03. O registro de um abastecimento independe desse cálculo. | 5 |
| FN-05 | RF-017 a RF-020 e RF-026 | FN-02 fornece o veículo e sua quilometragem. O valor pago por um serviço compõe o histórico de FN-03. | 5 |
| FN-06 | RF-021 a RF-023 e RF-027 | FN-02 delimita o veículo, FN-03 fornece os totais, FN-04 fornece os indicadores de utilização e FN-05 fornece serviços e pendências para o índice. | 4 |
| **Total** | | | **27** |

## Requisitos

### Requisitos Funcionais

| ID | Descrição do Requisito | Prioridade |
|---|---|---|
| RF-001 | Permitir o cadastro de uma conta com e-mail único, senha obrigatória de pelo menos oito caracteres e confirmação obrigatória idêntica à senha. | CRÍTICA |
| RF-002 | Autenticar o titular com credenciais válidas para acessar sua conta. | CRÍTICA |
| RF-003 | Responder com a mesma mensagem genérica para e-mails cadastrados ou desconhecidos. Enviar instruções ao e-mail cadastrado com token de uso único e validade proposta de 30 minutos. Recusar o token a partir do vencimento ou após uso. Exigir nova senha de pelo menos oito caracteres e confirmação obrigatória idêntica, pelas mesmas regras do cadastro, antes de efetivar a troca e consumir o token. | ALTA |
| RF-004 | Permitir que o titular encerre a sessão atual. | CRÍTICA |
| RF-005 | Cadastrar na conta do titular marca, modelo, ano de fabricação e quilometragem inicial obrigatórios. A placa é opcional. Registrar a leitura não negativa conforme RN-04, com data e hora do cadastro ou outra referência válida informada pelo titular. | CRÍTICA |
| RF-006 | Listar os veículos da conta e permitir selecionar aquele cujo histórico se deseja consultar. | CRÍTICA |
| RF-007 | Editar os dados do veículo, inclusive a leitura do hodômetro. | CRÍTICA |
| RF-008 | Remover o veículo conforme a confirmação e o tratamento do histórico definidos em RN-09. | ALTA |
| RF-009 | Registrar uma despesa com veículo, data, categoria e valor. | CRÍTICA |
| RF-010 | Consultar o histórico financeiro do veículo, identificando a origem de cada lançamento. | CRÍTICA |
| RF-011 | Editar despesas diretas e refletir a correção no histórico e no resumo. Para despesas derivadas, editar o registro de origem (RN-03). | ALTA |
| RF-012 | Filtrar por período e categoria, separadamente ou em conjunto, e totalizar os lançamentos selecionados. | CRÍTICA |
| RF-013 | Registrar veículo, data, valor pago, volume, quilometragem e indicação de tanque cheio ou parcial no abastecimento. | ALTA |
| RF-014 | Consultar o histórico de abastecimentos do veículo em ordem de data. | ALTA |
| RF-015 | Editar ou excluir um abastecimento e atualizar os totais e indicadores afetados. | ALTA |
| RF-016 | Calcular consumo médio pelo método de tanque cheio e informar indisponibilidade conforme RN-05. | ALTA |
| RF-017 | Registrar serviço realizado, veículo, data, quilometragem e eventual valor pago. Concluir a preventiva atendida mediante vínculo válido com o serviço, conforme RN-06. | CRÍTICA |
| RF-018 | Consultar o histórico de serviços realizados no veículo. | CRÍTICA |
| RF-019 | Programar a preventiva com vencimento por data, quilometragem ou ambos, conforme os prazos definidos pelo titular. | CRÍTICA |
| RF-020 | Determinar a situação de cada preventiva ativa pelos limites de RN-06 e distinguir as próximas, as atrasadas e aquelas cuja situação ainda não pode ser determinada. | CRÍTICA |
| RF-021 | Exibir no painel o total financeiro do veículo para o período selecionado, coerente com o histórico de despesas. | CRÍTICA |
| RF-022 | Exibir os indicadores de consumo e custo por quilômetro com veículo, intervalo, unidade e disponibilidade de cada medida. | ALTA |
| RF-023 | Apresentar a média arredondada, a classificação e os registros que fundamentam o índice de FN-05 conforme RN-07. Na indisponibilidade, informar o motivo conforme RN-08. | CRÍTICA |
| RF-024 | Excluir despesa direta e retirar seu valor do histórico e do resumo financeiro. | ALTA |
| RF-025 | Calcular custo total por quilômetro a partir dos gastos consolidados por FN-03 e das leituras das fronteiras, conforme RN-05. | ALTA |
| RF-026 | Editar ou excluir um serviço realizado. Atualizar ou remover seu lançamento financeiro na origem conforme RN-03 e reavaliar a programação vinculada conforme RN-06, preservando o estado anterior em caso de falha. | ALTA |
| RF-027 | Listar todas as preventivas próximas do vencimento ou atrasadas identificadas por RF-020 para o veículo selecionado. Manter a lista disponível inclusive com índice elevado ou indisponível. | CRÍTICA |

### Requisitos não Funcionais

| ID | Descrição do Requisito | Prioridade |
|---|---|---|
| RNF-001 | **Segurança.** Após o logout, uma requisição a qualquer recurso protegido usando a sessão encerrada deve exigir nova autenticação. | CRÍTICA |
| RNF-002 | **Privacidade.** Em uma verificação com duas contas, listas, consultas diretas e resumos de uma conta devem conter exclusivamente seus dados. Tentativas de alterar registros da outra conta devem ser recusadas. | CRÍTICA |
| RNF-003 | **Usabilidade.** Os formulários de lançamento devem identificar o veículo selecionado e, diante de uma entrada inválida, indicar o campo e o motivo, preservando os demais dados válidos. | ALTA |
| RNF-004 | **Responsividade.** Nas larguras de referência de 360 e 1280 pixels, deve ser possível selecionar o veículo, registrar um abastecimento e consultar o painel sem sobreposição de controles ou rolagem horizontal da página. | ALTA |
| RNF-005 | **Desempenho.** Meta para o histórico financeiro: exibir o resultado em até 2 segundos em pelo menos 19 de 20 consultas consecutivas. Usar uma conta autenticada, um veículo com 1.000 despesas diretas de R$ 1,00 no mesmo dia e filtro por esse dia. Medir do acionamento da consulta até a exibição do histórico e do total de R$ 1.000,00. Referência proposta: ambiente local, cliente e servidor no mesmo computador com 4 núcleos e 8 GB de RAM, navegador Chromium sem extensões, cache HTTP desativado e um usuário. Registrar as versões do sistema, navegador e aplicação e repetir com a mesma base e configuração. | MÉDIA |
| RNF-006 | **Integridade dos dados.** Uma falha durante a gravação de um abastecimento deve deixar o histórico e o total financeiro no estado anterior ou refletir integralmente o novo registro em ambos. | CRÍTICA |
| RNF-007 | **Acessibilidade.** Os controles de login, registro de despesas e consulta do painel devem ser operáveis por teclado, com foco visível e nome acessível. Os estados de manutenção devem possuir rótulos textuais. | ALTA |

## Regras de negócio

| ID | Regra |
|---|---|
| RN-01 | Cada usuário só pode consultar ou modificar veículos e registros de sua conta. A restrição se aplica também aos totais e indicadores. |
| RN-02 | Toda despesa, abastecimento ou manutenção pertence a um único veículo cadastrado do titular. A seleção de outro veículo muda o histórico consultado. |
| RN-03 | Cada despesa pertence a uma única origem. Reservar as categorias combustível e serviço pago aos respectivos registros. Editar o valor na origem atualiza o mesmo lançamento. Excluir o abastecimento ou o serviço pago retira sua contribuição do histórico e do resumo na mesma operação, sem órfãos. Um serviço sem desembolso e uma preventiva apenas programada não geram despesa. |
| RN-04 | Valores pagos e volumes devem ser numéricos e positivos. Os registros têm data e horário de referência. Leituras de hodômetro de abastecimentos, manutenções e atualizações do veículo formam uma sequência única por veículo, não negativa e não decrescente. No mesmo instante, as leituras devem ser iguais. Sem deslocamento, a leitura pode se repetir. Aceitar lançamentos retroativos entre as leituras anterior e posterior, inclusive nos limites. Edições e exclusões preservam a sequência. A leitura cronologicamente mais recente determina a quilometragem atual. Distância zero é válida no histórico e impede divisão pela distância. |
| RN-05 | Calcular separadamente as duas medidas para o veículo selecionado. Usar o método de tanque cheio para km/L e os desembolsos distintos do intervalo para R$/km, conforme as fórmulas abaixo. Indicar a indisponibilidade apenas das medidas com dados insuficientes ou inconsistentes. |
| RN-06 | O usuário define os vencimentos, preferencialmente segundo o fabricante. Comparar o prazo com a data atual ou o limite com a leitura atual. De 0 a 30 dias restantes ou de 0 a 500 km restantes, inclusive, a preventiva está próxima. Limite ultrapassado significa atrasada. Acima da faixa de proximidade, está em dia. Avaliar o único critério programado quando houver dados para isso. Com dois critérios conhecidos, prevalece a condição mais urgente. Se um critério estiver indisponível, um atraso já identificado pelo outro determina a situação atrasada. Se o outro indicar em dia ou próxima, a situação é indeterminada. Exibir “Dados insuficientes” também quando o único critério não puder ser avaliado. São limites iniciais do software, sem caráter de recomendação mecânica universal. Concluir ou cancelar encerra a pendência. A conclusão exige serviço existente do mesmo titular e veículo que corresponda à preventiva atendida. Após editar ou excluir o serviço, reavaliar a preventiva. Se continuar existindo vínculo válido, inclusive após alteração apenas financeira, manter a conclusão. Sem serviço válido remanescente, reativar a preventiva anteriormente concluída com os prazos originais e recalcular a situação pela data e quilometragem atuais. A cancelada permanece cancelada. Refletir o resultado no índice e na lista de pendências. Serviço, contribuição financeira, sequência de leituras e situação da preventiva devem permanecer consistentes em conjunto. Em caso de falha, preservar integralmente o estado anterior. |
| RN-07 | Considerar somente preventivas ativas do veículo. Atribuir 100 pontos a cada uma em dia, 50 a cada próxima e 0 a cada atrasada. Dividir a soma pelo número de ativas e arredondar ao inteiro mais próximo (meio ponto para cima). Classificar o inteiro: 90–100, Excelente; 70–89, Bom; 50–69, Atenção; 0–49, Manutenções prioritárias. Excluir concluídas e canceladas do numerador e do denominador. O índice informa exclusivamente a regularidade registrada e não constitui diagnóstico mecânico, avaliação de segurança nem garantia das condições reais. |
| RN-08 | Sem preventivas ativas, exibir “Dados insuficientes” e explicar a ausência. Se a situação de qualquer ativa for indeterminada conforme RN-06, apresentar o índice como indisponível, explicar o motivo e identificar todas as preventivas que impedem o cálculo e o dado necessário para cada uma, quando identificável. Não calcular média parcial. A lista de pendências conhecidas permanece disponível independentemente da pontuação ou da disponibilidade do índice. |
| RN-09 | Antes de remover o veículo, identificar o veículo, informar a quantidade de registros associados afetados e advertir que a remoção é definitiva. Exigir confirmação explícita. Cancelar preserva todos os dados. Confirmar remove o veículo e seus registros integralmente, sem afetar outros veículos. Em caso de falha, preservar o estado anterior, sem exclusão parcial ou registros órfãos. |

### Fórmulas e exemplos de conferência (RN-05 a RN-08)

**Consumo médio (km/L)** = (quilometragem final − inicial) / litros repostos. O intervalo vai de um abastecimento marcado como tanque cheio até o próximo tanque cheio. Somar todos os abastecimentos intermediários e o último, excluindo os litros do primeiro. Exigir distância e soma de litros estritamente positivas e confirmação do usuário de que todos os abastecimentos do intervalo foram registrados.

**Custo total por quilômetro (R$/km)** = total de despesas registradas após o instante inicial e até o instante final, inclusive, dividido pela diferença entre as leituras nesses mesmos instantes. Incluir gastos diretos, abastecimentos e serviços pagos uma única vez. Com distância zero, negativa ou desconhecida, indicar indisponibilidade. Exibir duas casas decimais e informar que a medida representa somente os gastos registrados.

| Exemplo hipotético | Resultado esperado |
|---|---|
| Tanque cheio aos 10.000 km, reposição parcial de 10 L e próximo tanque cheio aos 10.400 km com 30 L. O usuário confirma o registro de todos os abastecimentos. | 400 / (10 + 30) = **10 km/L**. |
| No mesmo intervalo, R$ 120,00 no instante inicial, R$ 240,00 em combustível após o início e R$ 60,00 por serviço no instante final. | (240 + 60) / 400 = **R$ 0,75/km**. Os R$ 120,00 iniciais ficam fora. Sem a confirmação dos abastecimentos, o custo registrado ainda pode ser exibido e o consumo fica indisponível. |
| Três preventivas em dia, uma próxima e uma atrasada. | (100 + 100 + 100 + 50 + 0) / 5 = **70 (Bom)**. A atrasada continua na lista. |
| Uma preventiva com prazo ultrapassado e outra por quilometragem sem leitura atual. | **Dados insuficientes** para o índice. Informar a leitura ausente e listar a primeira preventiva como atrasada. |

## Restrições

| ID | Restrição |
|---|---|
| 01 | O MVP é uma plataforma web responsiva para proprietários de veículos particulares. Seu escopo compreende FN-01 a FN-06. |
| 02 | Ficam fora do MVP integração OBD-II, diagnóstico mecânico automatizado, integração com seguradoras ou órgãos governamentais, marketplace de oficinas, pagamentos pela plataforma, inteligência artificial e aplicativo mobile nativo. |

## Coerência e pendências para a Etapa 2

A visão prevê que cada desembolso seja contado uma vez. Por isso, o total do painel e o numerador do custo por quilômetro usam a mesma consolidação financeira. Rafael poderá conferir na planilha os indicadores calculados por FN-04 e apresentados por FN-06. Para Marina, a programação de um serviço continua distinta de um pagamento realizado. Para Helena, o veículo selecionado delimita todas as consultas.

O planejamento distribui 27 histórias pelas seis funcionalidades. Em FN-03, edição e exclusão de despesas diretas são independentes. Em FN-04, consumo e custo por quilômetro formam dois itens de cálculo. Em FN-05, a correção do histórico reúne edição e exclusão na origem. Em FN-06, a lista de pendências é verificável independentemente do índice. A equipe poderá justificar ajustes segundo INVEST, mantendo de três a cinco histórias por funcionalidade. O detalhamento depende de aprovação para iniciar a Etapa 2.
