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
├── README.md                         # Documentação do projeto
├── index.html                        # Portal Inicial
├── aulas.html                        # Sala de Aula (Curso Básico)
├── avancado.html                     # Sala de Aula (Curso Avançado)
├── certificado.html                  # Certificado Oficial (Frente e Verso A4 PDF)
├── validar.html                      # Validador Público por Código Único ou CPF
├── curso-basico.html                 # Redirect de compatibilidade -> aulas.html
├── curso-avancado.html               # Redirect de compatibilidade -> avancado.html
├── database/                         # Scripts SQL de banco de dados (local / gitignored)
│   └── supabase_curso.sql
├── docs/                             # Documentos e prompts internos (gitignored)
└── public/
    ├── favicon.png                   # Favicon otimizado
    └── assets/
        ├── css/
        │   ├── landing.css           # Estilos do Portal Inicial
        │   ├── style.css             # Estilos da Sala de Aula, Anexos, CSAT e Checkout
        │   ├── certificado.css       # Estilos do Certificado A4 Paisagem
        │   └── validar.css           # Estilos da Página de Validação
        ├── images/
        │   ├── Professor.png         # Foto do Instrutor
        │   ├── selo.png              # Selo Dourado (fundo transparente)
        │   └── cdn.png               # Emblema TagsInfor
        └── js/
            ├── config.js             # Núcleo Supabase, Auth Unificada, Helpers, Monitor 1h e LGPD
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
* **Certificados Independentes (`20h`, `40h` e `75h`)**: Checkout via PIX ou Cartão (Mercado Pago), com liberação condicionada à conclusão das atividades da carga horária escolhida.
* **Proteção de Sessão por Inatividade**: Encerramento automático da sessão do aluno após **1 hora** sem atividade real de tela ou vídeo (com aviso prévio de 2 minutos e salvamento automático do progresso).
* **Conformidade Legal (LGPD)**: Modais padronizados de Política de Privacidade e Termos de Uso disponíveis em todas as páginas.

---

## 🚀 Como Publicar no GitHub / Hospedagem Estática

1. **GitHub Pages**: Envie o repositório para o GitHub e ative *Settings → Pages → Deploy from a branch (`main` / root)*.
2. **Vercel / Netlify / Cloudflare Pages**: Importe o repositório com *Framework Preset: Other / Static* e diretório raiz `.` (sem etapa de build).
3. **Servidor Tradicional / Local**: Basta copiar os arquivos da raiz (`*.html` e `public/`) para qualquer pasta pública (`htdocs`, `public_html` ou VS Code Live Server).
