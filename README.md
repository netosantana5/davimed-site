# DAVIMED – Site Estático

Site institucional da Davimed Equipamentos Médicos, desenvolvido em HTML, CSS e JavaScript puro. Pronto para hospedagem gratuita e fácil edição.

---

## Estrutura de Arquivos

```
davimed-site/
├── index.html       ← Página principal (todo o conteúdo está aqui)
├── style.css        ← Estilos e design do site
├── script.js        ← Interatividade (menu, tabs, formulário)
├── images/          ← Imagens do site
│   ├── hero-equipment.jpg
│   ├── gastroscope.jpg
│   ├── trolley.jpg
│   └── tower-equipment.png
└── README.md        ← Este arquivo
```

---

## Como Editar o Site

Abra o arquivo `index.html` em qualquer editor de texto (Notepad++, VS Code, etc.) e localize as seções pelos comentários:

- `<!-- HEADER -->` → Navegação e logo
- `<!-- HERO -->` → Banner principal
- `<!-- SOBRE NÓS -->` → Texto institucional
- `<!-- ESPECIALIDADES -->` → Cards de serviços
- `<!-- EQUIPAMENTOS -->` → Lista de modelos por marca
- `<!-- ASSISTÊNCIA TÉCNICA -->` → Lista de serviços
- `<!-- CONTATO -->` → Informações e formulário
- `<!-- FOOTER -->` → Rodapé

### Alterar Cores

Abra `style.css` e edite as variáveis no início do arquivo:

```css
:root {
  --green-dark:  #0a5c2e;   /* Verde escuro (fundo hero, footer) */
  --green-main:  #0f7a3e;   /* Verde principal (botões, destaques) */
  --green-mid:   #14a352;   /* Verde médio */
  --green-light: #e8f5ee;   /* Verde claro (fundos suaves) */
}
```

### Alterar Telefone/WhatsApp

No `index.html`, busque por `5571996210540` e substitua pelo número desejado (formato: DDI + DDD + número, sem espaços).

### Adicionar Logos dos Parceiros

Substitua os blocos `<div class="parceiro-placeholder">` por tags `<img>` com as logos reais:

```html
<img src="images/logo-unimed.png" alt="Unimed" />
```

---

## Como Hospedar Gratuitamente

### Opção 1 – GitHub Pages (Recomendado)

1. Crie uma conta em [github.com](https://github.com)
2. Crie um novo repositório (ex: `davimed-site`)
3. Faça upload de todos os arquivos
4. Vá em **Settings → Pages → Source → Deploy from branch → main**
5. Seu site estará disponível em: `https://seu-usuario.github.io/davimed-site`

### Opção 2 – Netlify (Mais Simples)

1. Acesse [netlify.com](https://netlify.com) e crie uma conta gratuita
2. Clique em **"Add new site" → "Deploy manually"**
3. Arraste a pasta `davimed-site` para a área indicada
4. Pronto! O site fica online em segundos com URL gratuita
5. Para domínio próprio, conecte em **Domain settings**

### Opção 3 – Vercel

1. Acesse [vercel.com](https://vercel.com) e crie uma conta
2. Clique em **"Add New Project"**
3. Faça upload ou conecte ao GitHub
4. Deploy automático a cada atualização

---

## Configurar o Formulário de Contato

O formulário atual abre o WhatsApp com a mensagem preenchida automaticamente.

Para receber os dados por e-mail, use o serviço gratuito **Formspree**:

1. Acesse [formspree.io](https://formspree.io) e crie uma conta
2. Crie um novo formulário e copie o endpoint (ex: `https://formspree.io/f/xabc1234`)
3. No `index.html`, substitua `<form ... onsubmit="handleSubmit(event)">` por:
   ```html
   <form action="https://formspree.io/f/SEU_ID" method="POST">
   ```
4. Remova o `onsubmit` e o JavaScript do formulário

---

## Domínio Personalizado

Para usar `davimed.med.br` no novo site:
1. Acesse o painel do seu registrador de domínio
2. Aponte o DNS para o serviço escolhido (Netlify/Vercel/GitHub Pages)
3. Configure o domínio nas configurações do serviço de hospedagem

---

*Desenvolvido com HTML5, CSS3 e JavaScript puro. Sem dependências pagas.*
