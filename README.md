# CryptoDash - Dashboard de Monitoramento de Criptomoedas

Um dashboard interativo e responsivo construído para monitorar as principais criptomoedas em tempo real, apresentando dados históricos e métricas de mercado. Este é um projeto full-stack desenvolvido para demonstrar habilidades em desenvolvimento web moderno.

**➡️ Link para a Demonstração ao Vivo:** [**Ainda não disponível - adicione o link da Vercel aqui quando fizer o deploy**]

---

### Pré-visualização do Projeto

![Pré-visualização do CryptoDash](images/dash.png)

---

### ✨ Funcionalidades Principais

-   **Dados em Tempo Real:** Exibe as 20 principais criptomoedas com preços, capitalização de mercado e variação de 24h.
-   **Gráficos Históricos Interativos:** O gráfico principal pode ser filtrado para exibir dados dos últimos 7, 30, 90 ou 365 dias.
-   **Busca Dinâmica:** Filtre a lista de moedas instantaneamente por nome ou símbolo.
-   **Cache de Backend:** Um cache no lado do servidor foi implementado para otimizar o desempenho, reduzir o carregamento e evitar atingir os limites de taxa da API externa.
-   **Design Moderno e Responsivo:** Layout limpo e profissional, totalmente funcional em diferentes tamanhos de tela.
-   **Tema Claro e Escuro:** Seletor de tema para uma melhor experiência do usuário em diferentes condições de iluminação.

---

### 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando uma stack moderna de JavaScript:

-   **Frontend:**
    -   HTML5
    -   CSS3 (com Variáveis, Flexbox e Grid)
    -   JavaScript (ES6+)
    -   **ApexCharts.js:** Para a renderização dos gráficos.
-   **Backend:**
    -   **Node.js:** Ambiente de execução do servidor.
    -   **Express.js:** Framework para a criação da API.
    -   **Axios:** Cliente HTTP para fazer requisições à API da CoinGecko.
    -   **CORS:** Para habilitar a comunicação entre o frontend e o backend.

---

### 🚀 Como Executar o Projeto Localmente

Para executar este projeto em sua máquina, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/SEU_USUARIO/NOME_DO_SEU_REPO.git](https://github.com/SEU_USUARIO/NOME_DO_SEU_REPO.git)
    cd crypto-dashboard
    ```

2.  **Configure e inicie o Backend:**
    ```bash
    cd backend
    npm install
    node server.js
    ```
    *O servidor estará rodando em `http://localhost:3001`.*

3.  **Abra o Frontend:**
    -   Navegue até a pasta `frontend`.
    -   Abra o arquivo `index.html` no seu navegador de preferência.

---