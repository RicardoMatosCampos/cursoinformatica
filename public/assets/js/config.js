window.APP_CONFIG = {
    // =========================================================================
    // CONFIGURAÇÃO DO SUPABASE (Mesmo banco da sua Loja: Lojatagsinfor 2.0)
    // =========================================================================
    SUPABASE_URL: "https://ikqtsfpydfyygheixkru.supabase.co",
    SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrcXRzZnB5ZGZ5eWdoZWl4a3J1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0NTg4NDUsImV4cCI6MjEwOTAzNDg0NX0.zcWsYC1l8zjr7h3Ea1w_nfTE6Fb9jxB9_ag43GbIc7g",

    // Fallback legado
    SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwICJpxYs6JVOO5Htck3L4zEylMj01CyDnzOQxvBZP6UJXSi4CHU74sG9TjauAfqdzt/exec",

    // Dados de contato e recebimento de solicitações de certificado
    WHATSAPP_NUMBER: "5592994901349",
    ADMIN_EMAIL: "rmc.tec.cia@gmail.com",
    PIX_KEY: "(92) 99490-1349",

    // Contas autorizadas de Administrador para o Painel Emissor de Certificados (admin.html)
    // E-mail oficial de Admin usado na Loja: ricardo.admin@tagsinfor.com.br
    ADMIN_CPFS: [],
    ADMIN_EMAILS: ["ricardo.admin@tagsinfor.com.br"],

    // Tempo mínimo (em segundos) assistindo ao vídeo / estudando a aula para liberar a conclusão (60s = 1 minuto)
    MIN_LESSON_SECONDS: 60,

    // Limites de Inatividade e Segurança de Sessão:
    // - Aluno: 1 hora (3600s) sem atividade de tela ou vídeo -> avisa 2 minutos antes (120s) se quer continuar logado
    // - Admin: 30 minutos (1800s) sem atividade -> avisa 2 minutos antes (120s) e desloga automaticamente
    STUDENT_IDLE_TIMEOUT_SECONDS: 3600,
    ADMIN_IDLE_TIMEOUT_SECONDS: 1800,
    IDLE_WARNING_SECONDS: 120
};

// Cliente leve para o Supabase via REST API e RPC (integrado com a Loja e Mercado Pago)
window.CourseBackend = {
    isSupabaseConfigured() {
        const { SUPABASE_URL, SUPABASE_ANON_KEY } = window.APP_CONFIG;
        return Boolean(
            SUPABASE_URL &&
            SUPABASE_ANON_KEY &&
            SUPABASE_URL.startsWith("https://") &&
            !SUPABASE_URL.includes("SEU_PROJETO")
        );
    },

    getBaseUrl() {
        return window.APP_CONFIG.SUPABASE_URL.replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");
    },

    getHeaders(preferReturn = false) {
        const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
        return {
            "apikey": key,
            "Authorization": `Bearer ${key}`,
            "Content-Type": "application/json",
            "Prefer": preferReturn ? "return=representation" : "return=minimal"
        };
    },

    async supabaseSelect(table, queryParams = "") {
        const baseUrl = this.getBaseUrl();
        const url = `${baseUrl}/rest/v1/${table}${queryParams ? `?${queryParams}` : ""}`;
        const response = await fetch(url, {
            method: "GET",
            headers: this.getHeaders(false)
        });
        if (!response.ok) {
            throw new Error(`Erro Supabase SELECT ${table}: ${response.status}`);
        }
        return response.json();
    },

    async supabaseInsert(table, payload) {
        const baseUrl = this.getBaseUrl();
        const url = `${baseUrl}/rest/v1/${table}`;
        const response = await fetch(url, {
            method: "POST",
            headers: this.getHeaders(false),
            body: JSON.stringify(payload)
        });
        if (!response.ok) {
            const errText = await response.text().catch(() => "");
            throw new Error(`Erro Supabase INSERT ${table} (${response.status}): ${errText}`);
        }
        return true;
    },

    async supabaseRpc(fnName, params) {
        const baseUrl = this.getBaseUrl();
        const url = `${baseUrl}/rest/v1/rpc/${fnName}`;
        const response = await fetch(url, {
            method: "POST",
            headers: this.getHeaders(true),
            body: JSON.stringify(params)
        });
        if (!response.ok) {
            const errText = await response.text().catch(() => "");
            if (errText.includes("PGRST202")) {
                throw new Error("A função ainda não foi atualizada no Supabase. Rode a versão atualizada do arquivo supabase_curso.sql no SQL Editor do Supabase e tente novamente.");
            }
            throw new Error(`Erro RPC ${fnName} (${response.status}): ${errText}`);
        }
        return response.json();
    },

    // =========================================================================
    // AUTENTICAÇÃO HÍBRIDA UNIFICADA (CURSO <-> LOJA TAGSINFOR)
    // Compatível 100% com app.py da Loja:
    // - Hash SHA-256 no formato "sha256$<hex>" (com upgrade automático de senha legada)
    // - Valida public.clientes + Supabase Auth
    // - Grava novos alunos em public.clientes com tabela_preco = "Tabela Aluno / Cursos VIP"
    // - Funciona tanto via RPC quanto via REST direto em public.clientes e public.pedidos
    // =========================================================================
    SESSION_KEY: "tagsinfor_aluno_sessao",

    async gerarHashSenha(senhaPlana) {
        const s = (senhaPlana || "").trim();
        if (!s) return "";
        if (s.startsWith("sha256$")) return s;
        const msgBuffer = new TextEncoder().encode(s);
        const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
        return `sha256$${hashHex}`;
    },

    async verificarSenhaCliente(senhaDigitada, senhaSalva) {
        if (!senhaDigitada || !senhaSalva) return false;
        const sDig = senhaDigitada.trim();
        const sSalva = String(senhaSalva).trim();
        if (sSalva.startsWith("sha256$")) {
            const hashDig = await this.gerarHashSenha(sDig);
            return hashDig === sSalva;
        }
        return sDig === sSalva;
    },

    getCurrentStudent() {
        try {
            const raw = localStorage.getItem(this.SESSION_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    },

    saveStudentSession(studentObj) {
        try {
            localStorage.setItem(this.SESSION_KEY, JSON.stringify(studentObj));
            localStorage.setItem("aluno_cadastrado", "true");
        } catch (e) { }
    },

    logoutStudent() {
        try {
            localStorage.removeItem(this.SESSION_KEY);
            localStorage.removeItem("aluno_cadastrado");
        } catch (e) { }
    },

    // =========================================================================
    // SINCRONIZAÇÃO DE PROGRESSO E CRONÔMETRO NA NUVEM (MULTI-NAVEGADOR / CELULAR)
    // Salva e carrega do Supabase (em public.config_loja com chave exclusiva do
    // aluno 'curso_prog_<cpf_ou_email>') funcionando imediatamente sem erro SQL.
    // =========================================================================
    getStudentProgressCloudKey() {
        const st = this.getCurrentStudent();
        if (!st) return null;
        const cleanCpf = String(st.cpf || "").replace(/\D/g, "");
        if (cleanCpf.length === 11) return `curso_prog_${cleanCpf}`;
        const cleanEmail = String(st.email || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "_");
        if (cleanEmail) return `curso_prog_${cleanEmail}`;
        if (st.cliente_id) return `curso_prog_id_${st.cliente_id}`;
        return null;
    },

    async loadStudentProgressFromCloud() {
        if (!this.isSupabaseConfigured()) return null;
        const cloudKey = this.getStudentProgressCloudKey();
        if (!cloudKey) return null;

        try {
            const rows = await this.supabaseSelect(
                "config_loja",
                `select=dados,updated_at&chave=eq.${encodeURIComponent(cloudKey)}&limit=1`
            );
            if (rows && rows.length > 0 && rows[0].dados && typeof rows[0].dados === "object") {
                return rows[0].dados;
            }
        } catch (e) {
            console.warn("Aviso ao carregar progresso da nuvem:", e);
        }
        return null;
    },

    async saveStudentProgressToCloud(progressData, useKeepAlive = false) {
        if (!this.isSupabaseConfigured()) return false;
        const cloudKey = this.getStudentProgressCloudKey();
        if (!cloudKey) return false;

        const baseUrl = this.getBaseUrl();
        const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
        const payload = {
            chave: cloudKey,
            updated_at: new Date().toISOString(),
            dados: {
                ...progressData,
                updated_at: new Date().toISOString()
            }
        };

        try {
            const response = await fetch(`${baseUrl}/rest/v1/config_loja?on_conflict=chave`, {
                method: "POST",
                keepalive: Boolean(useKeepAlive),
                headers: {
                    "apikey": key,
                    "Authorization": `Bearer ${key}`,
                    "Content-Type": "application/json",
                    "Prefer": "resolution=merge-duplicates,return=minimal"
                },
                body: JSON.stringify(payload)
            });
            return response.ok;
        } catch (e) {
            return false;
        }
    },

    async supabasePatch(table, queryParams, payload) {
        const baseUrl = this.getBaseUrl();
        const url = `${baseUrl}/rest/v1/${table}?${queryParams}`;
        const response = await fetch(url, {
            method: "PATCH",
            headers: this.getHeaders(true),
            body: JSON.stringify(payload)
        });
        if (!response.ok) return null;
        return response.json().catch(() => null);
    },

    // Registra o aluno no Supabase Auth (auth.users) E em public.clientes (Loja) + public.curso_alunos
    async registerStudent({ nome, cpf, email, telefone, senha }) {
        const baseUrl = this.getBaseUrl();
        const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
        const cleanNome = (nome || "").trim();
        const cleanEmail = (email || "").trim().toLowerCase();
        const cleanCpf = (cpf || "").replace(/\D/g, "");
        const cleanTel = (telefone || "").trim();
        const cleanSenha = (senha || "").trim();

        if (cleanNome.length < 3) throw new Error("Informe seu nome completo.");
        if (cleanCpf.length !== 11) throw new Error("Informe um CPF válido com 11 números.");
        if (!cleanEmail.includes("@")) throw new Error("Informe um e-mail válido.");
        if (cleanSenha.length < 6) throw new Error("A senha deve ter pelo menos 6 caracteres.");

        let authUid = null;

        // 1. Registra no Supabase Auth (auth.users) com os mesmos metadados da Loja
        try {
            const authResp = await fetch(`${baseUrl}/auth/v1/signup`, {
                method: "POST",
                headers: {
                    "apikey": key,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: cleanEmail,
                    password: cleanSenha,
                    data: {
                        nome: cleanNome,
                        cpf_cnpj: cleanCpf,
                        whatsapp: cleanTel,
                        cep: "",
                        endereco_completo: "Não informado",
                        role: "cliente"
                    }
                })
            });
            if (authResp.ok) {
                const authData = await authResp.json();
                authUid = (authData.user && authData.user.id) || authData.id || null;
            }
        } catch (e) {
            console.warn("Aviso Supabase Auth signup:", e);
        }

        const senhaHash = await this.gerarHashSenha(cleanSenha);

        // 2. Tenta via RPC ou grava diretamente em public.clientes (compatível com a Loja mesmo sem rodar SQL novo)
        try {
            const res = await this.supabaseRpc("curso_registrar_aluno", {
                p_nome: cleanNome,
                p_cpf: cleanCpf,
                p_email: cleanEmail,
                p_telefone: cleanTel,
                p_senha: cleanSenha,
                p_auth_uid: authUid
            });
            if (res && res.ok && res.aluno) {
                this.saveStudentSession(res.aluno);
                return res.aluno;
            }
        } catch (e) {
            // Fallback REST direto na tabela public.clientes da Loja
        }

        // 3. Grava/atualiza diretamente em public.clientes (mesma lógica das linhas 8868-8928 do app.py da Loja)
        let clienteId = null;
        const existentes = await this.supabaseSelect(
            "clientes",
            `select=id,cpf_cnpj,email,tabela_preco&or=(email.eq.${encodeURIComponent(cleanEmail)},cpf_cnpj.eq.${encodeURIComponent(cleanCpf)},cpf_cnpj.eq.${encodeURIComponent(cpf.trim())})&limit=1`
        ).catch(() => []);

        if (existentes && existentes.length > 0) {
            clienteId = existentes[0].id;
            await this.supabasePatch("clientes", `id=eq.${clienteId}`, {
                auth_uid: authUid || undefined,
                nome: cleanNome,
                cpf_cnpj: cleanCpf,
                email: cleanEmail,
                whatsapp: cleanTel,
                senha: senhaHash
            });
        } else {
            const insertResp = await fetch(`${baseUrl}/rest/v1/clientes`, {
                method: "POST",
                headers: this.getHeaders(true),
                body: JSON.stringify({
                    auth_uid: authUid,
                    nome: cleanNome,
                    cpf_cnpj: cleanCpf,
                    email: cleanEmail,
                    whatsapp: cleanTel,
                    senha: senhaHash,
                    cep: "",
                    endereco_completo: "Não informado",
                    tabela_preco: "Tabela Aluno / Cursos VIP",
                    carrinho: []
                })
            });
            if (insertResp.ok) {
                const inserted = await insertResp.json().catch(() => []);
                if (inserted && inserted[0]) clienteId = inserted[0].id;
            }
        }

        // Registra também em curso_alunos (se a tabela existir)
        this.supabaseInsert("curso_alunos", {
            tipo: "cadastro",
            nome: cleanNome,
            email: cleanEmail,
            telefone: cleanTel
        }).catch(() => { });

        const alunoObj = {
            cliente_id: clienteId,
            nome: cleanNome,
            cpf: cleanCpf,
            email: cleanEmail,
            telefone: cleanTel,
            tabela_preco: "Tabela Aluno / Cursos VIP"
        };
        this.saveStudentSession(alunoObj);
        return alunoObj;
    },

    // Autentica aluno ou cliente já cadastrado na Loja (por E-mail ou CPF/CNPJ + Senha)
    async loginStudent({ identificador, senha }) {
        const rawId = (identificador || "").trim();
        const cleanEmail = rawId.toLowerCase();
        const cleanCpf = rawId.replace(/\D/g, "");
        const cleanSenha = (senha || "").trim();

        if (!rawId || !cleanSenha) {
            throw new Error("Informe seu E-mail ou CPF e sua senha.");
        }

        // 1. Prioridade 1: Busca em public.clientes da Loja (para respeitar senhas redefinidas pelo Admin da Loja)
        let clientes = [];
        try {
            if (rawId.includes("@")) {
                clientes = await this.supabaseSelect(
                    "clientes",
                    `select=id,nome,cpf_cnpj,email,whatsapp,senha,tabela_preco&email=ilike.${encodeURIComponent(cleanEmail)}&order=id.desc&limit=5`
                );
            } else if (cleanCpf.length >= 11) {
                const todos = await this.supabaseSelect(
                    "clientes",
                    `select=id,nome,cpf_cnpj,email,whatsapp,senha,tabela_preco&order=id.desc&limit=500`
                );
                clientes = (todos || []).filter(c => String(c.cpf_cnpj || "").replace(/\D/g, "") === cleanCpf);
            }
        } catch (e) {
            console.warn("Erro ao consultar public.clientes:", e);
        }

        const cli = clientes && clientes.length > 0 ? clientes[0] : null;
        const senhaHash = await this.gerarHashSenha(cleanSenha);

        if (cli) {
            const senhaSalva = String(cli.senha || "").trim();
            let senhaValida = false;

            if (senhaSalva) {
                senhaValida = await this.verificarSenhaCliente(cleanSenha, senhaSalva);
                // Se a senha no banco era texto puro legado e bateu, atualiza automaticamente para sha256$
                if (senhaValida && !senhaSalva.startsWith("sha256$")) {
                    this.supabasePatch("clientes", `id=eq.${cli.id}`, { senha: senhaHash }).catch(() => { });
                }
            }

            // Se não bateu no hash local (ou não tinha senha em public.clientes), testa no Supabase Auth
            if (!senhaValida && cli.email) {
                const baseUrl = this.getBaseUrl();
                const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
                const authResp = await fetch(`${baseUrl}/auth/v1/token?grant_type=password`, {
                    method: "POST",
                    headers: { "apikey": key, "Content-Type": "application/json" },
                    body: JSON.stringify({ email: cli.email.trim().toLowerCase(), password: cleanSenha })
                }).catch(() => null);

                if (authResp && authResp.ok) {
                    senhaValida = true;
                    this.supabasePatch("clientes", `id=eq.${cli.id}`, { senha: senhaHash }).catch(() => { });
                }
            } else if (senhaValida && cli.email) {
                // Sincroniza sessão no Supabase Auth em background
                const baseUrl = this.getBaseUrl();
                const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
                fetch(`${baseUrl}/auth/v1/token?grant_type=password`, {
                    method: "POST",
                    headers: { "apikey": key, "Content-Type": "application/json" },
                    body: JSON.stringify({ email: cli.email.trim().toLowerCase(), password: cleanSenha })
                }).catch(() => { });
            }

            if (!senhaValida) {
                throw new Error("Senha incorreta. Verifique sua senha ou recupere na Loja.");
            }

            const alunoObj = {
                cliente_id: cli.id,
                nome: cli.nome,
                cpf: String(cli.cpf_cnpj || "").replace(/\D/g, ""),
                email: cli.email || "",
                telefone: cli.whatsapp || "",
                tabela_preco: cli.tabela_preco || "Varejo"
            };
            this.saveStudentSession(alunoObj);
            return alunoObj;
        }

        // 2. Caso o usuário exista apenas no Supabase Auth (auth.users) e ainda não esteja em public.clientes
        if (rawId.includes("@")) {
            const baseUrl = this.getBaseUrl();
            const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
            const authResp = await fetch(`${baseUrl}/auth/v1/token?grant_type=password`, {
                method: "POST",
                headers: { "apikey": key, "Content-Type": "application/json" },
                body: JSON.stringify({ email: cleanEmail, password: cleanSenha })
            }).catch(() => null);

            if (authResp && authResp.ok) {
                const authData = await authResp.json();
                const meta = (authData.user && authData.user.user_metadata) || {};
                const alunoObj = {
                    cliente_id: null,
                    nome: meta.nome || cleanEmail.split("@")[0],
                    cpf: String(meta.cpf_cnpj || "").replace(/\D/g, ""),
                    email: cleanEmail,
                    telefone: meta.whatsapp || ""
                };
                this.saveStudentSession(alunoObj);
                return alunoObj;
            }
        }

        throw new Error("Conta não encontrada com este E-mail/CPF. Clique na aba 'Criar Conta Grátis' ao lado!");
    },

    // =========================================================================
    // AUTENTICAÇÃO E SEGURANÇA DE ADMINISTRADOR (SUPABASE)
    // Protege as páginas administrativas (admin.html / admin-certificados.html)
    // =========================================================================
    ADMIN_SESSION_KEY: "tagsinfor_admin_sessao",

    isAuthorizedAdminAccount(userObj) {
        if (!userObj) return false;
        const cleanCpf = String(userObj.cpf || "").replace(/\D/g, "");
        const cleanEmail = String(userObj.email || "").trim().toLowerCase();
        const tabPreco = String(userObj.tabela_preco || "").trim().toLowerCase();
        const role = String(userObj.role || "").trim().toLowerCase();

        const allowedCpfs = (window.APP_CONFIG && window.APP_CONFIG.ADMIN_CPFS) || [];
        const allowedEmails = ((window.APP_CONFIG && window.APP_CONFIG.ADMIN_EMAILS) || ["ricardo.admin@tagsinfor.com.br"])
            .map(e => e.toLowerCase());

        return (
            (cleanCpf && allowedCpfs.includes(cleanCpf)) ||
            (cleanEmail && allowedEmails.includes(cleanEmail)) ||
            tabPreco === "admin" ||
            tabPreco === "administrador" ||
            role === "admin"
        );
    },

    getCurrentAdmin() {
        try {
            const rawAdmin = localStorage.getItem(this.ADMIN_SESSION_KEY);
            if (rawAdmin) {
                const parsed = JSON.parse(rawAdmin);
                if (this.isAuthorizedAdminAccount(parsed)) return parsed;
            }
            // Se você já estiver logado na plataforma com o e-mail admin (ricardo.admin@tagsinfor.com.br), reconhece automaticamente
            const currentSt = this.getCurrentStudent();
            if (currentSt && this.isAuthorizedAdminAccount(currentSt)) {
                localStorage.setItem(this.ADMIN_SESSION_KEY, JSON.stringify(currentSt));
                return currentSt;
            }
        } catch (e) { }
        return null;
    },

    async loginAdmin({ identificador, senha }) {
        const cleanId = (identificador || "").trim().toLowerCase();
        const cleanPass = (senha || "").trim();
        if (!cleanId || !cleanPass) {
            throw new Error("Informe o e-mail de Administrador (ricardo.admin@tagsinfor.com.br) e a senha.");
        }

        // 1. Verifica também se há senha administrativa configurada em public.config_loja (chave = 'principal')
        try {
            const cfgRows = await this.supabaseSelect("config_loja", "select=dados&chave=eq.principal&limit=1");
            if (cfgRows && cfgRows.length > 0 && cfgRows[0].dados) {
                const d = cfgRows[0].dados;
                const adminSenhaCfg = d.senha_admin || (d.admin_config && d.admin_config.senha_admin);
                if (adminSenhaCfg && cleanPass === String(adminSenhaCfg).trim()) {
                    const adminProbe = {
                        nome: "Ricardo (Admin)",
                        cpf: "",
                        email: cleanId,
                        role: "admin",
                        tabela_preco: "Admin"
                    };
                    if (this.isAuthorizedAdminAccount(adminProbe)) {
                        localStorage.setItem(this.ADMIN_SESSION_KEY, JSON.stringify(adminProbe));
                        return adminProbe;
                    }
                }
            }
        } catch (e) { }

        // 2. Autentica via Supabase Auth / public.clientes com hash SHA-256
        const loggedUser = await this.loginStudent({ identificador: cleanId, senha: cleanPass });
        if (!this.isAuthorizedAdminAccount(loggedUser)) {
            throw new Error("Acesso negado: use o e-mail oficial de Administrador (ricardo.admin@tagsinfor.com.br).");
        }

        const adminObj = { ...loggedUser, role: "admin" };
        localStorage.setItem(this.ADMIN_SESSION_KEY, JSON.stringify(adminObj));
        return adminObj;
    },

    logoutAdmin() {
        try {
            localStorage.removeItem(this.ADMIN_SESSION_KEY);
            // Se a sessão de aluno também for a conta admin, limpa para exigir senha novamente
            const st = this.getCurrentStudent();
            if (st && this.isAuthorizedAdminAccount(st)) {
                localStorage.removeItem(this.SESSION_KEY);
            }
        } catch (e) { }
    },

    // Verifica em public.pedidos se o cliente/aluno possui pedido com status_pagamento = 'pago' para curso/certificado
    async checkCourseAccess() {
        const student = this.getCurrentStudent();
        if (!student) return { logado: false, curso_pago: false, acesso_avancado: false, pedidos_pagos: [] };

        const cleanCpf = String(student.cpf || "").replace(/\D/g, "");
        const cleanEmail = String(student.email || "").trim().toLowerCase();

        try {
            // Consulta public.pedidos onde status_pagamento = 'pago' (incluindo codigo_rastreio caso o Admin cole um link de PDF lá)
            const pedidosPagos = await this.supabaseSelect(
                "pedidos",
                `select=id,cliente_id,cliente_cpf,cliente_email,status_pagamento,codigo_rastreio,itens,valor_total,created_at&status_pagamento=eq.pago&order=id.desc&limit=200`
            );

            const meusPedidos = (pedidosPagos || []).filter(p => {
                const pCpf = String(p.cliente_cpf || "").replace(/\D/g, "");
                const pEmail = String(p.cliente_email || "").trim().toLowerCase();
                return (
                    (student.cliente_id && Number(p.cliente_id) === Number(student.cliente_id)) ||
                    (cleanCpf.length === 11 && pCpf === cleanCpf) ||
                    (cleanEmail && pEmail === cleanEmail)
                );
            });

            let cursoPago = false;
            let acessoAvancado = false;
            const paidTiers = {
                CERT_20H: null,
                CERT_40H: null,
                CERT_75H: null
            };

            meusPedidos.forEach(p => {
                const itens = Array.isArray(p.itens) ? p.itens : [];
                itens.forEach(it => {
                    const idStr = String((it && it.id) || "").toUpperCase();
                    const titStr = String((it && it.titulo) || "").toLowerCase();

                    if (idStr === "CERT_20H" || ((titStr.includes("curso") || titStr.includes("certificado")) && (titStr.includes("20h") || titStr.includes("20 horas")))) {
                        cursoPago = true;
                        if (!paidTiers.CERT_20H) {
                            paidTiers.CERT_20H = {
                                pedido_id: p.id,
                                titulo: it.titulo || "Certificado Curso Básico 20h",
                                valor: it.preco_unit || p.valor_total,
                                data_compra: p.created_at,
                                link_arquivo_admin: p.codigo_rastreio || "",
                                codigo_validacao: `TAGS-20H-${p.id}`
                            };
                        }
                    }
                    if (idStr === "CERT_40H" || ((titStr.includes("curso") || titStr.includes("certificado")) && (titStr.includes("40h") || titStr.includes("40 horas")))) {
                        cursoPago = true;
                        if (!paidTiers.CERT_40H) {
                            paidTiers.CERT_40H = {
                                pedido_id: p.id,
                                titulo: it.titulo || "Certificado Curso Básico 40h",
                                valor: it.preco_unit || p.valor_total,
                                data_compra: p.created_at,
                                link_arquivo_admin: p.codigo_rastreio || "",
                                codigo_validacao: `TAGS-40H-${p.id}`
                            };
                        }
                    }
                    if (idStr === "CERT_75H" || ((titStr.includes("curso") || titStr.includes("certificado")) && (titStr.includes("75h") || titStr.includes("75 horas")))) {
                        cursoPago = true;
                        acessoAvancado = true;
                        if (!paidTiers.CERT_75H) {
                            paidTiers.CERT_75H = {
                                pedido_id: p.id,
                                titulo: it.titulo || "Certificado Curso Básico 75h",
                                valor: it.preco_unit || p.valor_total,
                                data_compra: p.created_at,
                                link_arquivo_admin: p.codigo_rastreio || "",
                                codigo_validacao: `TAGS-75H-${p.id}`
                            };
                        }
                    }
                    if (titStr.includes("avan") || titStr.includes("mentoria")) {
                        cursoPago = true;
                        acessoAvancado = true;
                    }
                });
            });

            return {
                logado: true,
                aluno: student,
                curso_pago: cursoPago,
                acesso_avancado: acessoAvancado,
                paid_tiers: paidTiers,
                pedidos_pagos: meusPedidos
            };
        } catch (e) {
            console.warn("Aviso ao verificar pedidos pagos:", e);
            return {
                logado: true,
                aluno: student,
                curso_pago: Boolean(student.curso_pago),
                acesso_avancado: Boolean(student.curso_pago),
                paid_tiers: { CERT_20H: null, CERT_40H: null, CERT_75H: null },
                pedidos_pagos: []
            };
        }
    },

    // Gera o pedido em public.pedidos, QR Code PIX e Link de Cartão até 2x (sem boleto) no Mercado Pago
    async createCertificatePix({ nome, cpf, email, telefone, opcao_id }) {
        return this.supabaseRpc("curso_criar_pix_certificado", {
            p_nome: nome,
            p_cpf: cpf,
            p_email: email,
            p_telefone: telefone,
            p_opcao_id: opcao_id
        });
    },

    // Verifica o pagamento no Mercado Pago / public.pedidos e dá baixa automática
    async checkCertificatePix({ pedido_id, payment_id }) {
        return this.supabaseRpc("curso_verificar_pix_certificado", {
            p_pedido_id: Number(pedido_id),
            p_payment_id: payment_id ? String(payment_id) : null
        });
    },

    // Dispara automaticamente a solicitação e confirmação de pagamento para o Admin
    // (1. Atualiza status em curso_certificados / chamados_suporte no Supabase,
    //  2. Envia notificação automática via Google Apps Script vinculado ao e-mail rmc.tec.cia@gmail.com)
    async notifyAdminCertificateRequest(certData) {
        const resumo = [
            `SOLICITAÇÃO DE CERTIFICADO PAGO - TAGSINFOR`,
            `Pedido Loja: #${certData.pedido_id || "-"}`,
            `Status do Pagamento: PAGO E CONFIRMADO (Mercado Pago)`,
            `ID Pagamento MP: ${certData.payment_id || "Confirmado na Loja"}`,
            `Código de Validação: ${certData.codigo_validacao || "-"}`,
            `Certificado: ${certData.titulo || certData.carga_horaria || "-"}`,
            `Valor Pago: R$ ${Number(certData.valor || 0).toFixed(2).replace(".", ",")}`,
            `Aluno(a): ${certData.nome || "-"}`,
            `CPF: ${certData.cpf || "-"}`,
            `WhatsApp do Aluno: ${certData.telefone || "-"}`,
            `E-mail do Aluno: ${certData.email || "-"}`,
            `Progresso Concluído: ${certData.progresso_texto || "100% concluído"}`
        ].join("\n");

        // 1. Registra um chamado/aviso automático na tabela chamados_suporte da Loja para aparecer no Admin da Loja
        if (this.isSupabaseConfigured()) {
            this.supabaseInsert("chamados_suporte", {
                pedido_id: certData.pedido_id ? Number(certData.pedido_id) : null,
                cliente_nome: certData.nome || "Aluno Curso",
                cliente_whatsapp: certData.telefone || "",
                cliente_email: certData.email || "",
                assunto: `🎓 EMITIR CERTIFICADO PAGO (${certData.hours_label || certData.titulo}) - Pedido #${certData.pedido_id || ""}`,
                mensagem: resumo,
                status: "aberto"
            }).catch(() => { });
        }

        // 2. Dispara automaticamente em background para o Google Apps Script (vinculado a rmc.tec.cia@gmail.com)
        try {
            const params = new URLSearchParams();
            params.set("tipo", "certificado");
            params.set("Assunto", `CERTIFICADO PAGO #${certData.pedido_id || ""} - ${certData.nome || ""} (${certData.titulo || ""})`);
            params.set("nome", certData.nome || "");
            params.set("cpf", certData.cpf || "");
            params.set("email", certData.email || "");
            params.set("telefone", certData.telefone || "");
            params.set("carga_horaria", `${certData.titulo || ""} [PAGO - Pedido #${certData.pedido_id || ""} | Cód: ${certData.codigo_validacao || ""}]`);
            params.set("nome_pagador", `PAGO MERCADO PAGO (Pedido #${certData.pedido_id || ""} - R$ ${Number(certData.valor || 0).toFixed(2)})`);
            params.set("detalhes", resumo);

            await fetch(window.APP_CONFIG.SCRIPT_URL, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: params.toString()
            });
        } catch (e) {
            console.warn("Aviso ao disparar notificação automática:", e);
        }

        return true;
    },

    // =========================================================================
    // EMISSÃO, CONSULTA E VALIDAÇÃO DE CERTIFICADOS OFICIAIS (SUPABASE)
    // =========================================================================
    async saveOfficialCertificate(certPayload) {
        if (!this.isSupabaseConfigured()) return false;
        const codigo = String(certPayload.codigo || "").trim().toUpperCase();
        if (!codigo) throw new Error("Informe o Código Único do Certificado.");

        const baseUrl = this.getBaseUrl();
        const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
        const cleanCpf = String(certPayload.cpf || "").replace(/\D/g, "");
        const nowIso = new Date().toISOString();

        const recordData = {
            codigo: codigo,
            pedido_id: certPayload.pedido_id || null,
            tier_id: certPayload.tier_id || "",
            nome: (certPayload.nome || "").trim(),
            cpf: cleanCpf,
            email: (certPayload.email || "").trim().toLowerCase(),
            telefone: (certPayload.telefone || "").trim(),
            curso: (certPayload.curso || "Informática Básica").trim(),
            carga_horaria: (certPayload.carga_horaria || "75 HORAS").trim(),
            instrutor: (certPayload.instrutor || "Ricardo Matos Campos").trim(),
            data_emissao: (certPayload.data_emissao || "").trim(),
            titulo_verso: (certPayload.titulo_verso || "Conteúdo Programático").trim(),
            modulos: Array.isArray(certPayload.modulos) ? certPayload.modulos : [],
            observacoes_verso: (certPayload.observacoes_verso || "").trim(),
            status: "emitido",
            emitido_em: nowIso
        };

        // 1. Salva pelo código único para validação instantânea via QR Code (validar.html?id=...)
        const respCode = await fetch(`${baseUrl}/rest/v1/config_loja?on_conflict=chave`, {
            method: "POST",
            headers: {
                "apikey": key,
                "Authorization": `Bearer ${key}`,
                "Content-Type": "application/json",
                "Prefer": "resolution=merge-duplicates,return=minimal"
            },
            body: JSON.stringify({
                chave: `cert_oficial_${codigo}`,
                updated_at: nowIso,
                dados: recordData
            })
        });

        // 2. Se tiver CPF ou Pedido, vincula também para aparecer automaticamente na conta do aluno
        if (cleanCpf.length === 11) {
            const tierKey = recordData.carga_horaria.includes("20")
                ? "CERT_20H"
                : recordData.carga_horaria.includes("40")
                    ? "CERT_40H"
                    : "CERT_75H";

            await fetch(`${baseUrl}/rest/v1/config_loja?on_conflict=chave`, {
                method: "POST",
                headers: {
                    "apikey": key,
                    "Authorization": `Bearer ${key}`,
                    "Content-Type": "application/json",
                    "Prefer": "resolution=merge-duplicates,return=minimal"
                },
                body: JSON.stringify({
                    chave: `cert_aluno_${cleanCpf}_${tierKey}`,
                    updated_at: nowIso,
                    dados: recordData
                })
            }).catch(() => { });
        }

        return respCode.ok;
    },

    async getOfficialCertificateByCode(codigo) {
        if (!this.isSupabaseConfigured() || !codigo) return null;
        const cleanCode = String(codigo).trim().toUpperCase();

        try {
            const rows = await this.supabaseSelect(
                "config_loja",
                `select=dados,updated_at&chave=eq.${encodeURIComponent(`cert_oficial_${cleanCode}`)}&limit=1`
            );
            if (rows && rows.length > 0 && rows[0].dados) {
                return rows[0].dados;
            }
        } catch (e) { }

        // Fallback: verifica também se existe um pedido pago correspondente a TAGS-20H-<id>, TAGS-40H-<id>, TAGS-75H-<id>
        const matchPed = cleanCode.match(/^TAGS-(?:20H|40H|75H)-(\d+)$/i);
        if (matchPed) {
            try {
                const pedId = Number(matchPed[1]);
                const peds = await this.supabaseSelect(
                    "pedidos",
                    `select=id,cliente_nome,cliente_cpf,cliente_email,cliente_whatsapp,status_pagamento,itens,created_at&id=eq.${pedId}&limit=1`
                );
                if (peds && peds.length > 0 && String(peds[0].status_pagamento).toLowerCase() === "pago") {
                    const p = peds[0];
                    const item = (Array.isArray(p.itens) && p.itens[0]) || {};
                    const tit = String(item.titulo || "");
                    const carga = tit.includes("20") ? "20 HORAS" : tit.includes("40") ? "40 HORAS" : "75 HORAS";
                    return {
                        codigo: cleanCode,
                        pedido_id: p.id,
                        nome: p.cliente_nome,
                        cpf: p.cliente_cpf,
                        email: p.cliente_email,
                        telefone: p.cliente_whatsapp,
                        curso: "Informática Básica",
                        carga_horaria: carga,
                        instrutor: "Ricardo Matos Campos",
                        data_emissao: new Date(p.created_at).toLocaleDateString("pt-BR", {
                            timeZone: "America/Manaus",
                            day: "2-digit",
                            month: "long",
                            year: "numeric"
                        }),
                        status: "emitido"
                    };
                }
            } catch (e) { }
        }

        return null;
    },

    async getStudentIssuedCertificates(cpf) {
        const cleanCpf = String(cpf || "").replace(/\D/g, "");
        const result = { CERT_20H: null, CERT_40H: null, CERT_75H: null };
        if (!this.isSupabaseConfigured() || cleanCpf.length !== 11) return result;

        try {
            const rows = await this.supabaseSelect(
                "config_loja",
                `select=chave,dados&chave=like.${encodeURIComponent(`cert_aluno_${cleanCpf}_%`)}&limit=10`
            );
            (rows || []).forEach(r => {
                if (r.chave.endsWith("_CERT_20H")) result.CERT_20H = r.dados;
                if (r.chave.endsWith("_CERT_40H")) result.CERT_40H = r.dados;
                if (r.chave.endsWith("_CERT_75H")) result.CERT_75H = r.dados;
            });
        } catch (e) { }
        return result;
    },

    // Busca todos os certificados válidos/emitidos ou pagos vinculados a um CPF (para consulta pública por CPF)
    async getOfficialCertificatesByCpf(cpfRaw) {
        const cleanCpf = String(cpfRaw || "").replace(/\D/g, "");
        if (!this.isSupabaseConfigured() || cleanCpf.length !== 11) return [];

        const certMap = new Map();

        // 1. Busca certificados emitidos oficialmente na conta do aluno (cert_aluno_<cpf>_%)
        try {
            const rows = await this.supabaseSelect(
                "config_loja",
                `select=chave,dados,updated_at&chave=like.${encodeURIComponent(`cert_aluno_${cleanCpf}_%`)}&limit=20`
            );
            (rows || []).forEach(r => {
                if (r.dados && r.dados.codigo) {
                    certMap.set(String(r.dados.codigo).toUpperCase(), r.dados);
                }
            });
        } catch (e) { }

        // 2. Busca também registros em cert_oficial_% que tenham este CPF
        try {
            const rowsOficiais = await this.supabaseSelect(
                "config_loja",
                `select=chave,dados,updated_at&chave=like.cert_oficial_%25&order=updated_at.desc&limit=200`
            );
            (rowsOficiais || []).forEach(r => {
                if (r.dados && String(r.dados.cpf || "").replace(/\D/g, "") === cleanCpf && r.dados.codigo) {
                    const cod = String(r.dados.codigo).toUpperCase();
                    if (!certMap.has(cod)) certMap.set(cod, r.dados);
                }
            });
        } catch (e) { }

        // 3. Busca também pedidos pagos em public.pedidos para este CPF
        try {
            const peds = await this.supabaseSelect(
                "pedidos",
                `select=id,cliente_nome,cliente_cpf,cliente_email,cliente_whatsapp,status_pagamento,itens,created_at&order=id.desc&limit=300`
            );
            (peds || []).forEach(p => {
                const pCpf = String(p.cliente_cpf || "").replace(/\D/g, "");
                const stPag = String(p.status_pagamento || "").toLowerCase();
                if (pCpf === cleanCpf && (stPag === "pago" || stPag === "approved")) {
                    const itens = Array.isArray(p.itens) ? p.itens : [];
                    itens.forEach(it => {
                        const idStr = String((it && it.id) || "").toUpperCase();
                        const titStr = String((it && it.titulo) || "").toLowerCase();
                        if (idStr.startsWith("CERT_") || titStr.includes("certificado") || titStr.includes("curso")) {
                            const carga = (idStr === "CERT_20H" || titStr.includes("20"))
                                ? "20 HORAS"
                                : (idStr === "CERT_40H" || titStr.includes("40"))
                                    ? "40 HORAS"
                                    : "75 HORAS";
                            const tagHoras = carga.split(" ")[0] + "H";
                            const codPadrao = `TAGS-${tagHoras}-${p.id}`;

                            // Evita duplicar caso já exista um emitido para a mesma carga horária
                            const jaTemMesmaCarga = Array.from(certMap.values()).some(
                                c => String(c.carga_horaria || "").toUpperCase() === carga
                            );
                            if (!certMap.has(codPadrao) && !jaTemMesmaCarga) {
                                certMap.set(codPadrao, {
                                    codigo: codPadrao,
                                    pedido_id: p.id,
                                    nome: p.cliente_nome || "Aluno",
                                    cpf: cleanCpf,
                                    email: p.cliente_email || "",
                                    telefone: p.cliente_whatsapp || "",
                                    curso: "Informática Básica",
                                    carga_horaria: carga,
                                    instrutor: "Ricardo Matos Campos",
                                    data_emissao: new Date(p.created_at).toLocaleDateString("pt-BR", {
                                        timeZone: "America/Manaus",
                                        day: "2-digit",
                                        month: "long",
                                        year: "numeric"
                                    }),
                                    status: "emitido"
                                });
                            }
                        }
                    });
                }
            });
        } catch (e) { }

        // Ordena por carga horária (20h -> 40h -> 75h)
        return Array.from(certMap.values()).sort((a, b) => {
            const hA = parseInt(String(a.carga_horaria || "0"), 10) || 0;
            const hB = parseInt(String(b.carga_horaria || "0"), 10) || 0;
            return hA - hB;
        });
    },

    async listCertificateQueue() {
        if (!this.isSupabaseConfigured()) return [];
        const queue = [];

        try {
            const [pedidos, emitidosRows] = await Promise.all([
                this.supabaseSelect(
                    "pedidos",
                    `select=id,cliente_nome,cliente_cpf,cliente_email,cliente_whatsapp,status_pagamento,itens,valor_total,created_at&order=id.desc&limit=150`
                ).catch(() => []),
                this.supabaseSelect(
                    "config_loja",
                    `select=chave,dados&chave=like.cert_oficial_%25&order=updated_at.desc&limit=150`
                ).catch(() => [])
            ]);

            const emitidosPorCodigo = {};
            (emitidosRows || []).forEach(r => {
                if (r.dados && r.dados.codigo) {
                    emitidosPorCodigo[String(r.dados.codigo).toUpperCase()] = r.dados;
                }
            });

            (pedidos || []).forEach(p => {
                const itens = Array.isArray(p.itens) ? p.itens : [];
                itens.forEach(it => {
                    const idStr = String((it && it.id) || "").toUpperCase();
                    const titStr = String((it && it.titulo) || "").toLowerCase();
                    if (idStr.startsWith("CERT_") || titStr.includes("certificado") || titStr.includes("curso")) {
                        const carga = (idStr === "CERT_20H" || titStr.includes("20"))
                            ? "20 HORAS"
                            : (idStr === "CERT_40H" || titStr.includes("40"))
                                ? "40 HORAS"
                                : "75 HORAS";
                        const tagHoras = carga.split(" ")[0] + "H";
                        const codigoPadrao = `TAGS-${tagHoras}-${p.id}`;
                        const jaEmitido = emitidosPorCodigo[codigoPadrao];

                        queue.push({
                            pedido_id: p.id,
                            codigo: (jaEmitido && jaEmitido.codigo) || codigoPadrao,
                            nome: p.cliente_nome || "Aluno",
                            cpf: p.cliente_cpf || "",
                            email: p.cliente_email || "",
                            telefone: p.cliente_whatsapp || "",
                            carga_horaria: carga,
                            status_pagamento: p.status_pagamento || "pendente",
                            emitido: Boolean(jaEmitido),
                            dados_emitidos: jaEmitido || null,
                            data_emissao: (jaEmitido && jaEmitido.data_emissao) || new Date(p.created_at).toLocaleDateString("pt-BR", {
                                timeZone: "America/Manaus",
                                day: "2-digit",
                                month: "long",
                                year: "numeric"
                            })
                        });
                    }
                });
            });
        } catch (e) {
            console.warn("Erro ao carregar fila de certificados:", e);
        }

        return queue;
    },

    // Carrega Avisos, Depoimentos aprovados e FAQs respondidos
    async loadLandingData() {
        if (this.isSupabaseConfigured()) {
            try {
                const [avisos, depoimentos, faq] = await Promise.all([
                    this.supabaseSelect("curso_avisos", "select=texto,link&ativo=eq.true&order=created_at.desc&limit=1"),
                    this.supabaseSelect("curso_depoimentos", "select=nome,depoimento&aprovado=eq.true&order=created_at.desc&limit=12"),
                    this.supabaseSelect("curso_faq", "select=pergunta,resposta&respondido=eq.true&order=ordem.asc,created_at.asc")
                ]);
                return { avisos, depoimentos, faq };
            } catch (err) {
                console.warn("Tabelas curso_* ainda não encontradas no Supabase; usando fallback:", err.message);
            }
        }

        const response = await fetch(window.APP_CONFIG.SCRIPT_URL);
        return response.json();
    },

    // Envia formulários da Landing Page (cadastro, lead, depoimento, faq)
    async submitForm(formData) {
        const tipo = formData.get("tipo");

        if (this.isSupabaseConfigured()) {
            if (tipo === "cadastro" || tipo === "lead") {
                return this.supabaseInsert("curso_alunos", {
                    tipo: tipo,
                    nome: formData.get("nome") || "",
                    email: formData.get("email") || "",
                    telefone: formData.get("telefone") || null
                });
            }

            if (tipo === "depoimento") {
                return this.supabaseInsert("curso_depoimentos", {
                    nome: formData.get("nome") || "",
                    email: formData.get("email") || null,
                    telefone: formData.get("telefone") || null,
                    depoimento: formData.get("depoimento") || "",
                    aprovado: false
                });
            }

            if (tipo === "faq") {
                return this.supabaseInsert("curso_faq", {
                    nome: formData.get("nome") || null,
                    email: formData.get("email") || null,
                    telefone: formData.get("telefone") || null,
                    pergunta: formData.get("pergunta") || "",
                    respondido: false
                });
            }
        }

        const response = await fetch(window.APP_CONFIG.SCRIPT_URL, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData).toString()
        });
        return response.ok;
    },

    // =========================================================================
    // GERENCIADOR DE INATIVIDADE E AUTO-LOGOUT COM AVISO PRÉVIO (ALUNO 1H / ADMIN 30M)
    // - Monitora atividade na tela (mouse, teclado, toque, rolagem) E atividade de vídeo/iframe
    // - Antes de expirar, exibe modal perguntando se o usuário deseja continuar logado
    // - Se não confirmar dentro do tempo de aviso, salva o progresso e desloga do navegador
    // =========================================================================
    _inactivityTimerId: null,
    _lastActivityTimestamp: Date.now(),
    _warningModalOpen: false,

    startInactivityMonitor({
        role = "student",
        timeoutSeconds = null,
        warningSeconds = null,
        isSessionActiveFn = null,
        isExtraActivityActiveFn = null,
        onBeforeLogoutFn = null,
        onLogoutFn = null
    } = {}) {
        if (this._inactivityTimerId) {
            clearInterval(this._inactivityTimerId);
            this._inactivityTimerId = null;
        }

        const cfg = window.APP_CONFIG || {};
        const maxIdleSec = timeoutSeconds || (role === "admin"
            ? (Number(cfg.ADMIN_IDLE_TIMEOUT_SECONDS) || 1800)
            : (Number(cfg.STUDENT_IDLE_TIMEOUT_SECONDS) || 3600));
        const warnSec = Math.min(
            warningSeconds || Number(cfg.IDLE_WARNING_SECONDS) || 120,
            Math.max(15, Math.floor(maxIdleSec / 3))
        );

        const storageKey = role === "admin" ? "tagsinfor_last_act_admin" : "tagsinfor_last_act_student";
        this._lastActivityTimestamp = Date.now();
        this._warningModalOpen = false;
        try { localStorage.setItem(storageKey, String(this._lastActivityTimestamp)); } catch (e) {}

        const registerUserActivity = (forceResetModal = false) => {
            // Enquanto o modal de aviso estiver aberto, só reseta se o usuário clicar em "Continuar Logado"
            if (this._warningModalOpen && !forceResetModal) return;
            this._lastActivityTimestamp = Date.now();
            try { localStorage.setItem(storageKey, String(this._lastActivityTimestamp)); } catch (e) {}
            if (forceResetModal) {
                this._hideInactivityWarningModal();
            }
        };

        // Eventos de interação na tela
        const activityEvents = ["mousedown", "mousemove", "keydown", "scroll", "touchstart", "click", "wheel"];
        if (!this._boundActivityHandler) {
            let lastThrottle = 0;
            this._boundActivityHandler = () => {
                const now = Date.now();
                if (now - lastThrottle > 2000) {
                    lastThrottle = now;
                    registerUserActivity(false);
                }
            };
            activityEvents.forEach(evt => {
                window.addEventListener(evt, this._boundActivityHandler, { passive: true });
            });
        }

        // Recebe eventos do player do YouTube (postMessage) quando o vídeo está reproduzindo
        if (!this._boundYtMessageHandler) {
            this._boundYtMessageHandler = (event) => {
                try {
                    if (!event.origin || (!event.origin.includes("youtube.com") && !event.origin.includes("youtu.be"))) return;
                    const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
                    // playerState === 1 significa vídeo em reprodução ativa no YouTube
                    if (data && data.event === "infoDelivery" && data.info && data.info.playerState === 1) {
                        this._ytPlayingTimestamp = Date.now();
                        registerUserActivity(false);
                    }
                } catch (e) {}
            };
            window.addEventListener("message", this._boundYtMessageHandler);
        }

        // Verifica a cada 1 segundo o tempo parado
        this._inactivityTimerId = setInterval(async () => {
            // 1. Verifica se o usuário continua logado
            const loggedIn = typeof isSessionActiveFn === "function"
                ? isSessionActiveFn()
                : (role === "admin" ? Boolean(this.getCurrentAdmin()) : Boolean(this.getCurrentStudent()));

            if (!loggedIn) {
                this._hideInactivityWarningModal();
                return;
            }

            // 2. Sincroniza atividade entre abas do mesmo navegador
            try {
                const storedTs = Number(localStorage.getItem(storageKey) || 0);
                if (storedTs > this._lastActivityTimestamp) {
                    this._lastActivityTimestamp = storedTs;
                    if (this._warningModalOpen) {
                        this._hideInactivityWarningModal();
                    }
                }
            } catch (e) {}

            // 3. Verifica se há vídeo em reprodução ou foco ativo no player de vídeo
            const activeEl = document.activeElement;
            const isVideoFocused = Boolean(
                activeEl &&
                activeEl.tagName === "IFRAME" &&
                !document.hidden &&
                document.hasFocus()
            );
            const isYtRecentlyPlaying = Boolean(
                this._ytPlayingTimestamp && (Date.now() - this._ytPlayingTimestamp < 15000)
            );
            const extraActive = typeof isExtraActivityActiveFn === "function"
                ? Boolean(isExtraActivityActiveFn())
                : false;

            if ((isVideoFocused || isYtRecentlyPlaying || extraActive) && !this._warningModalOpen) {
                registerUserActivity(false);
            }

            const elapsedSeconds = Math.floor((Date.now() - this._lastActivityTimestamp) / 1000);
            const remainingSeconds = maxIdleSec - elapsedSeconds;

            // 4. Se esgotou o tempo total -> executa logout automático com segurança
            if (remainingSeconds <= 0) {
                this._hideInactivityWarningModal();
                try {
                    if (typeof onBeforeLogoutFn === "function") {
                        await onBeforeLogoutFn();
                    }
                } catch (e) {}

                if (typeof onLogoutFn === "function") {
                    onLogoutFn();
                } else if (role === "admin") {
                    this.logoutAdmin();
                    window.location.reload();
                } else {
                    this.logoutStudent();
                    window.location.href = "index.html?login=1&motivo=inatividade";
                }
                return;
            }

            // 5. Se entrou na janela de aviso prévio (ex.: faltam 2 minutos) -> exibe modal perguntando se quer continuar logado
            if (remainingSeconds <= warnSec) {
                this._showInactivityWarningModal({
                    role,
                    remainingSeconds,
                    maxIdleMinutes: Math.round(maxIdleSec / 60),
                    onContinue: () => {
                        registerUserActivity(true);
                    },
                    onLogoutNow: async () => {
                        this._hideInactivityWarningModal();
                        try {
                            if (typeof onBeforeLogoutFn === "function") {
                                await onBeforeLogoutFn();
                            }
                        } catch (e) {}
                        if (typeof onLogoutFn === "function") {
                            onLogoutFn();
                        } else if (role === "admin") {
                            this.logoutAdmin();
                            window.location.reload();
                        } else {
                            this.logoutStudent();
                            window.location.href = "index.html?login=1";
                        }
                    }
                });
            }
        }, 1000);
    },

    _showInactivityWarningModal({ role, remainingSeconds, maxIdleMinutes, onContinue, onLogoutNow }) {
        this._warningModalOpen = true;
        let modalEl = document.getElementById("tagsinfor-idle-warning-modal");

        const mins = Math.floor(Math.max(0, remainingSeconds) / 60);
        const secs = Math.max(0, remainingSeconds) % 60;
        const timeFormatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

        if (!modalEl) {
            modalEl = document.createElement("div");
            modalEl.id = "tagsinfor-idle-warning-modal";
            modalEl.style.cssText = [
                "position:fixed",
                "inset:0",
                "background:rgba(4,18,45,0.88)",
                "backdrop-filter:blur(6px)",
                "z-index:99999",
                "display:flex",
                "align-items:center",
                "justify-content:center",
                "padding:20px",
                "font-family:'Inter','Montserrat',sans-serif"
            ].join(";");

            const roleLabel = role === "admin"
                ? `Painel Administrativo (${maxIdleMinutes} min sem atividade)`
                : `Sala de Aula (${maxIdleMinutes} min sem atividade de vídeo ou tela)`;

            modalEl.innerHTML = `
                <div style="background:#1e293b; border:1.5px solid #f59e0b; border-radius:16px; max-width:440px; width:100%; padding:28px 24px; text-align:center; color:#f8fafc; box-shadow:0 25px 60px rgba(0,0,0,0.7);">
                    <div style="width:54px; height:54px; border-radius:50%; background:rgba(245,158,11,0.16); color:#fbbf24; display:inline-flex; align-items:center; justify-content:center; font-size:24px; margin-bottom:14px;">
                        <i class="fa-solid fa-clock-rotate-left"></i>
                    </div>
                    <h3 style="font-size:19px; color:#fde68a; margin:0 0 8px 0;">Você ainda está aí?</h3>
                    <p style="font-size:13.5px; color:#cbd5e1; line-height:1.5; margin:0 0 14px 0;">
                        Detectamos inatividade na <strong>${roleLabel}</strong>.<br>
                        Por segurança, sua sessão será encerrada automaticamente em:
                    </p>
                    <div id="tagsinfor-idle-countdown" style="font-size:30px; font-weight:800; color:#fbbf24; background:#0f172a; border:1px solid rgba(245,158,11,0.4); border-radius:10px; padding:10px 18px; display:inline-block; margin-bottom:18px; letter-spacing:1.5px;">
                        ${timeFormatted}
                    </div>
                    <p style="font-size:12.5px; color:#94a3b8; margin:0 0 18px 0;">
                        Deseja continuar logado(a)?
                    </p>
                    <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                        <button type="button" id="btn-idle-continue" style="flex:1; min-width:170px; padding:12px 16px; border:none; border-radius:8px; background:#22c55e; color:#fff; font-weight:700; font-size:13.5px; cursor:pointer;">
                            <i class="fa-solid fa-circle-check"></i> Sim, Continuar Logado
                        </button>
                        <button type="button" id="btn-idle-logout" style="padding:12px 16px; border:1px solid #475569; border-radius:8px; background:#0f172a; color:#cbd5e1; font-weight:600; font-size:13px; cursor:pointer;">
                            Sair Agora
                        </button>
                    </div>
                </div>
            `;
            document.body.appendChild(modalEl);

            modalEl.querySelector("#btn-idle-continue").addEventListener("click", () => {
                if (typeof onContinue === "function") onContinue();
            });
            modalEl.querySelector("#btn-idle-logout").addEventListener("click", () => {
                if (typeof onLogoutNow === "function") onLogoutNow();
            });
        } else {
            const countEl = document.getElementById("tagsinfor-idle-countdown");
            if (countEl) countEl.textContent = timeFormatted;
        }
    },

    _hideInactivityWarningModal() {
        this._warningModalOpen = false;
        const modalEl = document.getElementById("tagsinfor-idle-warning-modal");
        if (modalEl) {
            modalEl.remove();
        }
    }
};
