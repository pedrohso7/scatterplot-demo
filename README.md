# Scatterplot Demo

Este é um mini-projeto independente (criado com **Vite**, **React**, **TypeScript** e **Tailwind CSS**) que isola o componente de Dashboard de Análise de Sentimentos.

Ele contém o gráfico de dispersão (Scatterplot), o painel lateral de detalhes de aspectos e as legendas explicativas, comportando-se exatamente como no sistema original.

## Pré-requisitos

Para rodar este projeto, você precisa ter o [Node.js](https://nodejs.org/) instalado na sua máquina (versão 18 ou superior é recomendada).

## Como rodar localmente

Siga os passos abaixo para iniciar o projeto na sua máquina:

1. **Clone o repositório** para a sua máquina:
   ```bash
   git clone https://github.com/pedrohso7/scatterplot-demo.git
   ```
2. **Abra o terminal** na pasta raiz deste projeto:
   ```bash
   cd scatterplot-demo
   ```
3. **Instale as dependências** executando o comando:
   ```bash
   npm install
   ```
4. **Inicie o servidor de desenvolvimento** executando:
   ```bash
   npm run dev
   ```
5. **Acesse a aplicação**: O terminal mostrará um link (geralmente `http://localhost:5173`). Clique no link ou copie e cole no seu navegador.

## Estrutura do Projeto

- `src/App.tsx`: Ponto de entrada da aplicação que monta o dashboard e fornece os textos (i18n) e os dados de exemplo.
- `src/components/DemoDashboardClient.tsx`: O componente principal que gerencia o estado da página, o upload de arquivos JSON e a renderização do layout.
- `src/components/AspectScatterplot.tsx`: O gráfico de dispersão construído com **Recharts**.
- `src/components/QuadrantLegend.tsx`: As legendas dos quadrantes.
- `src/components/AspectDetailsPanel.tsx`: O painel que se abre ao clicar em um ponto do gráfico.

## Testando com dados reais

A página inicial já carrega dados em memória para demonstração. Se quiser testar o fluxo completo, você pode clicar no botão **"Carregar JSON"** na interface e selecionar um arquivo JSON válido exportado pela API de NLP.

Exemplo de formato esperado:
```json
[
  {
    "aspecto": "Nome do Aspecto",
    "mencoes": 150,
    "sentimento_medio": 0.45,
    "comentarios": []
  }
]
```
