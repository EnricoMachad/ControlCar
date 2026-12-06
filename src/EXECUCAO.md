# Executar o ControlCar

A aplicação demonstrativa fica em `src/`. Use Node.js 22.12 ou posterior e npm. A partir da raiz do repositório, execute:

```sh
cd src
npm install
npm run dev
```

Abra o endereço exibido pelo Vite. Em **Explorar garagem de exemplo**, o Ford Ka contém dados ilustrativos e o Fiat Uno permite observar os estados de dados insuficientes. Um perfil cadastrado pelo formulário começa com a garagem vazia. Use um e-mail fictício e a senha pública indicada na tela.

## Roteiro de apresentação

1. Abra o dashboard do Ford Ka. Em todo o período, a garagem inicial contém R$ 420,00 de despesas. Os R$ 360,00 de combustível e R$ 60,00 de serviço já integram esse total.
2. Confirme que o intervalo contém todos os abastecimentos. O consumo passa a mostrar 10 km/L. O custo é R$ 0,75/km porque a leitura inicial exclui o primeiro pagamento. O período financeiro e o intervalo de utilização têm finalidades independentes.
3. Na criação dos dados de exemplo, três preventivas estão em dia, uma está próxima do vencimento e uma está atrasada. A média inicial é 70/100. Prazos por data acompanham a passagem dos dias.
4. Registre um serviço e selecione a preventiva atendida. Confira a conclusão e a alteração do resumo financeiro. Excluir o último serviço vinculado reabre a preventiva com o prazo original.
5. Troque para o Fiat Uno e atualize a página para conferir a seleção e o isolamento dos registros.

## Regras desta versão

- Cada registro pertence a um veículo do perfil aberto. Excluir um veículo exige confirmação e remove seus registros. Histórico financeiro e dashboard leem os mesmos pagamentos diretamente das origens.
- As leituras do veículo, dos abastecimentos e dos serviços seguem uma ordem cronológica. Uma leitura retroativa precisa ser compatível com as vizinhas. Leituras no mesmo minuto devem coincidir.
- O consumo usa os dois últimos tanques cheios. Divide a distância pela soma dos litros após o primeiro tanque cheio, incluindo o último. Exige distância e volume positivos, fronteiras sem ambiguidade e confirmação de completude. A confirmação vale para a consulta atual.
- O custo por quilômetro usa as leituras escolhidas no painel. Soma os pagamentos posteriores ao início e até o fim inclusive, dividindo pela distância positiva entre essas leituras.
- Preventivas aceitam data, quilometragem ou ambas. Um limite ultrapassado indica atraso. Restando até 30 dias ou 500 km, inclusive, a situação é próxima do vencimento. Com dois limites, prevalece o mais urgente.
- O índice usa apenas preventivas ativas, com pesos de 100, 50 e 0 para em dia, próxima e atrasada. A média é arredondada ao inteiro mais próximo. Sem base suficiente, o painel informa a indisponibilidade. O indicador descreve os registros da garagem e não oferece diagnóstico mecânico ou garantia de segurança.

## Limites da demonstração

O acesso usa uma senha pública e os perfis existem apenas neste navegador e origem. O sistema não grava a senha digitada. A separação entre perfis serve à apresentação e não protege dados contra quem tenha acesso ao navegador. Limpar o armazenamento apaga os registros. O sistema não oferece autenticação real, recuperação de senha por e-mail, cópia de segurança ou sincronização entre dispositivos.

O painel financeiro oferece todo o período, mês corrente ou dia atual. O histórico financeiro permite selecionar mês e categoria. A consulta de consumo considera somente o último par de tanques cheios. O usuário identifica manualmente a preventiva correspondente ao serviço. A exclusão de uma programação remove os vínculos e preserva o histórico financeiro dos serviços. O histórico de cancelamentos de preventivas fica para o refinamento. A cobertura integral dos cenários Gherkin, os ensaios formais de acessibilidade e as metas de desempenho do backlog também ficam para validação posterior.

## Build e hospedagem

Dentro de `src/`, execute `npm run build`. Para conferir a saída de produção localmente, use `npm run preview`.

Na Vercel, selecione **Vite**, diretório raiz **src**, instalação **npm ci**, build **npm run build** e saída **dist**. A navegação usa fragmentos como `/#manutencoes`, que permitem atualizar e abrir páginas diretamente sem regras de redirecionamento no servidor. A demonstração dispensa variáveis secretas e serviços externos.
