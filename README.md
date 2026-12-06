# ControlCar — Gestão Inteligente de Veículos

`PPC-CC: PUC Minas - Campus Poços de Caldas - Ciência da Computação`
`Disciplina: Engenharia de Software I`
`Semestre: 2026/2`

O ControlCar será uma plataforma web responsiva que permitirá aos proprietários de veículos particulares registrar despesas, abastecimentos e manutenções preventivas para acompanhar o custo de utilização de cada veículo. A plataforma reunirá essas informações em um painel com um índice de manutenção veicular calculado a partir do histórico de manutenção, da quilometragem e das revisões pendentes.

## Integrantes

- Enrico Machado
- João Caramori
- Murilo Samogin

## Professor

- Luiz Gomes

# Documentação

<ol>
<li><a href="docs/1-Documentação de Contexto.md"> Documentação de Contexto</a></li>
<li><a href="docs/2-Especificação do Projeto.md"> Especificação do Projeto</a></li>
<li><a href="docs/3-Projeto de Interface.md"> Projeto de Interface</a></li>
<li><a href="docs/4-Metodologia.md"> Metodologia</a></li>
<li><a href="docs/5-Arquitetura da Solução.md"> Arquitetura da Solução</a></li>
<li><a href="docs/6-Template padrão do Site.md"> Template padrão do Site</a></li>
<li><a href="docs/7-Programação de Funcionalidades.md"> Programação de Funcionalidades</a></li>
<li><a href="docs/8-Plano de Testes de Software.md"> Plano de Testes de Software</a></li>
<li><a href="docs/9-Registro de Testes de Software.md"> Registro de Testes de Software</a></li>
<li><a href="docs/10-Plano de Testes de Usabilidade.md"> Plano de Testes de Usabilidade</a></li>
<li><a href="docs/11-Registro de Testes de Usabilidade.md"> Registro de Testes de Usabilidade</a></li>
<li><a href="docs/12-Apresentação do Projeto.md"> Apresentação do Projeto</a></li>
<li><a href="docs/13-Referências.md"> Referências</a></li>
</ol>

## Etapa 1 — Descoberta

- [Visão do Produto](docs/01_descoberta/01_visao_do_produto.md)
- [Personas](docs/01_descoberta/02_personas.md)
- [Product Backlog inicial](docs/01_descoberta/03_product_backlog.md)

## Etapa 2 — Refinamento

- [Product Backlog refinado](docs/02_refinamento/01_product_backlog_refinado.md)

# Código

<li><a href="src/README.md"> Código Fonte</a></li>

## Versão inicial do sistema

Na página inicial, selecione **Explorar garagem de exemplo** para acessar a demonstração acadêmica sem cadastro, e-mail ou senha. O Ford Ka contém registros para conferir os indicadores. O Fiat Uno permite observar o painel quando faltam dados.

A aplicação utiliza React, TypeScript, Vite, CSS e ícones Lucide React. Os registros ficam no LocalStorage do navegador.

### Execução local

Com Node.js 22.12 ou posterior e npm, execute a partir da raiz do repositório:

```sh
cd src
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite. Para testar a versão compilada, execute `npm run build` e depois `npm run preview` em `src`.

### Funcionalidades e limites

- O visitante pode explorar a garagem de exemplo ou criar um perfil demonstrativo separado, com e-mail fictício e senha pública.
- Cada veículo tem seu próprio histórico de despesas, abastecimentos, serviços e manutenções preventivas. O dashboard consolida os pagamentos e apresenta consumo médio, custo por quilômetro, pendências e índice de manutenção quando há dados suficientes.
- Os dados ficam restritos ao navegador e ao endereço usado para acessar o site. Limpar o armazenamento apaga a garagem. A demonstração não oferece autenticação real, backup ou sincronização entre dispositivos.
- O índice descreve a regularidade das manutenções registradas. Seu uso é informativo e não substitui uma avaliação mecânica.

### Publicação na Vercel

Ao importar o repositório, selecione `src` como **Root Directory**. A configuração nessa pasta define o framework **Vite**, a instalação com `npm ci`, o build com `npm run build` e a saída em `dist`. As rotas usam fragmentos, como `/#despesas`, compatíveis com hospedagem estática. O roteiro de apresentação está no [guia de execução](src/EXECUCAO.md).

# Apresentação

<li><a href="presentation/README.md"> Apresentação da solução</a></li>
