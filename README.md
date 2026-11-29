# 🎓 TagsInfor — Plataforma de Cursos & Emissão de Certificados PRO

Plataforma oficial de ensino e certificação profissionalizante da **TagsInfor** (`https://tagsinfor.com.br/`), integrada em tempo real ao **Supabase** e ao **Mercado Pago**.

---

## 🌐 Estrutura de Páginas (URLs Limpas)

| Página | Arquivo Principal | Descrição |
| :--- | :--- | :--- |
| **Portal Inicial** | `index.html` | Landing page, grade curricular, depoimentos, FAQ e login/cadastro Conta Única TagsInfor. |
| **Sala de Aula (Curso Básico)** | `aulas.html` | Ambiente de estudo com 5 módulos (46 atividades), cronômetro persistente na nuvem e checkout integrado. |
| **Certificado do Aluno** | `certificado.html` | Visualizador oficial Frente e Verso A4 Paisagem com download em PDF de alta definição. |
| **Validador Público (QR Code / CPF)** | `validar.html` | Consulta pública de autenticidade por **Código Único** (exibe o certificado do código) ou por **CPF** (lista todos os certificados concluídos do aluno). |
| **Painel Admin Emissor PRO** | `admin.html` | Gerador e fila de emissão conectados ao Supabase, protegido por login exclusivo de Administrador (`ricardo.admin@tagsinfor.com.br`). |
| **Sala de Aula (Curso Avançado)** | `avancado.html` | Ambiente do Curso de Informática Avançada com verificação automática de matrícula. |

*(Os arquivos `curso-basico.html`, `curso-avancado.html` e `admin-certificados.html` são mantidos apenas como redirecionadores automáticos de 260 bytes para garantir compatibilidade com links antigos).*

---

## 📂 Estrutura de Pastas

```text
├── index.html                  # Portal Principal
├── aulas.html                  # Sala de Aula (Curso Básico)
├── avancado.html               # Sala de Aula (Curso Avançado)
├── certificado.html            # Visualizador do Certificado do Aluno (PDF A4)
├── validar.html                # Validação Pública por Código Único (QR Code) ou CPF
├── admin.html                  # Painel Admin do Emissor de Certificados PRO
└── public/
    ├── favicon.png             # Ícone otimizado (4 KB)
    └── assets/
        ├── css/
        │   ├── landing.css     # Estilos do Portal Inicial
        │   ├── style.css       # Estilos da Sala de Aula e Checkout
        │   └── certificado.css # Estilos do Certificado A4 Paisagem e Painel Admin
        ├── images/
        │   ├── Professor.png   # Foto do Instrutor otimizada (165 KB)
        │   ├── selo.png        # Selo Dourado com fundo 100% transparente (112 KB)
        │   └── cdn.png         # Emblema/Assinatura TagsInfor (22 KB)
        └── js/
            ├── config.js       # Cliente Supabase, Auth Unificada, Certificados e Monitor de Inatividade
            ├── curso-basico.js # Conteúdo completo das 46 aulas e atividades
            ├── app-basico.js   # Motor da Sala de Aula, Cronômetro em Nuvem e Checkout Mercado Pago
            └── certificado.js  # Motor do Gerador PRO, QR Code e Exportação PDF
```

---

## 🔒 Recursos de Segurança e Integração

* **Conta Única TagsInfor (`Supabase Auth` + `public.clientes`)**: Login compatível com a Loja TagsInfor (hash `sha256$`).
* **Sincronização em Nuvem**: Progresso de aulas e segundo exato do cronômetro sincronizados entre PC e celular.
* **3 Certificados Independentes (`20h`, `40h` e `75h`)**: Pagamento via PIX ou Cartão em até 2x (Mercado Pago) e liberação condicionada à conclusão das atividades de cada carga horária.
* **Proteção de Sessão por Inatividade**:
  * **Aluno**: Desloga após **1 hora** sem atividade de vídeo ou tela (com aviso prévio de 2 minutos perguntando se deseja continuar logado e salvamento automático do progresso).
  * **Administrador**: Desloga após **30 minutos** sem atividade (com aviso prévio de 2 minutos).
