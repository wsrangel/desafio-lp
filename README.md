# Soundbar Landing Page

Landing page desenvolvida como parte de um desafio técnico, utilizando **Vite + React + TypeScript** e **Sass (SCSS)**.  
O objetivo foi criar uma página moderna, responsiva e visualmente atraente para apresentação de uma soundbar, com layouts para **desktop e mobile**.

---

## Tecnologias Utilizadas

- **Vite**
- **React**
- **TypeScript**
- **Sass (SCSS)**
- **CSS Modules**

---

## Como instalar e rodar o projeto

### 1️ Clone o repositório

```bash
git clone https://github.com/wsrangel/desafio-lp.git
cd desafio-lp
```

### 2️ Instale as dependências

```bash
npm install
```

### 3️ Rode o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação ficará disponível em:  
👉 **http://localhost:5173/**

---

## 🛠️ Build para produção

### Gerar build

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta **/dist**.

### Pré-visualizar o build

```bash
npm run preview
```

---

## Estrutura do Projeto

```
src/
├── assets/
│   ├── icons/
│   ├── bg-topo.png
│   ├── devices.png
│   ├── react.svg
│   ├── soundbar_waves.png
│   ├── soundbarEasyInstall.png
│   ├── soundbarWireless.png
│
├── Page/
│   ├── SoundbarLanding.tsx
│   └── styles.module.scss
│
├── App.css
├── App.tsx
├── index.css
└── main.tsx
```

---

## Responsividade

A landing page foi desenvolvida com foco em na responsividade, tendo:

- Layout mobile completo
- Layout desktop completo
- Grid e espaçamentos ajustados
