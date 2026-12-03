# ControlCar — Gestão Inteligente de Veículos

## Personas

Os três perfis são hipóteses de público-alvo, ainda não validadas por pesquisa com usuários reais. Os nomes, dados pessoais, hábitos e cenários são fictícios. Cada perfil descreve uma situação de uso do produto por quem possui um veículo particular e responde por seus gastos e revisões.

### Persona 01 — Proprietária de veículo particular (principal)

**Marina Duarte**, 34 anos, professora de ensino fundamental. Marina é responsável pelo orçamento da casa e pelos cuidados com o único carro da família. Usa o veículo diariamente para ir à escola onde trabalha, levar a filha às atividades e fazer compras.

| Aspecto | Descrição |
|---|---|
| Familiaridade com tecnologia | Usa o celular para pagar contas e consultar extratos. Tem pouca prática com planilhas. |
| Comportamentos e hábitos | Confere os gastos da casa no fim do mês. Guarda os comprovantes da oficina no porta-luvas e consulta o adesivo da troca de óleo quando se lembra. |
| Principais dificuldades | No extrato, identifica quanto pagou à oficina, mas precisa localizar o comprovante para saber qual serviço foi feito. Ao planejar o mês, pode deixar de considerar a próxima revisão. |
| Necessidades | Consultar os gastos do carro e recuperar o histórico dos serviços com a quilometragem correspondente. |
| Objetivos | Reservar parte do orçamento para as revisões e perceber a tempo quando precisa providenciar um serviço. |
| Expectativas em relação ao ControlCar | Registrar um gasto pelo navegador do celular enquanto tem o comprovante em mãos e, depois, distinguir no painel os valores já pagos das revisões pendentes. |

**Cenário de utilização.** Ao buscar o carro na oficina, Marina registra a troca de óleo, a quilometragem e o valor pago. No fechamento do mês, consulta o total gasto com o carro e verifica a próxima revisão registrada antes de decidir quanto reservar.

**Funcionalidades mais relevantes.** FN-03 (controle de despesas), FN-05 (controle de manutenções) e FN-06 (dashboard e índice de manutenção veicular).

**Justificativa da priorização.** Marina reúne as duas dificuldades centrais da visão do produto em uma única decisão cotidiana. Para planejar o orçamento do carro, ela precisa saber quanto já gastou e qual manutenção ainda precisa providenciar. Esse cenário permite avaliar a utilidade conjunta do controle financeiro e do acompanhamento preventivo desde a primeira versão.

### Persona 02 — Motorista de aplicativo

**Rafael Nunes**, 41 anos, motorista de aplicativo. Trabalha por conta própria com um carro de sua propriedade, que também utiliza fora do expediente. A quilometragem varia conforme os dias trabalhados, e o combustível representa um desembolso frequente entre os turnos.

| Aspecto | Descrição |
|---|---|
| Familiaridade com tecnologia | Usa navegação por GPS e aplicativos de corrida durante o trabalho. Faz contas simples em uma planilha no fim da semana. |
| Comportamentos e hábitos | Anota o hodômetro ao completar o tanque e guarda o comprovante com o volume abastecido. Costuma conferir o valor pago antes de conferir os litros. |
| Principais dificuldades | Um abastecimento mais caro pode refletir uma distância maior ou uma mudança de preço. Comparar apenas os valores dos comprovantes dificulta interpretar o consumo. |
| Necessidades | Reunir os registros de abastecimento e de despesas do mesmo veículo e relacioná-los à distância percorrida no período. |
| Objetivos | Estimar o consumo médio em km/L e o gasto por quilômetro com base nos desembolsos registrados. |
| Expectativas em relação ao ControlCar | Consultar abastecimentos anteriores e o total gasto no período para subsidiar seus próprios cálculos. |

**Cenário de utilização.** Depois de completar o tanque, Rafael registra o abastecimento e a quilometragem pelo celular. Na conferência semanal, confirma se registrou todos os abastecimentos entre dois tanques cheios. Consulta no painel o consumo em km/L e o custo por quilômetro, que inclui os desembolsos registrados e os deslocamentos pessoais e profissionais do mesmo intervalo. Usa a planilha para conferir os valores quando necessário.

**Funcionalidades mais relevantes.** FN-04 (controle de abastecimentos) calcula os indicadores com o histórico de combustível, as leituras de quilometragem e os gastos consolidados por FN-03 (controle de despesas). FN-06 (dashboard e índice de manutenção veicular) apresenta cada resultado disponível.

### Persona 03 — Proprietária de múltiplos veículos

**Helena Reis**, 48 anos, técnica em contabilidade. É proprietária dos dois carros usados pela família e cuida das despesas e revisões de ambos. Um carro atende aos deslocamentos diários para o trabalho. O outro é usado principalmente em viagens e passa períodos mais longos na garagem.

| Aspecto | Descrição |
|---|---|
| Familiaridade com tecnologia | Organiza o orçamento em planilha no computador e usa o navegador do celular para consultar informações fora de casa. |
| Comportamentos e hábitos | Arquiva os recibos de ambos os carros por mês. Quando uma nota não identifica o veículo, tenta associá-la ao serviço pela data. |
| Principais dificuldades | Pode atribuir um gasto ao carro errado ou interpretar um serviço feito em um deles como uma pendência já resolvida no outro. |
| Necessidades | Identificar o veículo ao lançar cada despesa e consultar separadamente quilometragem, serviços e pendências. |
| Objetivos | Apurar quanto custa manter cada carro e decidir qual deles precisa de revisão antes da próxima viagem. |
| Expectativas em relação ao ControlCar | Reconhecer com clareza qual veículo está selecionado, tanto no registro de um gasto quanto na leitura do painel. |

**Cenário de utilização.** Antes de uma viagem, Helena seleciona o carro que pretende usar e consulta as revisões pendentes. Lembra que pagou por uma troca de filtros no mês anterior. Ao consultar os dois históricos, confirma que o serviço foi realizado no carro de uso diário e mantém a pendência do carro de viagem.

**Funcionalidades mais relevantes.** FN-02 (gerenciamento de veículos) identifica o carro de cada registro. FN-03 (controle de despesas), FN-05 (controle de manutenções) e FN-06 (dashboard e índice de manutenção veicular) apoiam a consulta individual dos gastos e da manutenção registrada.
