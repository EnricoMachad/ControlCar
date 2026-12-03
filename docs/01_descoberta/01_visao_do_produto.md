# ControlCar — Gestão Inteligente de Veículos

## 1. Introdução

Esta visão do produto orienta o desenvolvimento do ControlCar no âmbito da disciplina de Engenharia de Software I, do curso de Ciência da Computação da PUC Minas, campus Poços de Caldas. O projeto propõe uma plataforma web responsiva para o acompanhamento financeiro e a organização da manutenção preventiva de veículos particulares.

## 2. Contextualização do problema

As informações sobre o uso de um veículo surgem em momentos distintos. Um abastecimento gera um comprovante com data e valor, enquanto uma revisão pode deixar uma anotação sobre o serviço realizado e a quilometragem prevista para o próximo atendimento. Para planejar os gastos e os cuidados com o veículo, o proprietário precisa relacionar esses registros ao longo do tempo.

## 3. Descrição do problema

Quando os registros estão dispersos ou incompletos, o proprietário tem dificuldade para responder a duas perguntas práticas: quanto gastou com determinado veículo em um período e quais revisões ainda precisa providenciar? Reconstituir esse histórico exige localizar comprovantes, somar valores e conferir a quilometragem. Uma pendência pode passar despercebida nesse processo.

## 4. Justificativa do projeto

Um comprovante de revisão tem utilidade tanto para o orçamento quanto para o acompanhamento do próximo serviço. Reunir essas duas perspectivas permite consultar o que já foi pago e considerar as pendências ao planejar os próximos gastos. Essa relação justifica tratar finanças e manutenção no mesmo projeto.

## 5. Objetivo geral

Desenvolver uma plataforma web responsiva que centralize os registros de veículos particulares, facilite o planejamento financeiro de seus proprietários e contribua para reduzir o esquecimento de manutenções preventivas.

## 6. Objetivos específicos

- Organizar despesas, abastecimentos e serviços por veículo, preservando o histórico de cada um.
- Permitir que o proprietário consulte o total gasto em um período, contabilizando cada desembolso uma única vez.
- Facilitar a identificação de revisões pendentes a partir da quilometragem e do histórico informado.
- Tornar compreensíveis os registros que fundamentam o índice de manutenção veicular.

## 7. Público-alvo

O produto destina-se a proprietários de veículos particulares que acompanham os próprios gastos e decidem quando providenciar revisões. Para quem administra mais de um veículo, é importante distinguir a qual deles pertence cada despesa ou serviço.

## 8. Proposta de solução

Após acessar sua conta, o proprietário selecionará o veículo e registrará despesas, abastecimentos, quilometragem e manutenções. Em um painel, poderá consultar os gastos do período e verificar as revisões pendentes daquele veículo. A interface deverá permitir o registro pelo navegador do celular e a consulta também em telas maiores.

## 9. Proposta de valor

O proprietário poderá usar o mesmo histórico para decisões cotidianas. Ao organizar o orçamento do mês, por exemplo, poderá conferir quanto já gastou com combustível e identificar uma revisão pendente a considerar no planejamento.

## 10. Diferenciais do produto

O índice resumirá a regularidade das manutenções preventivas ativas do veículo. Cada programação receberá 100 pontos quando estiver em dia, 50 quando estiver próxima do vencimento e zero quando estiver atrasada. O painel apresentará a média arredondada e sua classificação. Se não houver programações ativas ou faltar informação para determinar a situação de alguma delas, exibirá “Dados insuficientes” e o motivo. As pendências identificadas continuarão visíveis, qualquer que seja o índice. O indicador não constitui diagnóstico mecânico, avaliação de segurança ou garantia das condições reais do veículo. As regras de vencimento e as faixas de classificação constam do [Product Backlog](03_product_backlog.md).

## 11. Escopo do MVP

| Código | Funcionalidade | Finalidade na primeira versão |
|---|---|---|
| FN-01 | Cadastro e autenticação de usuários | Permitir que o proprietário crie uma conta e acesse seus registros. |
| FN-02 | Gerenciamento de veículos | Cadastrar e atualizar os veículos e identificar o histórico de cada um. |
| FN-03 | Controle de despesas | Registrar e consultar gastos associados ao veículo. |
| FN-04 | Controle de abastecimentos | Manter o histórico e calcular consumo médio e custo total por quilômetro. |
| FN-05 | Controle de manutenções | Registrar, consultar, editar e excluir serviços, programar preventivas e identificar vencimentos. |
| FN-06 | Dashboard e índice de manutenção veicular | Reunir resumo financeiro, consumo, custo por quilômetro, índice de manutenção e lista de preventivas próximas ou atrasadas. |

## 12. Funcionalidades fora do escopo inicial

O MVP exclui a integração com dispositivos OBD-II, o diagnóstico mecânico automatizado, a integração com seguradoras e com órgãos governamentais, o marketplace de oficinas, os pagamentos pela plataforma, o uso de inteligência artificial e o aplicativo mobile nativo. Uma eventual inclusão desses recursos dependerá de nova avaliação de escopo.

## 13. Restrições e premissas do projeto

**Restrições.** A primeira versão será acessada pelo navegador e ficará limitada às seis funcionalidades do MVP. O cálculo do índice utilizará exclusivamente informações cadastradas pelo usuário.

**Premissas.** Pressupõe-se que o proprietário tenha acesso aos valores pagos, à quilometragem e às informações sobre as revisões de seu veículo. A utilidade do painel dependerá da atualização desses registros. A ausência de uma revisão cadastrada, por si só, não permite concluir que o veículo está em dia.

## 14. Indicadores de sucesso propostos

Os indicadores abaixo poderão ser avaliados em tarefas com registros de exemplo. As metas de aceitação deverão ser definidas pela equipe antes da avaliação.

| Indicador | Forma de medição proposta |
|---|---|
| Consulta correta dos gastos | Proporção de participantes que identificam, sem auxílio, o total gasto com um veículo no período solicitado. O valor de referência será a soma dos desembolsos distintos do cenário. |
| Identificação de revisões pendentes | Proporção de participantes que identificam corretamente quais revisões estão pendentes no cenário apresentado. |
| Compreensão do índice | Proporção de participantes que, ao explicar o índice, reconhecem sua dependência dos dados informados e seu limite como indicador de acompanhamento da manutenção. |

Essas medidas permitem avaliar tarefas de consulta e interpretação. Para avaliar uma eventual redução do esquecimento de revisões, seria necessário acompanhar o uso ao longo do tempo.
