# 🎓 TagsInfor — Plataforma de Cursos & Certificados PRO

Plataforma oficial de ensino a distância (EAD Freemium) e emissão de certificados profissionalizantes da **TagsInfor** (`https://tagsinfor.com.br/`), integrada em tempo real ao **Supabase** (banco de dados, autenticação unificada e Storage) e ao **Mercado Pago**.

---

## 🌐 Páginas Públicas (URLs Limpas sem `.html` na Netlify)

Configurado com **`netlify.toml`** (`pretty_urls = true`), permitindo URLs limpas em produção (`https://tagsinfor.com.br/aulas`, `/validar`, `/certificado`, `/avancado`) enquanto preserva 100% de compatibilidade com QR Codes e links antigos com `.html`.

| Página | URL Limpa | Arquivo | Descrição |
| :--- | :--- | :--- | :--- |
| **Portal Inicial** | `/` | `index.html` | Landing page, SEO `Schema.org/Course`, grade curricular progressiva, depoimentos, FAQ, LGPD e login/cadastro Conta Única TagsInfor. |
| **Sala de Aula (Curso Básico)** | `/aulas` | `aulas.html` | Ambiente EAD com 5 módulos (46 atividades), sincronização bidirecional com o Painel Admin, anexos embutidos, telemetria de KPIs, quizzes, CSAT e checkout integrado. |
| **Sala de Aula (Curso Avançado)** | `/avancado` | `avancado.html` | Ambiente do Curso de Informática Avançada com validação automática de matrícula. |
| **Certificado Oficial (PDF A4)** | `/certificado` | `certificado.html` | Certificado Frente e Verso A4 Paisagem com selo dourado, assinatura manuscrita via Supabase Storage, QR Code e exportação em PDF de alta definição. |
| **Validador Público (QR Code / CPF)** | `/validar` | `validar.html` | Consulta pública de autenticidade por **Código Único** (`/validar?id=...`) ou **CPF do aluno** (com proteção de privacidade e XSS). |
| **Redirects de Compatibilidade** | `/curso-basico`, `/curso-avancado` | `netlify.toml` | Redirecionam automaticamente com HTTP 301 para `/aulas` e `/avancado`. |

*(O Painel Administrativo fica em repositório GitHub separado, hospedado em `https://cursoinformatica-admin.netlify.app/`.)*

---

## 📂 Estrutura do Diretório

```text
cursoinformatica-main/
├── .gitignore                        # Regras de segurança e higiene para GitHub
├── netlify.toml                      # Pretty URLs (sem .html), redirects 301 e headers na Netlify
├── robots.txt                        # Regras de indexação para buscadores (Google)
├── sitemap.xml                       # Mapa de URLs públicas para Google Search Console
├── README.md                         # Documentação do projeto
├── index.html                        # Portal Inicial (SEO Schema.org + Open Graph)
├── aulas.html                        # Sala de Aula (Curso Básico)
├── avancado.html                     # Sala de Aula (Curso Avançado)
├── certificado.html                  # Certificado Oficial (Frente e Verso A4 PDF)
├── validar.html                      # Validador Público por Código Único ou CPF
├── curso-basico.html                 # Redirect de compatibilidade -> /aulas
├── curso-avancado.html               # Redirect de compatibilidade -> /avancado
├── database/                         # Scripts SQL de banco de dados (local / gitignored)
│   └── supabase_curso.sql
├── docs/                             # Anotações e prompts internos (local / gitignored)
└── public/
    ├── favicon.png                   # Favicon otimizado
    └── assets/
        ├── css/
        │   ├── landing.css           # Estilos do Portal Inicial
        │   ├── style.css             # Estilos da Sala de Aula, Anexos, CSAT e Checkout
        │   ├── certificado.css       # Estilos do Certificado A4 Paisagem
        │   └── validar.css           # Estilos da Página de Validação
        ├── images/
        │   ├── Professor.png         # Foto do Instrutor (também usada no Open Graph)
        │   ├── selo.png              # Selo Dourado (fundo transparente)
        │   └── cdn.png               # Emblema TagsInfor
        └── js/
            ├── config.js             # Núcleo Supabase, Auth, Helpers, Monitor 1h, Analytics e LGPD
            ├── landing.js            # Controlador do Portal Inicial
            ├── curso-basico.js       # Catálogo base das 46 aulas e quizzes
            ├── app-basico.js         # Motor da Sala de Aula, Anexos, KPIs e Checkout Mercado Pago
            ├── avancado.js           # Controlador do Curso Avançado
            ├── certificado.js        # Motor do Certificado PRO, Assinatura Storage e Exportação PDF
            └── validar.js            # Motor da Validação Pública por Código / CPF
```

---

## 🔒 Recursos e Arquitetura

* **Conta Única TagsInfor (`public.clientes`)**: Autenticação unificada entre a Loja TagsInfor e a Plataforma de Cursos (hash `sha256$`).
* **Sincronização em Nuvem & Painel Admin**:
  * Publicação automática do catálogo base (`curso_catalogo_base`) com detecção por hash local.
  * Leitura dinâmica de aulas liberadas, vídeos (YouTube, Google Drive `/preview` e Supabase Storage `<video>`) e materiais anexos (`curso_aulas_conteudo`).
  * Assinatura manuscrita do instrutor carregada dinamicamente do Supabase Storage (`curso_assinatura_instrutor`).
* **Telemetria EAD & Satisfação**: Tempo acumulado de estudo (`total_study_seconds`), último acesso (`last_activity_at`), última aula (`last_lesson_id`), notas de quizzes (`quiz_scores`) e pesquisa CSAT (1 a 5 estrelas) integrados ao Supabase.
* **Rastreamento de Visitas Separado (Visitantes Externos vs. Proprietário)**:
  * Grava 1 sessão leve por visitante em `public.config_loja` (`curso_visit_*`) e integra opcionalmente com **Google Analytics 4** e **Microsoft Clarity** (`config.js`).
  * Acesse uma vez `https://tagsinfor.com.br/?meu_acesso=1` no seu PC/celular para marcar seus próprios acessos separadamente (`admin_owner`), sem misturar com visitantes externos (`public_visitor`).
* **Certificados Independentes (`20h`, `40h` e `75h`)**: Checkout via PIX ou Cartão (Mercado Pago), com o **1º Certificado de 20h** já liberado ao concluir até a Aula 06 do Módulo 2 (12 atividades).
* **Proteção de Sessão por Inatividade**: Encerramento automático da sessão do aluno após **1 hora** sem atividade real de tela ou vídeo (com aviso prévio de 2 minutos e salvamento automático do progresso).
* **SEO & Conformidade Legal (LGPD)**: `Schema.org/Course`, tags Open Graph (WhatsApp/Redes Sociais), `robots.txt`, `sitemap.xml` e modais padronizados de Política de Privacidade e Termos de Uso.

---

## 🚀 Como Enviar para o GitHub e Publicar na Netlify

### O que sobe para o GitHub (automático pelo `.gitignore`)
- **SOBEM:** `*.html`, `netlify.toml`, `robots.txt`, `sitemap.xml`, `README.md`, `.gitignore` e toda a pasta `public/`.
- **NÃO SOBEM (ficam protegidos no seu PC):** `.vscode/`, `database/*.sql`, `docs/prompts-*.txt`, `.env` e backups.

### Enviando via Git (Terminal / PowerShell)
```powershell
# Na pasta do projeto (apenas na primeira vez, se ainda não estiver ligada ao GitHub):
git init
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git

# A cada atualização:
git add .
git status
git commit -m "Atualizacao plataforma TagsInfor (URLs limpas, aulas 2-5/2-6, analytics e SEO)"
git push -u origin main
```

### Deploy Automático na Netlify (`tagsinfor.com.br`)
1. No painel da Netlify, conecte o repositório do GitHub com **Publish directory:** `.` (sem comando de build).
2. A Netlify lê automaticamente o `netlify.toml` (ativando URLs limpas sem `.html` e os redirects 301).
3. Após publicar, abra **`https://tagsinfor.com.br/?meu_acesso=1`** uma vez no seu PC e no seu celular para separar seus acessos dos visitantes externos.
