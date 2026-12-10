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

    // URL pública oficial usada no QR Code do certificado para validação instantânea (URL limpa sem .html)
    PUBLIC_VALIDATOR_URL: "https://tagsinfor.com.br/validar",

    // Analytics externo opcional (cole seus IDs quando criar as contas gratuitas):
    // - Google Analytics 4: ex. "G-XXXXXXXXXX" (separa automaticamente traffic_type: internal vs external)
    // - Microsoft Clarity: ex. "abcd1234ef" (separa automaticamente visitor_segment: admin_owner vs public_visitor)
    GA4_MEASUREMENT_ID: "G-SMN5MT0T0Q",
    CLARITY_PROJECT_ID: "",

    // Tempo mínimo (em segundos) assistindo ao vídeo / estudando a aula para liberar a conclusão (60s = 1 minuto)
    MIN_LESSON_SECONDS: 60,

    // Última aula liberada com conteúdo completo (vídeo + apostila atualizados).
    // Aulas posteriores exibem automaticamente o aviso convidativo de "Em Breve / Atualização".
    // Para liberar novas aulas no futuro, basta atualizar este ID (ex.: "2-7", "3-1" ou null para liberar tudo).
    LAST_AVAILABLE_LESSON_ID: "2-6",

    // Limite de Inatividade e Segurança de Sessão do Aluno:
    // - 1 hora (3600s) sem atividade de tela ou vídeo -> avisa 2 minutos antes (120s) se quer continuar logado
    STUDENT_IDLE_TIMEOUT_SECONDS: 3600,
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

    // Padroniza nomes para Title Case Elegante ("RONALDO MATOS CAMPOS" -> "Ronaldo Matos Campos")
    // em todo o ecossistema (Loja, Curso, Certificado e Validador)
    formatProperName(rawName) {
        const limpo = String(rawName || "").trim().replace(/\s+/g, " ");
        if (!limpo) return "";
        const prep = new Set(["de", "da", "do", "das", "dos", "e"]);
        return limpo
            .toLowerCase()
            .split(" ")
            .map((w, idx) => (idx > 0 && prep.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
            .join(" ");
    },

    formatCpfMask(rawCpf) {
        const d = String(rawCpf || "").replace(/\D/g, "");
        if (d.length !== 11) return String(rawCpf || "").trim();
        return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9, 11)}`;
    },

    // Máscara progressiva de CPF enquanto o aluno digita (000.000.000-00)
    formatCpfTyping(rawValue) {
        let v = String(rawValue || "").replace(/\D/g, "").slice(0, 11);
        if (v.length > 9) return v.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, "$1.$2.$3-$4");
        if (v.length > 6) return v.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3");
        if (v.length > 3) return v.replace(/(\d{3})(\d{1,3})/, "$1.$2");
        return v;
    },

    // Validação matemática oficial de CPF (Receita Federal — Módulo 11) + bloqueio de sequências repetidas
    isValidCpf(rawCpf) {
        const cpf = String(rawCpf || "").replace(/\D/g, "");
        if (cpf.length !== 11) return false;
        if (/^(\d)\1{10}$/.test(cpf)) return false;

        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += parseInt(cpf.charAt(i), 10) * (10 - i);
        }
        let d1 = (sum * 10) % 11;
        if (d1 === 10 || d1 === 11) d1 = 0;
        if (d1 !== parseInt(cpf.charAt(9), 10)) return false;

        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += parseInt(cpf.charAt(i), 10) * (11 - i);
        }
        let d2 = (sum * 10) % 11;
        if (d2 === 10 || d2 === 11) d2 = 0;
        return d2 === parseInt(cpf.charAt(10), 10);
    },

    // Validação rigorosa de E-mail (RFC + detector de erros de digitação + bloqueio de domínios descartáveis)
    validateEmail(rawEmail) {
        const email = String(rawEmail || "").trim().toLowerCase();
        if (!email || email.length > 254) {
            return { valid: false, email, error: "Informe um e-mail válido.", suggestion: "" };
        }
        if (/\s/.test(email) || email.includes("..")) {
            return { valid: false, email, error: "O e-mail contém espaços ou pontos inválidos.", suggestion: "" };
        }
        const emailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
        if (!emailRegex.test(email)) {
            return { valid: false, email, error: "Formato de e-mail inválido (ex.: nome@gmail.com).", suggestion: "" };
        }

        const parts = email.split("@");
        const localPart = parts[0];
        const domain = parts[1];
        const tld = domain.split(".").pop() || "";
        if (tld.length < 2 || !/^[a-z]{2,24}$/.test(tld)) {
            return { valid: false, email, error: "Domínio de e-mail inválido.", suggestion: "" };
        }

        const typoDomains = {
            "gamil.com": "gmail.com",
            "gmial.com": "gmail.com",
            "gmal.com": "gmail.com",
            "gmali.com": "gmail.com",
            "gnail.com": "gmail.com",
            "gmai.com": "gmail.com",
            "gmail.con": "gmail.com",
            "gmail.co": "gmail.com",
            "gmail.cm": "gmail.com",
            "gmail.com.br": "gmail.com",
            "hotmial.com": "hotmail.com",
            "hotmal.com": "hotmail.com",
            "hotamil.com": "hotmail.com",
            "hotmaill.com": "hotmail.com",
            "hotmail.con": "hotmail.com",
            "hotmail.co": "hotmail.com",
            "outlok.com": "outlook.com",
            "outllok.com": "outlook.com",
            "outook.com": "outlook.com",
            "outlook.con": "outlook.com",
            "yaho.com": "yahoo.com",
            "yaho.com.br": "yahoo.com.br",
            "yahoo.con": "yahoo.com",
            "iclod.com": "icloud.com",
            "icoud.com": "icloud.com",
            "live.con": "live.com",
            "uol.com.b": "uol.com.br",
            "bol.com.b": "bol.com.br"
        };
        if (typoDomains[domain]) {
            const suggested = `${localPart}@${typoDomains[domain]}`;
            return {
                valid: false,
                email,
                error: `Domínio "${domain}" parece digitado errado. Você quis dizer ${suggested}?`,
                suggestion: suggested
            };
        }

        const disposableDomains = new Set([
            "mailinator.com", "yopmail.com", "10minutemail.com", "10minutemail.net",
            "guerrillamail.com", "guerrillamail.info", "guerrillamail.net", "sharklasers.com",
            "temp-mail.org", "tempmail.com", "tempmail.plus", "tmpmail.org", "tmpmail.net",
            "throwawaymail.com", "trashmail.com", "trashmail.net", "getnada.com", "nada.email",
            "maildrop.cc", "fakeinbox.com", "dispostable.com", "mohmal.com", "mintemail.com",
            "emailondeck.com", "burnermail.io", "getairmail.com", "mailnesia.com",
            "inboxbear.com", "tempr.email", "discard.email", "spamgourmet.com", "example.com", "teste.com"
        ]);
        if (disposableDomains.has(domain)) {
            return {
                valid: false,
                email,
                error: "E-mails temporários ou descartáveis não são permitidos. Use seu e-mail real.",
                suggestion: ""
            };
        }

        return { valid: true, email, error: "", suggestion: "" };
    },

    // Valida Nome Completo (mínimo Nome + Sobrenome, apenas letras válidas)
    isValidFullName(rawName) {
        const cleaned = String(rawName || "").trim().replace(/\s+/g, " ");
        if (cleaned.length < 5) return false;
        if (/[0-9@#$%^&*()_+=\[\]{};:"\\|<>/?~]/.test(cleaned)) return false;
        const words = cleaned.split(" ").filter(Boolean);
        if (words.length < 2) return false;
        const substantialWords = words.filter(w => w.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, "").length >= 2);
        return substantialWords.length >= 2;
    },

    // Máscara progressiva de WhatsApp brasileiro: (92) 99999-9999
    formatBrazilPhoneTyping(rawPhone) {
        let d = String(rawPhone || "").replace(/\D/g, "");
        if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
        d = d.slice(0, 11);
        if (d.length > 10) return d.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
        if (d.length > 6) return d.replace(/(\d{2})(\d{4})(\d{1,4})/, "($1) $2-$3");
        if (d.length > 2) return d.replace(/(\d{2})(\d{1,5})/, "($1) $2");
        if (d.length > 0) return `(${d}`;
        return "";
    },

    // Valida telefone/WhatsApp brasileiro (DDD válido + 10 ou 11 dígitos, sem repetidos)
    isValidBrazilPhone(rawPhone) {
        let d = String(rawPhone || "").replace(/\D/g, "");
        if ((d.length === 12 || d.length === 13) && d.startsWith("55")) d = d.slice(2);
        if (d.length !== 10 && d.length !== 11) return false;
        if (/^(\d)\1+$/.test(d)) return false;
        const validDdds = new Set([
            "11","12","13","14","15","16","17","18","19",
            "21","22","24","27","28",
            "31","32","33","34","35","37","38",
            "41","42","43","44","45","46","47","48","49",
            "51","53","54","55",
            "61","62","63","64","65","66","67","68","69",
            "71","73","74","75","77","79",
            "81","82","83","84","85","86","87","88","89",
            "91","92","93","94","95","96","97","98","99"
        ]);
        const ddd = d.slice(0, 2);
        if (!validDdds.has(ddd)) return false;
        const subscriber = d.slice(2);
        if (/^(\d)\1+$/.test(subscriber)) return false;
        if (d.length === 11 && d.charAt(2) !== "9") return false;
        return true;
    },

    // Escape seguro para prevenção de XSS ao injetar texto dinâmico em templates HTML
    escapeHtml(str) {
        return String(str == null ? "" : str).replace(/[&<>"']/g, ch => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            "\"": "&quot;",
            "'": "&#39;"
        }[ch] || ch));
    },

    // Detecta se está rodando localmente (Live Server / file://) para manter navegação funcional sem Netlify
    isLocalStaticEnv() {
        const proto = window.location.protocol || "";
        const host = window.location.hostname || "";
        return proto === "file:" || host === "localhost" || host === "127.0.0.1";
    },

    // Gera URL limpa em produção (/aulas, /validar, /certificado, /) e .html em Live Server local
    pageUrl(pageName, queryString = "") {
        const clean = String(pageName || "").replace(/^\/+/, "").replace(/\.html$/i, "");
        const qs = queryString ? (queryString.startsWith("?") ? queryString : `?${queryString}`) : "";
        if (this.isLocalStaticEnv()) {
            const file = (!clean || clean === "index") ? "index.html" : `${clean}.html`;
            return `${file}${qs}`;
        }
        const path = (!clean || clean === "index") ? "/" : `/${clean}`;
        return `${path}${qs}`;
    },

    // Formata data por extenso em português no fuso oficial de Manaus (America/Manaus)
    formatManausDate(dateInput = new Date()) {
        const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
        if (Number.isNaN(d.getTime())) return "";
        return d.toLocaleDateString("pt-BR", {
            timeZone: "America/Manaus",
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    },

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
            localStorage.setItem("tagsinfor_last_act_student", String(Date.now()));
        } catch (e) { }
    },

    logoutStudent() {
        try {
            localStorage.removeItem(this.SESSION_KEY);
            localStorage.removeItem("aluno_cadastrado");
            localStorage.removeItem("tagsinfor_cert_order");
            localStorage.removeItem("tagsinfor_last_act_student");
            // Encerra o session_id atual da aba para que um próximo login/usuário
            // crie uma nova linha de visita sem sobrescrever o log do aluno anterior
            sessionStorage.removeItem("tagsinfor_visit_session_id");
            sessionStorage.removeItem("tagsinfor_visit_pages");
            sessionStorage.removeItem("tagsinfor_visit_signed_up");
            sessionStorage.removeItem("tagsinfor_visit_last_lesson");
            sessionStorage.removeItem("tagsinfor_visit_student_key");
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
        const cleanNome = this.formatProperName(nome);
        const cleanEmail = (email || "").trim().toLowerCase();
        const cleanCpf = (cpf || "").replace(/\D/g, "");
        const cleanTel = (telefone || "").trim();
        const cleanSenha = (senha || "").trim();

        const emailCheck = this.validateEmail(cleanEmail);
        if (!this.isValidFullName(cleanNome)) throw new Error("Informe seu nome completo (nome e sobrenome, sem números).");
        if (!this.isValidCpf(cleanCpf)) throw new Error("CPF inválido. Verifique os 11 números digitados.");
        if (!emailCheck.valid) throw new Error(emailCheck.error);
        if (!this.isValidBrazilPhone(cleanTel)) throw new Error("Informe um WhatsApp válido com DDD (ex.: (92) 99999-9999).");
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
        let rpcExecuted = false;
        try {
            const res = await this.supabaseRpc("curso_registrar_aluno", {
                p_nome: cleanNome,
                p_cpf: cleanCpf,
                p_email: cleanEmail,
                p_telefone: cleanTel,
                p_senha: cleanSenha,
                p_auth_uid: authUid
            });
            if (res && typeof res === "object") {
                rpcExecuted = true;
                if (res.ok && res.aluno) {
                    this.saveStudentSession(res.aluno);
                    if (typeof this.syncVisitSession === "function") {
                        this.syncVisitSession({ immediate: true, signedUp: true });
                    }
                    return res.aluno;
                }
                if (res.ok === false && res.erro) {
                    throw new Error(res.erro);
                }
            }
        } catch (e) {
            if (rpcExecuted) throw e;
            // Fallback REST direto na tabela public.clientes da Loja apenas se a RPC não existir
        }

        // 3. Grava diretamente em public.clientes (bloqueando sobrescrita de contas já cadastradas com senha!)
        let clienteId = null;
        const existentes = await this.supabaseSelect(
            "clientes",
            `select=id,cpf_cnpj,email,senha,tabela_preco&or=(email.eq.${encodeURIComponent(cleanEmail)},cpf_cnpj.eq.${encodeURIComponent(cleanCpf)},cpf_cnpj.eq.${encodeURIComponent(cpf.trim())})&limit=1`
        ).catch(() => []);

        if (existentes && existentes.length > 0) {
            const existente = existentes[0];
            if (existente.senha && String(existente.senha).trim() !== "") {
                throw new Error("Já existe uma conta cadastrada com este CPF ou E-mail. Use a aba 'Já tenho Conta' para entrar.");
            }
            clienteId = existente.id;
            await this.supabasePatch("clientes", `id=eq.${clienteId}`, {
                auth_uid: authUid || undefined,
                nome: cleanNome,
                cpf_cnpj: existente.cpf_cnpj || cleanCpf,
                email: existente.email || cleanEmail,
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
        if (typeof this.syncVisitSession === "function") {
            this.syncVisitSession({ immediate: true, signedUp: true });
        }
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

            const nomePadronizado = this.formatProperName(cli.nome);
            if (nomePadronizado && nomePadronizado !== cli.nome) {
                this.supabasePatch("clientes", `id=eq.${cli.id}`, { nome: nomePadronizado }).catch(() => { });
            }

            const alunoObj = {
                cliente_id: cli.id,
                nome: nomePadronizado || cli.nome,
                cpf: String(cli.cpf_cnpj || "").replace(/\D/g, ""),
                email: cli.email || "",
                telefone: cli.whatsapp || "",
                tabela_preco: cli.tabela_preco || "Varejo"
            };
            this.saveStudentSession(alunoObj);
            if (typeof this.syncVisitSession === "function") {
                this.syncVisitSession({ immediate: true });
            }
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
                if (typeof this.syncVisitSession === "function") {
                    this.syncVisitSession({ immediate: true });
                }
                return alunoObj;
            }
        }

        throw new Error("Conta não encontrada com este E-mail/CPF. Clique na aba 'Criar Conta Grátis' ao lado!");
    },

    // Verifica em public.pedidos se o cliente/aluno possui pedido com status_pagamento = 'pago' para curso/certificado
    async checkCourseAccess() {
        const student = this.getCurrentStudent();
        if (!student) return { logado: false, curso_pago: false, acesso_avancado: false, pedidos_pagos: [] };

        const cleanCpf = String(student.cpf || "").replace(/\D/g, "");
        const cleanEmail = String(student.email || "").trim().toLowerCase();

        try {
            // Consulta public.pedidos onde status_pagamento = 'pago' (incluindo dados do cliente titular e codigo_rastreio)
            const pedidosPagos = await this.supabaseSelect(
                "pedidos",
                `select=id,cliente_id,cliente_nome,cliente_cpf,cliente_email,cliente_whatsapp,status_pagamento,codigo_rastreio,itens,valor_total,created_at&status_pagamento=eq.pago&order=id.desc&limit=200`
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
                const orderStudentProps = {
                    nome: student.nome || p.cliente_nome || "Aluno",
                    cpf: cleanCpf || String(p.cliente_cpf || "").replace(/\D/g, ""),
                    email: cleanEmail || p.cliente_email || "",
                    telefone: student.telefone || p.cliente_whatsapp || ""
                };
                itens.forEach(it => {
                    const idStr = String((it && it.id) || "").toUpperCase();
                    const titStr = String((it && it.titulo) || "").toLowerCase();

                    if (idStr === "CERT_20H" || ((titStr.includes("curso") || titStr.includes("certificado")) && (titStr.includes("20h") || titStr.includes("20 horas")))) {
                        cursoPago = true;
                        if (!paidTiers.CERT_20H) {
                            paidTiers.CERT_20H = {
                                pedido_id: p.id,
                                opcao_id: "CERT_20H",
                                ...orderStudentProps,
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
                                opcao_id: "CERT_40H",
                                ...orderStudentProps,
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
                                opcao_id: "CERT_75H",
                                ...orderStudentProps,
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
            nome: this.formatProperName(certPayload.nome || ""),
            cpf: cleanCpf,
            email: (certPayload.email || "").trim().toLowerCase(),
            telefone: (certPayload.telefone || "").trim(),
            curso: (certPayload.curso || "Informática Básica").trim(),
            carga_horaria: (certPayload.carga_horaria || "75 HORAS").trim(),
            instrutor: this.formatProperName(certPayload.instrutor || "Ricardo Matos Campos"),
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

        // 2. Se tiver CPF ou Pedido, vincula também para aparecer automaticamente na conta do aluno e sincroniza o titular do pedido em public.pedidos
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

            if (recordData.pedido_id && recordData.nome) {
                this.supabasePatch("pedidos", `id=eq.${Number(recordData.pedido_id)}`, {
                    cliente_nome: recordData.nome,
                    cliente_cpf: cleanCpf,
                    cliente_email: recordData.email || undefined,
                    cliente_whatsapp: recordData.telefone || undefined
                }).catch(() => { });
            }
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

    // URL padrão (fallback) da assinatura manuscrita do instrutor no Supabase Storage
    INSTRUCTOR_SIGNATURE_FALLBACK_URL: "https://ikqtsfpydfyygheixkru.supabase.co/storage/v1/object/public/curso-anexos/institucional/assinatura-instrutor.png",

    // Carrega a URL da assinatura manuscrita do instrutor em public.config_loja (chave = 'curso_assinatura_instrutor')
    async loadInstructorSignatureUrl() {
        const fallback = this.INSTRUCTOR_SIGNATURE_FALLBACK_URL;
        if (!this.isSupabaseConfigured()) return fallback;
        try {
            const rows = await this.supabaseSelect(
                "config_loja",
                "select=dados&chave=eq.curso_assinatura_instrutor&limit=1"
            );
            if (rows && rows.length > 0 && rows[0].dados && typeof rows[0].dados.url === "string" && rows[0].dados.url.trim()) {
                return rows[0].dados.url.trim();
            }
        } catch (e) {
            console.warn("Aviso ao carregar curso_assinatura_instrutor do Supabase:", e);
        }
        return fallback;
    },

    // Carrega os overrides dinâmicos de aulas, vídeos, textos e anexos salvos pelo Painel Admin
    // (1 única consulta GET em public.config_loja -> chave = 'curso_aulas_conteudo')
    async loadCourseLessonsConfig() {
        if (!this.isSupabaseConfigured()) return null;
        try {
            const rows = await this.supabaseSelect(
                "config_loja",
                "select=dados,updated_at&chave=eq.curso_aulas_conteudo&limit=1"
            );
            if (rows && rows.length > 0 && rows[0].dados && typeof rows[0].dados === "object") {
                return rows[0].dados;
            }
        } catch (e) {
            console.warn("Aviso ao carregar curso_aulas_conteudo do Supabase:", e);
        }
        return null;
    },

    // Publica automaticamente o catálogo base original das 46 aulas do curso no Supabase
    // (chave = 'curso_catalogo_base') para que o Painel Admin já exiba títulos, vídeos e textos pré-preenchidos.
    // Usa hash em localStorage para reenviar apenas quando o catálogo padrão mudar.
    async publishCourseBaseCatalog(aulasMap) {
        if (!this.isSupabaseConfigured() || !aulasMap || typeof aulasMap !== "object") return false;

        const HASH_KEY = "tagsinfor_base_catalog_hash";
        const serialized = JSON.stringify(aulasMap);
        let h = 2166136261;
        for (let i = 0; i < serialized.length; i++) {
            h ^= serialized.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        const catalogHash = `v1_${Object.keys(aulasMap).length}_${serialized.length}_${(h >>> 0).toString(16)}`;

        try {
            if (localStorage.getItem(HASH_KEY) === catalogHash) {
                return true;
            }
        } catch (e) {}

        const baseUrl = this.getBaseUrl();
        const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
        const nowIso = new Date().toISOString();

        try {
            const resp = await fetch(`${baseUrl}/rest/v1/config_loja?on_conflict=chave`, {
                method: "POST",
                headers: {
                    "apikey": key,
                    "Authorization": `Bearer ${key}`,
                    "Content-Type": "application/json",
                    "Prefer": "resolution=merge-duplicates,return=minimal"
                },
                body: JSON.stringify({
                    chave: "curso_catalogo_base",
                    updated_at: nowIso,
                    dados: {
                        updated_at: nowIso,
                        aulas: aulasMap
                    }
                })
            });
            if (resp.ok) {
                try { localStorage.setItem(HASH_KEY, catalogHash); } catch (e) {}
                return true;
            }
        } catch (e) {
            console.warn("Aviso ao publicar curso_catalogo_base no Supabase:", e);
        }
        return false;
    },

    // Carrega Avisos, Depoimentos aprovados e FAQs respondidos (com suporte instantâneo via config_loja + tabelas curso_*)
    async loadLandingData() {
        if (this.isSupabaseConfigured()) {
            try {
                const [portalRows, avisosTbl, depTbl, faqTbl] = await Promise.all([
                    this.supabaseSelect("config_loja", "select=chave,dados&or=(chave.eq.curso_aviso_portal,chave.like.curso_dep_*,chave.like.curso_faq_*)&order=updated_at.desc&limit=100").catch(() => []),
                    this.supabaseSelect("curso_avisos", "select=id,texto,link,ativo&ativo=eq.true&order=created_at.desc&limit=1").catch(() => []),
                    this.supabaseSelect("curso_depoimentos", "select=id,nome,depoimento,aprovado&aprovado=eq.true&order=created_at.desc&limit=12").catch(() => []),
                    this.supabaseSelect("curso_faq", "select=id,pergunta,resposta,respondido&respondido=eq.true&order=ordem.asc,created_at.asc").catch(() => [])
                ]);

                let avisos = Array.isArray(avisosTbl) ? [...avisosTbl] : [];
                const depoimentos = Array.isArray(depTbl) ? [...depTbl] : [];
                const faq = Array.isArray(faqTbl) ? [...faqTbl] : [];

                (portalRows || []).forEach(r => {
                    const d = r.dados || {};
                    if (r.chave === "curso_aviso_portal" && d.ativo && d.texto) {
                        avisos = [{ texto: d.texto, link: d.link || "" }];
                    } else if (r.chave.startsWith("curso_dep_") && d.aprovado && d.depoimento) {
                        if (!depoimentos.some(x => x.depoimento === d.depoimento && x.nome === d.nome)) {
                            depoimentos.unshift({ nome: d.nome || "Aluno", depoimento: d.depoimento });
                        }
                    } else if (r.chave.startsWith("curso_faq_") && d.respondido && d.pergunta && d.resposta) {
                        if (!faq.some(x => x.pergunta === d.pergunta)) {
                            faq.push({ pergunta: d.pergunta, resposta: d.resposta });
                        }
                    }
                });

                if (avisos.length > 0 || depoimentos.length > 0 || faq.length > 0) {
                    return { avisos, depoimentos, faq };
                }
            } catch (err) {
                console.warn("Aviso ao consultar portal no Supabase:", err.message);
            }
        }

        const response = await fetch(window.APP_CONFIG.SCRIPT_URL);
        return response.json();
    },

    // Envia formulários da Landing Page (cadastro, lead, depoimento, faq) para o Supabase (visível no Painel Admin)
    async submitForm(formData) {
        const tipo = formData.get("tipo");

        if (this.isSupabaseConfigured()) {
            const baseUrl = this.getBaseUrl();
            const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
            const nowIso = new Date().toISOString();
            const itemId = Date.now();

            const upsertConfig = async (chave, dadosObj) => {
                const r = await fetch(`${baseUrl}/rest/v1/config_loja?on_conflict=chave`, {
                    method: "POST",
                    headers: {
                        "apikey": key,
                        "Authorization": `Bearer ${key}`,
                        "Content-Type": "application/json",
                        "Prefer": "resolution=merge-duplicates,return=minimal"
                    },
                    body: JSON.stringify({ chave, updated_at: nowIso, dados: dadosObj })
                });
                return r.ok;
            };

            if (tipo === "cadastro" || tipo === "lead") {
                const payload = {
                    id: itemId,
                    tipo: tipo,
                    nome: formData.get("nome") || "",
                    email: formData.get("email") || "",
                    telefone: formData.get("telefone") || "",
                    created_at: nowIso
                };
                this.supabaseInsert("curso_alunos", {
                    tipo: payload.tipo,
                    nome: payload.nome,
                    email: payload.email,
                    telefone: payload.telefone || null
                }).catch(() => {});
                return upsertConfig(`curso_lead_${itemId}`, payload);
            }

            if (tipo === "depoimento") {
                const payload = {
                    id: itemId,
                    nome: formData.get("nome") || "",
                    email: formData.get("email") || "",
                    telefone: formData.get("telefone") || "",
                    depoimento: formData.get("depoimento") || "",
                    aprovado: false,
                    created_at: nowIso
                };
                this.supabaseInsert("curso_depoimentos", {
                    nome: payload.nome,
                    email: payload.email || null,
                    telefone: payload.telefone || null,
                    depoimento: payload.depoimento,
                    aprovado: false
                }).catch(() => {});
                return upsertConfig(`curso_dep_${itemId}`, payload);
            }

            if (tipo === "faq") {
                const payload = {
                    id: itemId,
                    nome: formData.get("nome") || "Visitante / Aluno",
                    email: formData.get("email") || "",
                    telefone: formData.get("telefone") || "",
                    pergunta: formData.get("pergunta") || "",
                    resposta: "",
                    respondido: false,
                    created_at: nowIso
                };
                this.supabaseInsert("curso_faq", {
                    nome: payload.nome,
                    email: payload.email || null,
                    telefone: payload.telefone || null,
                    pergunta: payload.pergunta,
                    respondido: false
                }).catch(() => {});
                return upsertConfig(`curso_faq_${itemId}`, payload);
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
    // REGISTRO DE AVALIAÇÕES EAD (NOTAS DE QUIZ E PESQUISA CSAT 1 A 5 ESTRELAS)
    // Grava em public.curso_avaliacoes + fallback garantido em public.config_loja
    // (chave: "curso_eval_<timestamp>") para alimentar o Painel de KPIs do Admin
    // =========================================================================
    async saveCourseEvaluation(evalData) {
        if (!this.isSupabaseConfigured() || !evalData) return false;
        const st = this.getCurrentStudent() || {};
        const cleanCpf = String(evalData.aluno_cpf || st.cpf || "").replace(/\D/g, "");
        const cleanEmail = String(evalData.aluno_email || st.email || "").trim().toLowerCase();
        const alunoNome = this.formatProperName(evalData.aluno_nome || st.nome || "Aluno");
        const nowIso = new Date().toISOString();

        const record = {
            tipo: String(evalData.tipo || "quiz").toLowerCase(),
            modulo: Number(evalData.modulo) || 1,
            aula_id: String(evalData.aula_id || ""),
            nota: (evalData.nota !== undefined && evalData.nota !== null) ? Number(evalData.nota) : null,
            quiz_nota: (evalData.quiz_nota !== undefined && evalData.quiz_nota !== null) ? Number(evalData.quiz_nota) : null,
            comentario: evalData.comentario ? String(evalData.comentario).trim() : null,
            aluno_cpf: cleanCpf || null,
            aluno_email: cleanEmail || null,
            aluno_nome: alunoNome || null,
            created_at: nowIso
        };

        // 1. Tenta gravar diretamente na tabela dedicada public.curso_avaliacoes
        this.supabaseInsert("curso_avaliacoes", {
            tipo: record.tipo,
            modulo: record.modulo,
            aula_id: record.aula_id,
            nota: record.nota,
            quiz_nota: record.quiz_nota,
            comentario: record.comentario,
            aluno_cpf: record.aluno_cpf,
            aluno_email: record.aluno_email,
            aluno_nome: record.aluno_nome
        }).catch(() => {});

        // 2. Fallback garantido em public.config_loja (chave = curso_eval_<timestamp>)
        const baseUrl = this.getBaseUrl();
        const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
        const uniqueSuffix = `${Date.now()}_${Math.floor(Math.random() * 1000)}`;
        try {
            const resp = await fetch(`${baseUrl}/rest/v1/config_loja?on_conflict=chave`, {
                method: "POST",
                headers: {
                    "apikey": key,
                    "Authorization": `Bearer ${key}`,
                    "Content-Type": "application/json",
                    "Prefer": "resolution=merge-duplicates,return=minimal"
                },
                body: JSON.stringify({
                    chave: `curso_eval_${uniqueSuffix}`,
                    updated_at: nowIso,
                    dados: record
                })
            });
            return resp.ok;
        } catch (e) {
            console.warn("Aviso ao registrar avaliação EAD:", e);
            return false;
        }
    },

    // =========================================================================
    // GERENCIADOR DE INATIVIDADE E AUTO-LOGOUT COM AVISO PRÉVIO (ALUNO 1H)
    // - Monitora atividade real na tela (clique, teclado, toque, rolagem, movimento real do mouse)
    //   E reprodução real de vídeo (YouTube postMessage / HTML5 <video>)
    // - Preserva o timestamp entre recarregamentos/abas fechadas (se voltou após >1h, desloga na hora!)
    // - Antes de expirar, exibe modal perguntando se o usuário deseja continuar logado
    // - Se não confirmar dentro do tempo de aviso, salva o progresso e desloga do navegador
    // =========================================================================
    _inactivityTimerId: null,
    _lastActivityTimestamp: Date.now(),
    _warningModalOpen: false,
    _logoutInProgress: false,
    _ytIsPlaying: false,
    _ytLastInfoTs: 0,
    _ytLastCurrentTime: -1,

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
        const maxIdleSec = timeoutSeconds || (Number(cfg.STUDENT_IDLE_TIMEOUT_SECONDS) || 3600);
        const warnSec = Math.min(
            warningSeconds || Number(cfg.IDLE_WARNING_SECONDS) || 120,
            Math.max(15, Math.floor(maxIdleSec / 3))
        );

        const storageKey = "tagsinfor_last_act_student";
        this._warningModalOpen = false;
        this._logoutInProgress = false;
        this._ytIsPlaying = false;
        this._ytLastInfoTs = 0;
        this._ytLastCurrentTime = -1;

        const isLoggedInNow = () => {
            return typeof isSessionActiveFn === "function"
                ? Boolean(isSessionActiveFn())
                : Boolean(this.getCurrentStudent());
        };

        const executeLogout = async (fromTimeout = true) => {
            if (this._logoutInProgress) return;
            this._logoutInProgress = true;
            this._hideInactivityWarningModal();
            if (this._inactivityTimerId) {
                clearInterval(this._inactivityTimerId);
                this._inactivityTimerId = null;
            }
            try { localStorage.removeItem(storageKey); } catch (e) {}
            try {
                if (typeof onBeforeLogoutFn === "function") {
                    await onBeforeLogoutFn();
                }
            } catch (e) {}

            if (typeof onLogoutFn === "function") {
                onLogoutFn();
            } else {
                this.logoutStudent();
                window.location.href = this.pageUrl("index", fromTimeout ? "login=1&motivo=inatividade" : "login=1");
            }
        };

        // 1. Ao carregar a página, verifica se a sessão salva já passou de 1 hora (ex.: aba ficou fechada ou PC dormiu)
        let storedInitialTs = 0;
        try { storedInitialTs = Number(localStorage.getItem(storageKey) || 0); } catch (e) {}

        if (isLoggedInNow() && storedInitialTs > 0) {
            const elapsedOnLoad = Math.floor((Date.now() - storedInitialTs) / 1000);
            if (elapsedOnLoad >= maxIdleSec) {
                executeLogout(true);
                return;
            }
            this._lastActivityTimestamp = storedInitialTs;
        } else {
            this._lastActivityTimestamp = Date.now();
            if (isLoggedInNow()) {
                try { localStorage.setItem(storageKey, String(this._lastActivityTimestamp)); } catch (e) {}
            }
        }

        const registerUserActivity = (forceResetModal = false) => {
            if (!isLoggedInNow() || this._logoutInProgress) return;
            // Enquanto o modal de aviso estiver aberto, só reseta se o usuário clicar em "Continuar Logado"
            if (this._warningModalOpen && !forceResetModal) return;
            this._lastActivityTimestamp = Date.now();
            try { localStorage.setItem(storageKey, String(this._lastActivityTimestamp)); } catch (e) {}
            if (forceResetModal) {
                this._hideInactivityWarningModal();
            }
        };

        // Eventos reais de interação na tela (remove falso-positivo de foco preso em iframe)
        if (!this._boundActivityHandler) {
            let lastThrottle = 0;
            let lastMouseX = -1;
            let lastMouseY = -1;

            this._boundActivityHandler = (evt) => {
                if (evt && evt.type === "mousemove") {
                    const dx = Math.abs((evt.clientX || 0) - lastMouseX);
                    const dy = Math.abs((evt.clientY || 0) - lastMouseY);
                    if (lastMouseX >= 0 && dx < 15 && dy < 15) return;
                    lastMouseX = evt.clientX || 0;
                    lastMouseY = evt.clientY || 0;
                }
                const now = Date.now();
                if (now - lastThrottle > 2000) {
                    lastThrottle = now;
                    registerUserActivity(false);
                }
            };

            ["mousedown", "mousemove", "keydown", "scroll", "touchstart", "click", "wheel"].forEach(evtName => {
                window.addEventListener(evtName, this._boundActivityHandler, { passive: true });
            });
        }

        // Recebe eventos reais do player do YouTube (postMessage) para saber se o vídeo está REALMENTE tocando
        if (!this._boundYtMessageHandler) {
            this._boundYtMessageHandler = (event) => {
                try {
                    if (!event.origin || (!event.origin.includes("youtube.com") && !event.origin.includes("youtu.be"))) return;
                    const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
                    if (!data || data.event !== "infoDelivery" || !data.info) return;

                    if (typeof data.info.playerState === "number") {
                        if (data.info.playerState === 1) {
                            this._ytIsPlaying = true;
                            this._ytLastInfoTs = Date.now();
                            registerUserActivity(false);
                        } else if (data.info.playerState === 0 || data.info.playerState === 2 || data.info.playerState === 5 || data.info.playerState === -1) {
                            this._ytIsPlaying = false;
                        }
                    }

                    // Quando o vídeo está reproduzindo, currentTime avança continuamente
                    if (typeof data.info.currentTime === "number") {
                        if (this._ytLastCurrentTime >= 0 && data.info.currentTime > this._ytLastCurrentTime + 0.15) {
                            this._ytIsPlaying = true;
                            this._ytLastInfoTs = Date.now();
                            registerUserActivity(false);
                        }
                        this._ytLastCurrentTime = data.info.currentTime;
                    }
                } catch (e) {}
            };
            window.addEventListener("message", this._boundYtMessageHandler);
        }

        const checkInactivityTick = async () => {
            if (this._logoutInProgress) return;

            // 1. Verifica se o usuário continua logado
            if (!isLoggedInNow()) {
                this._hideInactivityWarningModal();
                return;
            }

            // 2. Sincroniza atividade entre abas do mesmo navegador (sem deixar timestamp zerado sobrescrever)
            try {
                const storedTs = Number(localStorage.getItem(storageKey) || 0);
                if (storedTs > this._lastActivityTimestamp) {
                    this._lastActivityTimestamp = storedTs;
                    if (this._warningModalOpen) {
                        this._hideInactivityWarningModal();
                    }
                } else if (storedTs === 0) {
                    localStorage.setItem(storageKey, String(this._lastActivityTimestamp));
                }
            } catch (e) {}

            // 3. Verifica SOMENTE reprodução real de vídeo (YouTube tocando ativamente ou <video> HTML5 tocando)
            const isYtActivelyPlaying = Boolean(
                this._ytIsPlaying &&
                !document.hidden &&
                this._ytLastInfoTs > 0 &&
                (Date.now() - this._ytLastInfoTs < 20000)
            );
            const extraActive = typeof isExtraActivityActiveFn === "function"
                ? Boolean(isExtraActivityActiveFn())
                : false;

            if ((isYtActivelyPlaying || extraActive) && !this._warningModalOpen) {
                registerUserActivity(false);
            }

            const elapsedSeconds = Math.floor((Date.now() - this._lastActivityTimestamp) / 1000);
            const remainingSeconds = maxIdleSec - elapsedSeconds;

            // 4. Se esgotou o tempo total (1 hora aluno / 30 min admin) -> executa logout automático com segurança
            if (remainingSeconds <= 0) {
                await executeLogout(true);
                return;
            }

            // 5. Se entrou na janela de aviso prévio (faltam 2 minutos) -> exibe modal perguntando se quer continuar logado
            if (remainingSeconds <= warnSec) {
                this._showInactivityWarningModal({
                    role,
                    remainingSeconds,
                    maxIdleMinutes: Math.round(maxIdleSec / 60),
                    onContinue: () => {
                        registerUserActivity(true);
                    },
                    onLogoutNow: async () => {
                        await executeLogout(false);
                    }
                });
            }
        };

        // Reavalia imediatamente quando o aluno volta para a aba/janela (combate throttle de abas em segundo plano)
        if (this._boundVisibilityHandler) {
            document.removeEventListener("visibilitychange", this._boundVisibilityHandler);
            window.removeEventListener("focus", this._boundVisibilityHandler);
        }
        this._boundVisibilityHandler = () => {
            if (!document.hidden) {
                checkInactivityTick();
            }
        };
        document.addEventListener("visibilitychange", this._boundVisibilityHandler);
        window.addEventListener("focus", this._boundVisibilityHandler);

        // Executa verificação imediata e depois a cada 1 segundo
        checkInactivityTick();
        this._inactivityTimerId = setInterval(checkInactivityTick, 1000);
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

            const roleLabel = `Sala de Aula (${maxIdleMinutes} min sem atividade de vídeo ou tela)`;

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

// =========================================================================
// MODAIS LEGAIS PADRONIZADOS — POLÍTICA DE PRIVACIDADE (LGPD) & TERMOS DE USO
// Disponível globalmente em index.html, aulas.html, avancado.html e validar.html
// =========================================================================
window.openLegalModal = function (tipo = "lgpd") {
    let overlay = document.getElementById("tagsinfor-legal-modal");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "tagsinfor-legal-modal";
        overlay.style.cssText = [
            "position:fixed",
            "inset:0",
            "background:rgba(2,6,23,0.85)",
            "backdrop-filter:blur(6px)",
            "z-index:100000",
            "display:flex",
            "align-items:center",
            "justify-content:center",
            "padding:20px",
            "font-family:'Inter',sans-serif"
        ].join(";");
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) window.closeLegalModal();
        });
        document.body.appendChild(overlay);
    }

    const isLgpd = tipo !== "termos";
    const wppNum = (window.APP_CONFIG && window.APP_CONFIG.WHATSAPP_NUMBER) || "5592994901349";
    const adminEmail = (window.APP_CONFIG && window.APP_CONFIG.ADMIN_EMAIL) || "rmc.tec.cia@gmail.com";

    const titleHtml = isLgpd
        ? '<i class="fa-solid fa-shield-halved" style="color:#34d399;"></i> Política de Privacidade (LGPD)'
        : '<i class="fa-solid fa-file-contract" style="color:#818cf8;"></i> Termos de Uso &amp; Certificação';

    const bodyHtml = isLgpd
        ? `
            <p style="margin-bottom:12px;">A <strong>TagsInfor</strong> respeita a sua privacidade e trata os seus dados pessoais em conformidade com a <strong>Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)</strong>.</p>
            <h4 style="color:#f8fafc; margin:14px 0 6px; font-size:14.5px;">1. Quais dados coletamos e por quê?</h4>
            <ul style="padding-left:18px; margin-bottom:12px; display:flex; flex-direction:column; gap:6px;">
                <li><strong>Nome Completo e CPF:</strong> utilizados exclusivamente para identificar sua conta de aluno, emitir seu Certificado Oficial de Conclusão (amparado pela <strong>LDB — Lei nº 9.394/1996</strong>) e permitir a validação pública de autenticidade por QR Code ou CPF (com exibição mascarada para terceiros).</li>
                <li><strong>E-mail e WhatsApp:</strong> utilizados para acesso à plataforma, sincronização da Conta Única entre a <strong>Plataforma de Cursos</strong> e a <strong>Loja TagsInfor</strong>, envio do certificado e suporte ao aluno.</li>
                <li><strong>Progresso de Estudo e Avaliações:</strong> registramos aulas concluídas, tempo de estudo, notas em atividades de fixação e avaliações de satisfação apenas para melhorar o ensino e comprovar o cumprimento da carga horária.</li>
            </ul>
            <h4 style="color:#f8fafc; margin:14px 0 6px; font-size:14.5px;">2. Compartilhamento e Segurança</h4>
            <p style="margin-bottom:12px;">Seus dados <strong>nunca são vendidos</strong> a terceiros. Pagamentos opcionais de certificados são processados de forma segura diretamente pelo <strong>Mercado Pago</strong>, sem armazenarmos dados de cartão de crédito.</p>
            <h4 style="color:#f8fafc; margin:14px 0 6px; font-size:14.5px;">3. Seus Direitos e Exclusão de Dados</h4>
            <p style="margin-bottom:4px;">Você pode solicitar a consulta, correção ou exclusão definitiva dos seus dados a qualquer momento pelo WhatsApp <a href="https://wa.me/${wppNum}" target="_blank" rel="noopener noreferrer" style="color:#34d399; font-weight:600;">(92) 99490-1349</a> ou pelo e-mail <a href="mailto:${adminEmail}" style="color:#818cf8; font-weight:600;">${adminEmail}</a>.</p>
        `
        : `
            <p style="margin-bottom:12px;">Ao utilizar a plataforma de ensino <strong>TagsInfor</strong>, você concorda com os seguintes termos transparentes de acesso e certificação:</p>
            <h4 style="color:#f8fafc; margin:14px 0 6px; font-size:14.5px;">1. Acesso 100% Gratuito às Aulas</h4>
            <p style="margin-bottom:12px;">Todo o conteúdo das videoaulas, apostilas digitais, materiais de apoio e atividades de fixação do Curso de Informática Básica é <strong>100% gratuito</strong>. O aluno pode estudar no seu próprio ritmo sem nenhuma mensalidade.</p>
            <h4 style="color:#f8fafc; margin:14px 0 6px; font-size:14.5px;">2. Emissão Opcional de Certificado Oficial</h4>
            <ul style="padding-left:18px; margin-bottom:12px; display:flex; flex-direction:column; gap:6px;">
                <li>A solicitação do Certificado Oficial de Conclusão (<strong>20 horas</strong>, <strong>40 horas</strong> ou <strong>75 horas</strong>) é totalmente <strong>opcional</strong>, sujeita a uma taxa administrativa única por certificado escolhido.</li>
                <li>Para liberação do certificado, é obrigatório cumprir as aulas e atividades de fixação correspondentes à carga horária escolhida (aproveitamento recomendado &ge; 70% nos quizzes) e ter o pagamento confirmado.</li>
                <li>Os certificados são emitidos como <strong>Curso Livre de Qualificação Profissional</strong>, amparados pela <strong>Lei nº 9.394/1996 (LDB)</strong> e Decreto nº 5.154/2004, com código único e validação pública 24h em <a href="/validar" style="color:#818cf8; font-weight:600;">tagsinfor.com.br/validar</a>.</li>
            </ul>
            <h4 style="color:#f8fafc; margin:14px 0 6px; font-size:14.5px;">3. Uso Adequado e Propriedade Intelectual</h4>
            <p style="margin-bottom:4px;">Os vídeos, apostilas e materiais disponibilizados na sala de aula são de uso pessoal do aluno para fins de estudo, sendo proibida a revenda ou redistribuição não autorizada.</p>
        `;

    overlay.innerHTML = `
        <div role="dialog" aria-modal="true" style="background:#0f172a; border:1px solid rgba(99,102,241,0.45); border-radius:16px; max-width:640px; width:100%; max-height:86vh; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 25px 60px rgba(0,0,0,0.75); color:#cbd5e1;">
            <div style="display:flex; align-items:center; justify-content:space-between; padding:18px 22px; background:#1e293b; border-bottom:1px solid rgba(255,255,255,0.08);">
                <h3 style="margin:0; font-size:17px; color:#f8fafc; display:flex; align-items:center; gap:10px;">${titleHtml}</h3>
                <button type="button" onclick="window.closeLegalModal()" aria-label="Fechar" style="width:34px; height:34px; border-radius:8px; border:1px solid rgba(255,255,255,0.14); background:rgba(15,23,42,0.8); color:#f8fafc; font-size:16px; cursor:pointer;">&times;</button>
            </div>
            <div style="padding:22px; overflow-y:auto; font-size:13.5px; line-height:1.65;">
                ${bodyHtml}
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding:14px 22px; background:#1e293b; border-top:1px solid rgba(255,255,255,0.08);">
                <div style="display:flex; gap:12px; font-size:12.5px;">
                    <a href="javascript:void(0)" onclick="window.openLegalModal('${isLgpd ? "termos" : "lgpd"}')" style="color:#818cf8; text-decoration:none; font-weight:600;">
                        ${isLgpd ? "Ver Termos de Uso & Certificação" : "Ver Política de Privacidade (LGPD)"}
                    </a>
                    <a href="/validar" style="color:#34d399; text-decoration:none; font-weight:600;">Validar Certificado</a>
                </div>
                <button type="button" onclick="window.closeLegalModal()" style="padding:9px 20px; border-radius:8px; border:none; background:#6366f1; color:#fff; font-weight:700; font-size:13px; cursor:pointer;">Entendi</button>
            </div>
        </div>
    `;
    overlay.style.display = "flex";
};

window.closeLegalModal = function () {
    const overlay = document.getElementById("tagsinfor-legal-modal");
    if (overlay) overlay.remove();
};

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        window.closeLegalModal();
    }
});

// Normalização automática de URLs limpas (remove .html na barra de endereço em produção
// e mantém links /aulas, /validar, /certificado funcionando no Live Server local)
(() => {
    // Normalização automática de URLs limpas (remove .html na barra de endereço em produção
    // e mantém links /aulas, /validar, /certificado funcionando no Live Server local)
    if (!window.CourseBackend) return;
    if (!window.CourseBackend.isLocalStaticEnv()) {
        try {
            const path = window.location.pathname || "";
            if (/\.html$/i.test(path)) {
                const cleanPath = /\/index\.html$/i.test(path) ? "/" : path.replace(/\.html$/i, "");
                window.history.replaceState(null, "", `${cleanPath}${window.location.search}${window.location.hash}`);
            }
        } catch (e) {}
    } else {
        document.addEventListener("click", (e) => {
            const link = e.target.closest("a[href]");
            if (!link) return;
            const href = link.getAttribute("href");
            if (!href || /^(https?:|mailto:|javascript:|#)/i.test(href)) return;
            const m = href.match(/^\/(aulas|avancado|certificado|validar)?(\?.*|#.*)?$/i);
            if (m) {
                e.preventDefault();
                const page = m[1] || "index";
                const rest = m[2] || "";
                const target = `${page}.html${rest}`;
                if (link.target === "_blank") {
                    window.open(target, "_blank", "noopener,noreferrer");
                } else {
                    window.location.href = target;
                }
            }
        });
    }

    // =========================================================================
    // RASTREAMENTO DE VISITAS SEPARADO (VISITANTES EXTERNOS vs. MEUS ACESSOS)
    // - Marque seu PC/celular uma única vez abrindo: https://tagsinfor.com.br/?meu_acesso=1
    //   (para desmarcar depois: ?meu_acesso=0)
    // - Registra 1 sessão leve por visitante em public.config_loja (curso_visit_<id>)
    //   separando is_owner: true/false e segment: "admin_owner" | "public_visitor"
    // - Envia a mesma separação automaticamente para GA4 e Microsoft Clarity se configurados
    // =========================================================================
    const OWNER_DEVICE_KEY = "tagsinfor_owner_device";
    const VISIT_SESSION_KEY = "tagsinfor_visit_session_id";
    const VISIT_PAGES_KEY = "tagsinfor_visit_pages";
    const VISIT_META_KEY = "tagsinfor_visit_meta";
    const VISIT_SIGNED_UP_KEY = "tagsinfor_visit_signed_up";
    const VISIT_LAST_LESSON_KEY = "tagsinfor_visit_last_lesson";
    const VISIT_STUDENT_KEY = "tagsinfor_visit_student_key";
    let visitDebounceTimer = null;

    function normalizeVisitPagePath(rawPath) {
        let p = String(rawPath || "/").trim();
        if (!p.startsWith("/")) p = `/${p}`;
        p = p.replace(/\.html$/i, "");
        if (p === "/index" || p === "") return "/";
        return p;
    }

    function getVisitContext() {
        const isLocalDev = window.CourseBackend.isLocalStaticEnv();
        let isOwner = isLocalDev;
        try {
            if (localStorage.getItem(OWNER_DEVICE_KEY) === "1") isOwner = true;
        } catch (e) {}
        const segment = isLocalDev ? "local_dev" : (isOwner ? "admin_owner" : "public_visitor");
        const trafficType = isOwner ? "internal" : "external";
        return { isLocalDev, isOwner, segment, trafficType };
    }

    function dispatchVisitSessionUpsert(options = {}) {
        const { isLocalDev, isOwner, segment, trafficType } = getVisitContext();
        if (isLocalDev || !window.CourseBackend.isSupabaseConfigured()) return;

        const params = new URLSearchParams(window.location.search);
        const student = window.CourseBackend.getCurrentStudent();
        const isLoggedIn = Boolean(student && (student.nome || student.email || student.cpf));
        const currStudentKey = isLoggedIn
            ? String((student.cpf || "").replace(/\D/g, "") || (student.email || "").trim().toLowerCase() || student.cliente_id || "")
            : "";

        let sessionId = "";
        let visitedPages = [];
        let visitMeta = {};
        let signedUpFlag = false;
        let storedLastLesson = "";

        try {
            const prevStudentKey = sessionStorage.getItem(VISIT_STUDENT_KEY) || "";
            if (prevStudentKey && currStudentKey && prevStudentKey !== currStudentKey) {
                // Troca direta de usuário na mesma aba: inicia nova sessão de visita para não sobrescrever o anterior
                sessionStorage.removeItem(VISIT_SESSION_KEY);
                sessionStorage.removeItem(VISIT_PAGES_KEY);
                sessionStorage.removeItem(VISIT_SIGNED_UP_KEY);
                sessionStorage.removeItem(VISIT_LAST_LESSON_KEY);
            }
            if (currStudentKey) {
                sessionStorage.setItem(VISIT_STUDENT_KEY, currStudentKey);
            }

            sessionId = sessionStorage.getItem(VISIT_SESSION_KEY) || "";
            if (!sessionId) {
                sessionId = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
                sessionStorage.setItem(VISIT_SESSION_KEY, sessionId);
            }

            const rawPages = JSON.parse(sessionStorage.getItem(VISIT_PAGES_KEY) || "[]");
            if (Array.isArray(rawPages)) {
                rawPages.forEach((p) => {
                    const clean = normalizeVisitPagePath(p);
                    if (!visitedPages.includes(clean)) visitedPages.push(clean);
                });
            }

            const rawMeta = sessionStorage.getItem(VISIT_META_KEY);
            visitMeta = rawMeta ? JSON.parse(rawMeta) : {};
            if (!visitMeta || typeof visitMeta !== "object") visitMeta = {};

            if (options.signedUp === true) {
                sessionStorage.setItem(VISIT_SIGNED_UP_KEY, "1");
            }
            signedUpFlag = sessionStorage.getItem(VISIT_SIGNED_UP_KEY) === "1";

            if (typeof options.lastLessonId === "string" && options.lastLessonId.trim()) {
                sessionStorage.setItem(VISIT_LAST_LESSON_KEY, options.lastLessonId.trim());
            }
            storedLastLesson = sessionStorage.getItem(VISIT_LAST_LESSON_KEY) || "";
        } catch (e) {
            if (!sessionId) {
                sessionId = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
            }
            if (options.signedUp === true) signedUpFlag = true;
            if (typeof options.lastLessonId === "string") storedLastLesson = options.lastLessonId.trim();
        }

        const currentPage = normalizeVisitPagePath(window.location.pathname || "/");
        if (!visitedPages.includes(currentPage)) {
            visitedPages.push(currentPage);
        }
        try {
            sessionStorage.setItem(VISIT_PAGES_KEY, JSON.stringify(visitedPages));
        } catch (e) {}

        // Preserva referrer e UTMs originais da chegada nesta sessão
        let refOrigin = visitMeta.referrer || "direto";
        if (!visitMeta.referrer) {
            try {
                if (document.referrer) {
                    const refUrl = new URL(document.referrer);
                    if (refUrl.hostname && refUrl.hostname !== window.location.hostname) {
                        refOrigin = refUrl.hostname;
                    }
                }
            } catch (e) {}
            visitMeta.referrer = refOrigin;
        }
        const utmSource = visitMeta.utm_source || params.get("utm_source") || "";
        const utmMedium = visitMeta.utm_medium || params.get("utm_medium") || "";
        const utmCampaign = visitMeta.utm_campaign || params.get("utm_campaign") || "";
        visitMeta.utm_source = utmSource;
        visitMeta.utm_medium = utmMedium;
        visitMeta.utm_campaign = utmCampaign;
        try {
            sessionStorage.setItem(VISIT_META_KEY, JSON.stringify(visitMeta));
        } catch (e) {}

        const nowIso = new Date().toISOString();
        const studentName = isLoggedIn ? String(student.nome || "").trim() : "";
        const studentCpf = isLoggedIn ? String(student.cpf || "").trim() : "";
        const studentEmail = isLoggedIn ? String(student.email || "").trim().toLowerCase() : "";
        const studentId = isLoggedIn && student.cliente_id !== undefined && student.cliente_id !== null
            ? student.cliente_id
            : null;

        const isClassroomPage = currentPage === "/aulas";
        const effectiveLastLesson = isClassroomPage
            ? (typeof options.lastLessonId === "string" && options.lastLessonId.trim()
                ? options.lastLessonId.trim()
                : storedLastLesson)
            : "";

        const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || "");

        const payload = {
            chave: `curso_visit_${sessionId}`,
            updated_at: nowIso,
            dados: {
                session_id: sessionId,
                is_owner: isOwner,
                segment: segment,
                traffic_type: trafficType,
                first_page: visitedPages[0] || currentPage,
                last_page: currentPage,
                pages: visitedPages,
                page_count: visitedPages.length,
                referrer: refOrigin,
                utm_source: utmSource,
                utm_medium: utmMedium,
                utm_campaign: utmCampaign,
                device: isMobile ? "mobile" : "desktop",
                logged_in: isLoggedIn,
                student_name: studentName,
                student_cpf: studentCpf,
                student_email: studentEmail,
                student_id: studentId,
                signed_up: Boolean(signedUpFlag),
                last_lesson_id: effectiveLastLesson,
                last_seen_at: nowIso
            }
        };

        const baseUrl = window.CourseBackend.getBaseUrl();
        const key = window.APP_CONFIG.SUPABASE_ANON_KEY;
        fetch(`${baseUrl}/rest/v1/config_loja?on_conflict=chave`, {
            method: "POST",
            keepalive: true,
            headers: {
                "apikey": key,
                "Authorization": `Bearer ${key}`,
                "Content-Type": "application/json",
                "Prefer": "resolution=merge-duplicates,return=minimal"
            },
            body: JSON.stringify(payload)
        }).catch(() => {});
    }

    // API pública para atualizar a visita no login, cadastro ou troca de aula (com debounce opcional)
    window.CourseBackend.syncVisitSession = function (options = {}) {
        const debounceMs = Number(options && options.debounceMs) || 0;
        if (debounceMs > 0 && !options.immediate) {
            if (visitDebounceTimer) clearTimeout(visitDebounceTimer);
            visitDebounceTimer = setTimeout(() => {
                visitDebounceTimer = null;
                dispatchVisitSessionUpsert(options);
            }, debounceMs);
            return;
        }
        if (visitDebounceTimer) {
            clearTimeout(visitDebounceTimer);
            visitDebounceTimer = null;
        }
        dispatchVisitSessionUpsert(options);
    };

    function showOwnerTagBanner(msg) {
        try {
            const existing = document.getElementById("tagsinfor-owner-tag-toast");
            if (existing) existing.remove();
            const el = document.createElement("div");
            el.id = "tagsinfor-owner-tag-toast";
            el.style.cssText = "position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#0f172a;color:#f8fafc;border:1.5px solid #c5a059;padding:12px 20px;border-radius:10px;font-family:'Inter',sans-serif;font-size:13px;font-weight:600;z-index:999999;box-shadow:0 12px 32px rgba(0,0,0,0.5);text-align:center;";
            el.textContent = msg;
            document.body.appendChild(el);
            setTimeout(() => { el.remove(); }, 5000);
        } catch (e) {}
    }

    function initAnalyticsAndVisitTracker() {
        const params = new URLSearchParams(window.location.search);
        const ownerToggle = params.get("meu_acesso");
        if (ownerToggle === "1" || ownerToggle === "true") {
            try { localStorage.setItem(OWNER_DEVICE_KEY, "1"); } catch (e) {}
            params.delete("meu_acesso");
            const nextQs = params.toString() ? `?${params.toString()}` : "";
            try { window.history.replaceState(null, "", `${window.location.pathname}${nextQs}${window.location.hash}`); } catch (e) {}
            if (document.readyState === "loading") {
                document.addEventListener("DOMContentLoaded", () => showOwnerTagBanner("✅ Dispositivo marcado como MEU ACESSO (separado dos visitantes externos)."));
            } else {
                showOwnerTagBanner("✅ Dispositivo marcado como MEU ACESSO (separado dos visitantes externos).");
            }
        } else if (ownerToggle === "0" || ownerToggle === "false") {
            try { localStorage.removeItem(OWNER_DEVICE_KEY); } catch (e) {}
            params.delete("meu_acesso");
            const nextQs = params.toString() ? `?${params.toString()}` : "";
            try { window.history.replaceState(null, "", `${window.location.pathname}${nextQs}${window.location.hash}`); } catch (e) {}
            if (document.readyState === "loading") {
                document.addEventListener("DOMContentLoaded", () => showOwnerTagBanner("ℹ️ Dispositivo voltou para modo VISITANTE EXTERNO."));
            } else {
                showOwnerTagBanner("ℹ️ Dispositivo voltou para modo VISITANTE EXTERNO.");
            }
        }

        const { isLocalDev, segment, trafficType } = getVisitContext();
        const cfg = window.APP_CONFIG || {};

        // 1. Google Analytics 4 (usa tag oficial do <head> se já carregada, ou injeta via config.js sem duplicar)
        const gaId = String(cfg.GA4_MEASUREMENT_ID || "").trim();
        if (gaId && /^G-[A-Z0-9]+$/i.test(gaId) && !isLocalDev) {
            if (!window.__tagsinforGaLoaded) {
                const gaScript = document.createElement("script");
                gaScript.async = true;
                gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
                document.head.appendChild(gaScript);
                window.dataLayer = window.dataLayer || [];
                window.gtag = function () { window.dataLayer.push(arguments); };
                window.gtag("js", new Date());
                window.gtag("config", gaId, { traffic_type: trafficType });
                window.__tagsinforGaLoaded = true;
            }
            if (typeof window.gtag === "function") {
                window.gtag("set", "user_properties", { visitor_segment: segment });
                window.gtag("set", { traffic_type: trafficType });
            }
        }

        // 2. Microsoft Clarity (se configurado em config.js)
        const clarityId = String(cfg.CLARITY_PROJECT_ID || "").trim();
        if (clarityId && !isLocalDev) {
            (function (c, l, a, r, i, t, y) {
                c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
                t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
                y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
            })(window, document, "clarity", "script", clarityId);
            window.clarity("set", "visitor_segment", segment);
            window.clarity("set", "traffic_type", trafficType);
        }

        // 3. Registro leve próprio no Supabase (1 registro por sessão de navegador, já funcionando hoje!)
        window.CourseBackend.syncVisitSession({ immediate: true });
    }

    initAnalyticsAndVisitTracker();
})();
