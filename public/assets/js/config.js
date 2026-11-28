window.APP_CONFIG = {
    // =========================================================================
    // CONFIGURAÇÃO DO SUPABASE (Mesmo banco da sua Loja: Lojatagsinfor 2.0)
    // =========================================================================
    SUPABASE_URL: "https://ikqtsfpydfyygheixkru.supabase.co",
    SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrcXRzZnB5ZGZ5eWdoZWl4a3J1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0NTg4NDUsImV4cCI6MjEwOTAzNDg0NX0.zcWsYC1l8zjr7h3Ea1w_nfTE6Fb9jxB9_ag43GbIc7g",

    // Fallback legado
    SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwICJpxYs6JVOO5Htck3L4zEylMj01CyDnzOQxvBZP6UJXSi4CHU74sG9TjauAfqdzt/exec",

    // Dados de contato
    WHATSAPP_NUMBER: "5592994901349",
    PIX_KEY: "(92) 99490-1349"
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
                throw new Error("A função do PIX ainda não foi criada no Supabase. Rode a versão atualizada do arquivo supabase_curso.sql no SQL Editor do Supabase e tente novamente.");
            }
            throw new Error(`Erro RPC ${fnName} (${response.status}): ${errText}`);
        }
        return response.json();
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
    }
};
