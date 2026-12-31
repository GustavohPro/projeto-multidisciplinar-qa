<div align="center">

# 🏥 VidaPlus SGHSS

### Sistema de Gestão Hospitalar e de Serviços de Saúde

**Projeto Multidisciplinar · Qualidade de Software · 2026/2**

[![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Playwright](https://img.shields.io/badge/Playwright-Testes-45ba4b?logo=playwright&logoColor=white)](https://playwright.dev/)
[![HTML5](https://img.shields.io/badge/HTML5-Protótipo-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Responsivo-1572B6?logo=css&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![LGPD](https://img.shields.io/badge/LGPD-Conformidade-0D4C73)](https://www.gov.br/anpd/pt-br)
[![Licença](https://img.shields.io/badge/Uso-Educacional-7A5AF8)](#-limitações)

</div>

---

## 📌 Sobre o projeto

O **VidaPlus SGHSS** é um protótipo acadêmico integrado ao estudo de caso da disciplina **Projeto Multidisciplinar**.

A instituição fictícia VidaPlus administra hospitais, clínicas de bairro, laboratórios e equipes de atendimento domiciliar. Este repositório demonstra como transformar os requisitos do sistema em:

- uma interface responsiva;
- fluxos funcionais navegáveis;
- requisitos verificáveis;
- casos de teste automatizados;
- evidências de qualidade;
- considerações sobre segurança e LGPD.

> [!IMPORTANT]
> Todo conteúdo e todos os dados apresentados são fictícios. Nenhum dado real de paciente é armazenado ou enviado a serviços externos.

---

## 🧭 Navegação rápida

| | | |
|---|---|---|
| [🎯 Objetivos](#-objetivos) | [✨ Funcionalidades](#-funcionalidades) | [🛠️ Tecnologias](#-tecnologias) |
| [📂 Estrutura](#-estrutura-do-repositório) | [🚀 Execução](#-instalação-e-execução) | [🧪 Testes](#-testes-automatizados) |
| [📊 Evidências](#-relatórios-e-evidências) | [🔐 Segurança](#-qualidade-segurança-e-lgpd) | [📄 Entrega](#-entrega-no-ava) |

---

## 🏫 Contexto acadêmico

| Campo | Informação |
|:--|:--|
| **Aluno** | Diogenes Guerra |
| **Curso** | Análise e Desenvolvimento de Sistemas |
| **Disciplina** | Projeto Multidisciplinar |
| **Ênfase** | Qualidade de Software |
| **Sistema** | VidaPlus SGHSS |
| **Semestre** | 2026/2 |
| **RU** | `[preencher]` |
| **Polo** | `[preencher]` |
| **Professor(a)** | `[preencher]` |

---

## 🎯 Objetivos

```mermaid
mindmap
  root((VidaPlus SGHSS))
    Pacientes
      Cadastro
      Histórico clínico
      Consultas
      Telemedicina
    Qualidade
      Testes funcionais
      Responsividade
      Usabilidade
      Evidências
    Segurança
      Controle de acesso
      Auditoria
      LGPD
      Criptografia
    Administração
      Indicadores
      Leitos
      Relatórios
      Unidades
```

### Resultado acadêmico demonstrado

- ✅ Integração entre requisitos e protótipo;
- ✅ Requisitos funcionais e não funcionais mensuráveis;
- ✅ Casos de teste organizados por ID;
- ✅ Automação com Playwright;
- ✅ Interface responsiva;
- ✅ Estratégia de segurança e LGPD;
- ✅ Documentação preparada para entrega no AVA.

---

## ✨ Funcionalidades

<table>
<tr>
<td width="50%" valign="top">

### 👤 Paciente

- Próxima consulta;
- Histórico clínico;
- Agendamento;
- Cancelamento;
- Notificações;
- Teleconsulta;
- Indicadores pessoais.

</td>
<td width="50%" valign="top">

### 🏥 Administração

- Pacientes ativos;
- Ocupação de leitos;
- Consultas do dia;
- Incidentes;
- Relatórios resumidos;
- Base para gestão multiunidade.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🩺 Profissional

- Agenda;
- Prontuário;
- Receita digital;
- Histórico do paciente;
- Vinculação por unidade.

</td>
<td width="50%" valign="top">

### 🔒 Compliance

- Perfis de acesso;
- Registro de auditoria;
- Minimização de dados;
- Retenção;
- Consentimentos;
- Controles LGPD.

</td>
</tr>
</table>

---

## 🛠️ Tecnologias

| Camada | Tecnologia | Aplicação |
|:--|:--|:--|
| **Interface** | HTML5 | Estrutura semântica das telas |
| **Estilo** | CSS3 | Layout, responsividade e identidade visual |
| **Comportamento** | JavaScript | Navegação e fluxo do protótipo |
| **Execução** | Node.js | Ambiente de scripts e dependências |
| **Servidor** | http-server | Hospedagem local |
| **Automação** | Playwright | Testes funcionais no navegador |
| **Relatório** | HTML Report | Evidências e resultados |
| **Documentação** | HTML + PDF | Entrega acadêmica |

---

## 📂 Estrutura do repositório

```text
projeto-multidisciplinar-qa/
├── app/
│   ├── index.html        # Telas do protótipo
│   ├── styles.css        # Estilo e responsividade
│   └── app.js            # Navegação e interações
├── docs/
│   └── Projeto_Multidisciplinar.html
├── scripts/
│   └── gerar-pdf.js      # Geração do documento PDF
├── tests/
│   └── vidaplus.spec.js  # Casos Playwright
├── package.json
├── playwright.config.js
└── README.md
```

Arquivos gerados automaticamente:

```text
test-results/      # Evidências de falhas e traces
playwright-report/ # Relatório HTML dos testes
```

> O `.gitignore` impede o versionamento dessas pastas temporárias.

---

## 🚀 Instalação e execução

### Pré-requisitos

- Windows 10 ou superior;
- Node.js LTS;
- Google Chrome;
- PowerShell;
- Git, somente para publicações no GitHub.

### Passo a passo

**1. Instalar as dependências**

```powershell
npm install
```

**2. Iniciar o protótipo**

```powershell
npm start
```

**3. Acessar no navegador**

```text
http://127.0.0.1:4173
```

**4. Encerrar o servidor**

```text
Ctrl + C
```

---

## 🧪 Testes automatizados

### Instalação do navegador

Execute uma vez no ambiente:

```powershell
npx playwright install chromium
```

### Executar todos os testes

```powershell
npm test
```

### Executar em modo visual

```powershell
npm run test:headed
```

### Abrir o relatório

```powershell
npm run test:report
```

---

## ✅ Plano de casos de teste

| ID | Cenário | Resultado esperado |
|:--:|:--|:--|
| **CT01** | Carregamento inicial | Exibe saudação e próxima consulta |
| **CT02** | Acesso ao prontuário | Exibe histórico clínico |
| **CT03** | Agendamento válido | Adiciona consulta à lista |
| **CT04** | Campos vazios | Impede o agendamento |
| **CT05** | Cancelamento | Remove a consulta da lista |
| **CT06** | Teleconsulta | Confirma abertura da sala |
| **CT07** | Administração | Exibe indicadores |
| **CT08** | Tela móvel | Mantém navegação responsiva |

<div align="center">

| Resultado | Valor |
|:--:|:--:|
| **Testes executados** | 8 |
| **Aprovados** | 8 |
| **Falhas** | 0 |
| **Status** | ✅ Aprovado |

</div>

---

## 📊 Relatórios e evidências

Após a execução, o Playwright gera:

```text
playwright-report/index.html
test-results/
```

### Evidências recomendadas para o AVA

- [ ] Captura do relatório com os 8 testes aprovados;
- [ ] Captura da página inicial;
- [ ] Captura em viewport móvel;
- [ ] Captura do agendamento;
- [ ] Captura do cancelamento;
- [ ] Captura do prontuário;
- [ ] Captura do painel administrativo;
- [ ] Captura da teleconsulta;
- [ ] Endereço público do repositório.

---

## 📋 Requisitos

<table>
<tr>
<td width="50%" valign="top">

### Requisitos funcionais

- Cadastrar pacientes;
- Consultar histórico clínico;
- Agendar e cancelar consultas;
- Receber notificações;
- Gerenciar agendas;
- Atualizar prontuários;
- Emitir receitas digitais;
- Controlar internações;
- Gerar relatórios.

</td>
<td width="50%" valign="top">

### Requisitos não funcionais

- Disponibilidade mínima de 99,5%;
- Respostas rápidas;
- Interface responsiva;
- Acessibilidade WCAG;
- Controle por perfil;
- Auditoria;
- Criptografia;
- Escalabilidade multiunidade;
- Conformidade com LGPD.

</td>
</tr>
</table>

---

## 🔐 Qualidade, segurança e LGPD

### Estratégia de qualidade

```mermaid
flowchart LR
  A[Requisitos] --> B[Critérios de aceite]
  B --> C[Casos de teste]
  C --> D[Automação Playwright]
  D --> E[Relatório HTML]
  E --> F[Análise e evolução]
```

### Segurança em produção

- HTTPS/TLS;
- autenticação multifator;
- controle baseado em perfil;
- criptografia em trânsito e repouso;
- mascaramento em logs;
- revisão periódica de permissões;
- backups;
- plano de recuperação;
- auditoria de operações clínicas.

### LGPD

- Finalidade definida;
- Minimização de dados;
- Registro de consentimentos;
- Direitos dos titulares;
- Restrição de acesso;
- Prazo de retenção;
- Descarte seguro;
- Gestão de incidentes.

> [!CAUTION]
> Este protótipo não substitui validação clínica, jurídica, regulatória ou de segurança ofensiva necessária para uso real em ambiente hospitalar.

---

## 📄 Geração do PDF

Antes da geração, preencha no documento HTML:

- [ ] RU;
- [ ] Polo de apoio;
- [ ] Professor(a).

Execute:

```powershell
npm run pdf:report
```

O documento será criado como:

```text
Projeto_RU_Diogenes_Guerra.pdf
```

---

## ⚠️ Limitações

Este projeto é uma demonstração acadêmica. Não possui:

- banco de dados persistente;
- autenticação real;
- videoconferência verdadeira;
- assinatura digital;
- notificações externas;
- integração laboratorial;
- certificação clínica;
- tratamento de dados reais.

Os dados são mantidos apenas durante a execução da página.

---

## 📤 Entrega no AVA

### Checklist final

- [ ] Capa preenchida;
- [ ] Sumário presente;
- [ ] Requisitos detalhados;
- [ ] Protótipo descrito;
- [ ] Plano de testes apresentado;
- [ ] Casos de teste anexados;
- [ ] Evidências anexadas;
- [ ] Repositório com acesso público;
- [ ] PDF único gerado;
- [ ] Nome do arquivo revisado.

### Formato sugerido

```text
Projeto_RU_NomeDoAluno.pdf
```

### Publicação no GitHub

```powershell
git init
git add .
git commit -m "feat: adiciona prototipo VidaPlus SGHSS e testes"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

<div align="center">

Depois da publicação, adicione o endereço público no PDF e no campo da entrega do AVA.

---

## 👤 Autor

**Diogenes Guerra**

Projeto Multidisciplinar · Qualidade de Software · 2026/2

[⬆ Voltar ao topo](#-vidaplus-sghss)

</div>
