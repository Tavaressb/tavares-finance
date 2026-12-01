// ======================================================
// TAVARES FINANCE V6.0
// Supabase + English/Portuguese + Reports + Goals
// ======================================================

// SUPABASE CONFIGURATION

const SUPABASE_URL = "https://bokzftjqphmtpmmjfddy.supabase.co";
const SUPABASE_KEY = "sb_publishable_ec_DqAWmgAe2SeWivmjn9Q_wt6SLnao";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// STORAGE KEYS

const STORAGE_KEY = "tavares-finance-transactions";
const SETTINGS_KEY = "tavares-finance-settings";
const BUDGETS_KEY = "tavares-finance-budgets";
const GOALS_KEY = "tavares-finance-goals";
const LANGUAGE_KEY = "tavares-finance-language";

const LEGACY_KEYS = {
    transactions: STORAGE_KEY,
    budgets: BUDGETS_KEY,
    goals: GOALS_KEY
};

// APPLICATION STATE

let transactions = [];
let budgets = [];
let goals = [];

let settings = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {
    currency: "USD",
    exchangeRate: 5.00
};

let currentUser = null;
let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "en";

let financeChart = null;
let categoryChart = null;
let monthlyChart = null;
let balanceChart = null;

let editingId = null;
let editingBudgetId = null;
let editingGoalId = null;

let activeMovementGoalId = null;
let activeMovementType = "deposit";

let isAppReady = false;

const $ = id => document.getElementById(id);

// ======================================================
// TRANSLATIONS
// ======================================================

const translations = {
    en: {
        authSubtitle: "Your finances, under control.",
        email: "Email",
        password: "Password",
        login: "Sign in",
        forgotPassword: "Forgot your password?",
        or: "OR",
        noAccount: "Don't have an account?",
        createAccount: "Create account",
        alreadyAccount: "Already have an account?",
        fullName: "Full name",
        resetInstructions: "Enter your email and we will send you a password recovery link.",
        sendRecovery: "Send recovery link",
        backToLogin: "Back to login",
        newPasswordInstructions: "Choose a new password for your account.",
        newPassword: "New password",
        savePassword: "Save new password",
        workspace: "WORKSPACE",
        dashboard: "Dashboard",
        transactions: "Transactions",
        analytics: "Analytics",
        reports: "Reports",
        budgets: "Budgets",
        financialGoals: "Financial Goals",
        cloudSync: "Cloud synchronization",
        checkingConnection: "Checking connection...",
        connected: "Connected and synchronized",
        syncError: "Synchronization issue",
        syncing: "Synchronizing...",
        overview: "OVERVIEW",
        financialOverview: "Financial overview",
        dashboardDescription: "Track your financial activity at a glance.",
        totalBalance: "Total balance",
        totalIncome: "Total income",
        totalExpenses: "Total expenses",
        allTimeBalance: "Your overall balance",
        moneyReceived: "Money received",
        moneySpent: "Money spent",
        incomeVsExpenses: "Income vs. expenses",
        overallComparison: "Overall comparison",
        quickSummary: "Quick summary",
        yourFinancialNumbers: "Your financial numbers",
        income: "Income",
        expenses: "Expenses",
        netBalance: "Net balance",
        recentTransactions: "Recent transactions",
        latestActivity: "Your latest financial activity",
        viewAll: "View all",
        moneyActivity: "MONEY ACTIVITY",
        allTransactions: "All transactions",
        transactionsDescription: "Manage your income and expenses.",
        exportCsv: "Export CSV",
        searchTransactions: "Search transactions...",
        allTypes: "All types",
        allCategories: "All categories",
        clear: "Clear",
        dataInsights: "DATA INSIGHTS",
        analyticsDescription: "Understand where your money goes.",
        expensesByCategory: "Expenses by category",
        categoryDistribution: "Category distribution",
        spendingInsight: "Spending insight",
        highestExpenseCategory: "Your highest expense category",
        financialIntelligence: "FINANCIAL INTELLIGENCE",
        reportsDescription: "Compare your financial performance over time.",
        period: "Period",
        last6Months: "Last 6 months",
        last12Months: "Last 12 months",
        allTime: "All time",
        bestBalanceMonth: "Best balance month",
        highestSpendingMonth: "Highest spending month",
        periodIncome: "Period income",
        periodExpenses: "Period expenses",
        periodBalance: "Period balance",
        monthlyComparison: "Monthly comparison",
        incomeExpenseMonth: "Income and expenses by month",
        balanceEvolution: "Balance evolution",
        monthlyNetBalance: "Monthly net balance",
        monthlyDetails: "Monthly details",
        monthByMonth: "Your month-by-month results",
        month: "Month",
        spendingPlan: "SPENDING PLAN",
        budgetsDescription: "Set monthly spending limits by category.",
        addBudget: "Add budget",
        selectMonth: "Select month",
        totalBudget: "Total budget",
        totalSpent: "Total spent",
        remaining: "Remaining",
        futurePlanning: "FUTURE PLANNING",
        goalsDescription: "Build your future one step at a time.",
        createGoal: "Create goal",
        totalSaved: "Total saved",
        activeGoals: "Active goals",
        completedGoals: "Completed goals",
        goalActivity: "Goal activity",
        goalActivityDescription: "Your deposits and withdrawals",
        addTransaction: "Add transaction",
        description: "Description",
        amount: "Amount",
        type: "Type",
        category: "Category",
        date: "Date",
        cancel: "Cancel",
        saveTransaction: "Save transaction",
        monthlyLimit: "Monthly limit",
        saveBudget: "Save budget",
        goalName: "Goal name",
        goalDescription: "Description",
        targetAmount: "Target amount",
        initialAmount: "Initial amount",
        targetDate: "Target date",
        saveGoal: "Save goal",
        confirm: "Confirm",
        preferences: "PREFERENCES",
        settings: "Settings",
        exchangeRate: "USD to BRL exchange rate",
        exchangeRateHelp: "This rate is used to convert displayed values.",
        saveSettings: "Save settings",
        salary: "Salary",
        freelance: "Freelance",
        investment: "Investment",
        food: "Food",
        transport: "Transport",
        shopping: "Shopping",
        bills: "Bills",
        health: "Health",
        education: "Education",
        entertainment: "Entertainment",
        other: "Other",
        noDate: "No date",
        noTransactions: "No transactions yet.",
        addFirstTransaction: "Add your first transaction to see it here.",
        noTransactionsFound: "No transactions found.",
        changeFilters: "Try changing your filters or add a new transaction.",
        noBudgets: "No budgets for this month",
        createFirstBudget: "Create your first category budget to start tracking your spending.",
        budgetExceeded: "Budget exceeded",
        approachingLimit: "Approaching limit",
        withinBudget: "Within budget",
        spent: "Spent",
        used: "used",
        overBudget: "Over budget",
        noGoals: "No financial goals yet",
        createFirstGoal: "Create your first goal and start planning your financial future.",
        goalCompleted: "Goal completed",
        deadlinePassed: "Deadline passed",
        inProgress: "In progress",
        completed: "Completed",
        daysOverdue: "days overdue",
        dueToday: "Due today",
        dayRemaining: "day remaining",
        daysRemaining: "days remaining",
        target: "Target",
        saved: "saved",
        deposit: "Deposit",
        withdraw: "Withdraw",
        addMoney: "Add money",
        withdrawMoney: "Withdraw money",
        currentSaved: "Current saved amount",
        noGoalActivity: "No goal activity yet",
        goalActivityEmpty: "Your deposits and withdrawals will appear here.",
        withdrawal: "Withdrawal",
        noDescription: "No description added.",
        monthlyTarget: "Monthly target",
        remainingAmount: "Remaining",
        edit: "Edit",
        delete: "Delete",
        editTransaction: "Edit transaction",
        editBudget: "Edit budget",
        editGoal: "Edit goal",
        deleteTransactionConfirm: "Delete this transaction?",
        deleteBudgetConfirm: "Delete this budget?",
        deleteGoalConfirm: "Delete this goal and its movement history?",
        validTransaction: "Please enter valid transaction details.",
        validBudget: "Please enter valid budget details.",
        validGoal: "Please enter valid goal details.",
        validAmount: "Please enter a valid amount.",
        validExchangeRate: "Enter a valid exchange rate.",
        duplicateBudget: "A budget for this category already exists in this month.",
        noTransactionsExport: "There are no transactions to export.",
        budgetStatus: "Monthly limit",
        depositTooLarge: "This deposit is greater than the remaining amount.",
        withdrawTooLarge: "You cannot withdraw more than the saved amount.",
        goalNotFound: "This goal could not be found.",
        goalAlreadyComplete: "This goal has already been completed.",
        nothingToWithdraw: "There is no saved amount available to withdraw.",
        signOut: "Sign out",
        importTitle: "Import your V5.0 data?",
        importMessage: "We found data saved in this browser from V5.0. Would you like to import it into this account? This will upload your transactions, budgets and goals to your private cloud account.",
        importSuccess: "Your previous data was imported successfully.",
        importSkipped: "No previous data was imported.",
        accountCreated: "Account created. Check your email to confirm your address before signing in.",
        recoverySent: "Recovery link sent. Check your email.",
        passwordUpdated: "Your password has been updated.",
        loginSuccess: "Welcome back!",
        logoutSuccess: "You have signed out.",
        sessionExpired: "Your session has expired. Please sign in again.",
        saveError: "Could not save your data to the cloud. Your local data is still available.",
        loadError: "Could not load your cloud data.",
        confirmDelete: "Are you sure?",
        reportNoData: "No data for this period",
        noData: "No data",
        unknown: "Unknown",
        today: "Today",
        lastMonth: "Last month",
        transactionDeleted: "Transaction deleted.",
        transactionSaved: "Transaction saved.",
        budgetSaved: "Budget saved.",
        goalSaved: "Goal saved.",
        movementSaved: "Goal movement saved.",
        goalDeleted: "Goal deleted.",
        budgetDeleted: "Budget deleted.",
        invalidInitial: "The initial amount cannot be greater than the target amount.",
        initialInvalid: "Please enter a valid initial amount.",
        resetPasswordError: "Could not send the recovery email.",
        passwordMin: "Password must contain at least 6 characters.",
        logout: "Sign out",
        loginError: "Unable to sign in. Check your email and password.",
        signupError: "Unable to create your account.",
        emailRequired: "Enter your email address.",
        connectionError: "Could not connect to Supabase.",
        all: "All"
    },

    "pt-BR": {
        authSubtitle: "Suas finanças sob controle.",
        email: "E-mail",
        password: "Senha",
        login: "Entrar",
        forgotPassword: "Esqueceu sua senha?",
        or: "OU",
        noAccount: "Ainda não tem uma conta?",
        createAccount: "Criar conta",
        alreadyAccount: "Já possui uma conta?",
        fullName: "Nome completo",
        resetInstructions: "Digite seu e-mail e enviaremos um link para recuperar sua senha.",
        sendRecovery: "Enviar link de recuperação",
        backToLogin: "Voltar ao login",
        newPasswordInstructions: "Escolha uma nova senha para sua conta.",
        newPassword: "Nova senha",
        savePassword: "Salvar nova senha",
        workspace: "ÁREA DE TRABALHO",
        dashboard: "Painel",
        transactions: "Transações",
        analytics: "Análises",
        reports: "Relatórios",
        budgets: "Orçamentos",
        financialGoals: "Metas financeiras",
        cloudSync: "Sincronização na nuvem",
        checkingConnection: "Verificando conexão...",
        connected: "Conectado e sincronizado",
        syncError: "Problema na sincronização",
        syncing: "Sincronizando...",
        overview: "VISÃO GERAL",
        financialOverview: "Visão financeira",
        dashboardDescription: "Acompanhe sua atividade financeira rapidamente.",
        totalBalance: "Saldo total",
        totalIncome: "Receita total",
        totalExpenses: "Despesas totais",
        allTimeBalance: "Seu saldo geral",
        moneyReceived: "Dinheiro recebido",
        moneySpent: "Dinheiro gasto",
        incomeVsExpenses: "Receitas vs. despesas",
        overallComparison: "Comparação geral",
        quickSummary: "Resumo rápido",
        yourFinancialNumbers: "Seus números financeiros",
        income: "Receitas",
        expenses: "Despesas",
        netBalance: "Saldo líquido",
        recentTransactions: "Transações recentes",
        latestActivity: "Sua atividade financeira recente",
        viewAll: "Ver todas",
        moneyActivity: "MOVIMENTAÇÕES",
        allTransactions: "Todas as transações",
        transactionsDescription: "Gerencie suas receitas e despesas.",
        exportCsv: "Exportar CSV",
        searchTransactions: "Buscar transações...",
        allTypes: "Todos os tipos",
        allCategories: "Todas as categorias",
        clear: "Limpar",
        dataInsights: "ANÁLISE DE DADOS",
        analyticsDescription: "Entenda para onde seu dinheiro está indo.",
        expensesByCategory: "Despesas por categoria",
        categoryDistribution: "Distribuição por categoria",
        spendingInsight: "Análise de gastos",
        highestExpenseCategory: "Categoria com maior despesa",
        financialIntelligence: "INTELIGÊNCIA FINANCEIRA",
        reportsDescription: "Compare seu desempenho financeiro ao longo do tempo.",
        period: "Período",
        last6Months: "Últimos 6 meses",
        last12Months: "Últimos 12 meses",
        allTime: "Todo o período",
        bestBalanceMonth: "Melhor mês em saldo",
        highestSpendingMonth: "Mês com maiores gastos",
        periodIncome: "Receitas do período",
        periodExpenses: "Despesas do período",
        periodBalance: "Saldo do período",
        monthlyComparison: "Comparação mensal",
        incomeExpenseMonth: "Receitas e despesas por mês",
        balanceEvolution: "Evolução do saldo",
        monthlyNetBalance: "Saldo líquido mensal",
        monthlyDetails: "Detalhamento mensal",
        monthByMonth: "Resultados mês a mês",
        month: "Mês",
        spendingPlan: "PLANEJAMENTO DE GASTOS",
        budgetsDescription: "Defina limites mensais de gastos por categoria.",
        addBudget: "Adicionar orçamento",
        selectMonth: "Selecionar mês",
        totalBudget: "Orçamento total",
        totalSpent: "Total gasto",
        remaining: "Restante",
        futurePlanning: "PLANEJAMENTO FUTURO",
        goalsDescription: "Construa seu futuro um passo de cada vez.",
        createGoal: "Criar meta",
        totalSaved: "Total guardado",
        activeGoals: "Metas ativas",
        completedGoals: "Metas concluídas",
        goalActivity: "Atividade das metas",
        goalActivityDescription: "Seus depósitos e retiradas",
        addTransaction: "Adicionar transação",
        description: "Descrição",
        amount: "Valor",
        type: "Tipo",
        category: "Categoria",
        date: "Data",
        cancel: "Cancelar",
        saveTransaction: "Salvar transação",
        monthlyLimit: "Limite mensal",
        saveBudget: "Salvar orçamento",
        goalName: "Nome da meta",
        goalDescription: "Descrição",
        targetAmount: "Valor desejado",
        initialAmount: "Valor inicial",
        targetDate: "Data desejada",
        saveGoal: "Salvar meta",
        confirm: "Confirmar",
        preferences: "PREFERÊNCIAS",
        settings: "Configurações",
        exchangeRate: "Cotação do dólar para real",
        exchangeRateHelp: "Essa cotação é usada para converter os valores exibidos.",
        saveSettings: "Salvar configurações",
        salary: "Salário",
        freelance: "Freelance",
        investment: "Investimentos",
        food: "Alimentação",
        transport: "Transporte",
        shopping: "Compras",
        bills: "Contas",
        health: "Saúde",
        education: "Educação",
        entertainment: "Entretenimento",
        other: "Outros",
        noDate: "Sem data",
        noTransactions: "Nenhuma transação ainda.",
        addFirstTransaction: "Adicione sua primeira transação para vê-la aqui.",
        noTransactionsFound: "Nenhuma transação encontrada.",
        changeFilters: "Altere os filtros ou adicione uma nova transação.",
        noBudgets: "Nenhum orçamento neste mês",
        createFirstBudget: "Crie seu primeiro orçamento por categoria para acompanhar seus gastos.",
        budgetExceeded: "Orçamento ultrapassado",
        approachingLimit: "Próximo do limite",
        withinBudget: "Dentro do orçamento",
        spent: "Gasto",
        used: "utilizado",
        overBudget: "Acima do orçamento",
        noGoals: "Nenhuma meta financeira ainda",
        createFirstGoal: "Crie sua primeira meta e comece a planejar seu futuro financeiro.",
        goalCompleted: "Meta concluída",
        deadlinePassed: "Prazo encerrado",
        inProgress: "Em andamento",
        completed: "Concluída",
        daysOverdue: "dias atrasada",
        dueToday: "Vence hoje",
        dayRemaining: "dia restante",
        daysRemaining: "dias restantes",
        target: "Meta",
        saved: "guardado",
        deposit: "Depósito",
        withdraw: "Retirada",
        addMoney: "Adicionar dinheiro",
        withdrawMoney: "Retirar dinheiro",
        currentSaved: "Valor guardado atualmente",
        noGoalActivity: "Nenhuma atividade nas metas",
        goalActivityEmpty: "Seus depósitos e retiradas aparecerão aqui.",
        withdrawal: "Retirada",
        noDescription: "Nenhuma descrição adicionada.",
        monthlyTarget: "Meta mensal",
        remainingAmount: "Restante",
        edit: "Editar",
        delete: "Excluir",
        editTransaction: "Editar transação",
        editBudget: "Editar orçamento",
        editGoal: "Editar meta",
        deleteTransactionConfirm: "Excluir esta transação?",
        deleteBudgetConfirm: "Excluir este orçamento?",
        deleteGoalConfirm: "Excluir esta meta e todo o seu histórico?",
        validTransaction: "Informe os dados válidos da transação.",
        validBudget: "Informe os dados válidos do orçamento.",
        validGoal: "Informe os dados válidos da meta.",
        validAmount: "Informe um valor válido.",
        validExchangeRate: "Informe uma cotação válida.",
        duplicateBudget: "Já existe um orçamento para essa categoria neste mês.",
        noTransactionsExport: "Não há transações para exportar.",
        budgetStatus: "Limite mensal",
        depositTooLarge: "Esse depósito é maior que o valor restante.",
        withdrawTooLarge: "Você não pode retirar mais do que o valor guardado.",
        goalNotFound: "Não foi possível encontrar esta meta.",
        goalAlreadyComplete: "Esta meta já foi concluída.",
        nothingToWithdraw: "Não há valor guardado disponível para retirada.",
        signOut: "Sair",
        importTitle: "Importar seus dados da V5.0?",
        importMessage: "Encontramos dados da V5.0 salvos neste navegador. Deseja importá-los para esta conta? Suas transações, orçamentos e metas serão enviados para sua conta privada na nuvem.",
        importSuccess: "Seus dados anteriores foram importados com sucesso.",
        importSkipped: "Nenhum dado anterior foi importado.",
        accountCreated: "Conta criada. Confira seu e-mail para confirmar o endereço antes de entrar.",
        recoverySent: "Link de recuperação enviado. Confira seu e-mail.",
        passwordUpdated: "Sua senha foi atualizada.",
        loginSuccess: "Bem-vindo de volta!",
        logoutSuccess: "Você saiu da sua conta.",
        sessionExpired: "Sua sessão expirou. Entre novamente.",
        saveError: "Não foi possível salvar os dados na nuvem. Seus dados locais continuam disponíveis.",
        loadError: "Não foi possível carregar os dados da nuvem.",
        confirmDelete: "Tem certeza?",
        reportNoData: "Sem dados neste período",
        noData: "Sem dados",
        unknown: "Desconhecido",
        today: "Hoje",
        lastMonth: "Mês passado",
        transactionDeleted: "Transação excluída.",
        transactionSaved: "Transação salva.",
        budgetSaved: "Orçamento salvo.",
        goalSaved: "Meta salva.",
        movementSaved: "Movimentação da meta salva.",
        goalDeleted: "Meta excluída.",
        budgetDeleted: "Orçamento excluído.",
        invalidInitial: "O valor inicial não pode ser maior que o valor desejado.",
        initialInvalid: "Informe um valor inicial válido.",
        resetPasswordError: "Não foi possível enviar o e-mail de recuperação.",
        passwordMin: "A senha deve conter pelo menos 6 caracteres.",
        logout: "Sair",
        loginError: "Não foi possível entrar. Verifique seu e-mail e sua senha.",
        signupError: "Não foi possível criar sua conta.",
        emailRequired: "Informe seu endereço de e-mail.",
        connectionError: "Não foi possível conectar ao Supabase.",
        all: "Todos"
    }
};

function t(key) {
    return translations[currentLanguage]?.[key] ||
        translations.en[key] ||
        key;
}

function applyTranslations() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });

    $("language-select").value = currentLanguage;
    $("auth-language").value = currentLanguage;

    updateDateHeader();
    updateDashboard();
    renderTransactions();
    renderBudgets();
    renderGoals();
    renderReports();
    renderIcons();
}

function setLanguage(language) {
    if (!["en", "pt-BR"].includes(language)) return;

    currentLanguage = language;
    localStorage.setItem(LANGUAGE_KEY, language);

    applyTranslations();
}

// ======================================================
// GENERAL HELPERS
// ======================================================

const categories = {
    salary: { icon: "wallet" },
    freelance: { icon: "laptop" },
    investment: { icon: "chart-no-axes-combined" },
    food: { icon: "utensils" },
    transport: { icon: "car" },
    shopping: { icon: "shopping-bag" },
    bills: { icon: "receipt" },
    health: { icon: "heart-pulse" },
    education: { icon: "graduation-cap" },
    entertainment: { icon: "gamepad-2" },
    other: { icon: "circle-dollar-sign" }
};

function getCategoryName(category) {
    return t(category) || t("other");
}

function getCategoryIcon(category) {
    return categories[category]?.icon || "circle-dollar-sign";
}

function createId() {
    return window.crypto?.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function renderIcons() {
    if (window.lucide) {
        lucide.createIcons();
    }
}

function showToast(message, type = "success") {
    const container = $("toast-container");
    const toast = document.createElement("div");

    toast.className = `toast ${type === "error" ? "error" : ""}`;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => toast.remove(), 3800);
}

function getLocalDate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getCurrentMonth() {
    return getLocalDate().slice(0, 7);
}

function formatDate(dateString) {
    if (!dateString) return t("noDate");

    const [year, month, day] = dateString.split("-");

    return new Intl.DateTimeFormat(currentLanguage, {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }).format(new Date(Number(year), Number(month) - 1, Number(day)));
}

function formatMonth(monthString) {
    const [year, month] = monthString.split("-");

    return new Intl.DateTimeFormat(currentLanguage, {
        month: "long",
        year: "numeric"
    }).format(new Date(Number(year), Number(month) - 1, 1));
}

function updateDateHeader() {
    $("current-date").textContent = new Intl.DateTimeFormat(currentLanguage, {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(new Date());
}

// ======================================================
// MONEY AND CURRENCY
// ======================================================

if (!["USD", "BRL"].includes(settings.currency)) {
    settings.currency = "USD";
}

if (!Number.isFinite(Number(settings.exchangeRate)) ||
    Number(settings.exchangeRate) <= 0) {
    settings.exchangeRate = 5;
} else {
    settings.exchangeRate = Number(settings.exchangeRate);
}

function formatMoney(value) {
    const number = Number(value) || 0;

    const converted = settings.currency === "BRL"
        ? number * settings.exchangeRate
        : number;

    return new Intl.NumberFormat(
        currentLanguage === "pt-BR" ? "pt-BR" : "en-US",
        {
            style: "currency",
            currency: settings.currency
        }
    ).format(converted);
}

function getAmountSymbol() {
    return settings.currency === "BRL" ? "R$" : "$";
}

function convertToUSD(value) {
    return settings.currency === "BRL"
        ? Number(value) / settings.exchangeRate
        : Number(value);
}

function convertFromUSD(value) {
    return settings.currency === "BRL"
        ? Number(value) * settings.exchangeRate
        : Number(value);
}

function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function updateCurrencyDisplay() {
    $("currency-select").value = settings.currency;

    [
        "amount-symbol",
        "budget-amount-symbol",
        "goal-target-symbol",
        "goal-initial-symbol",
        "goal-movement-symbol"
    ].forEach(id => {
        if ($(id)) $(id).textContent = getAmountSymbol();
    });

    updateDashboard();
    renderTransactions();
    renderBudgets();
    renderGoals();
    renderReports();
}

// ======================================================
// LOCAL CACHE AND SUPABASE DATA
// ======================================================

function userStorageKey(key) {
    return `${key}-${currentUser?.id || "guest"}`;
}

function readLegacyData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
}

function saveLocalCache(key, data) {
    if (!currentUser) return;

    localStorage.setItem(userStorageKey(key), JSON.stringify(data));
}

function readLocalCache(key) {
    if (!currentUser) return [];

    try {
        return JSON.parse(localStorage.getItem(userStorageKey(key))) || [];
    } catch {
        return [];
    }
}

function updateSyncStatus(status) {
    const element = $("sync-status");

    if (!element) return;

    element.textContent = t(status);

    element.classList.toggle("sync-error", status === "syncError");
}

async function fetchCollection(table) {
    const { data, error } = await supabaseClient
        .from(table)
        .select("id,data")
        .eq("user_id", currentUser.id);

    if (error) throw error;

    return (data || []).map(row => ({
        ...row.data,
        id: row.id
    }));
}

async function syncCollection(table, rows) {
    if (!currentUser) return;

    updateSyncStatus("syncing");

    const { data: existingRows, error: readError } = await supabaseClient
        .from(table)
        .select("id")
        .eq("user_id", currentUser.id);

    if (readError) throw readError;

    const records = rows.map(item => ({
        id: item.id,
        user_id: currentUser.id,
        data: item
    }));

    if (records.length) {
        const { error: upsertError } = await supabaseClient
            .from(table)
            .upsert(records, { onConflict: "id" });

        if (upsertError) throw upsertError;
    }

    const keepIds = new Set(rows.map(item => item.id));
    const obsoleteIds = (existingRows || [])
        .map(item => item.id)
        .filter(id => !keepIds.has(id));

    if (obsoleteIds.length) {
        const { error: deleteError } = await supabaseClient
            .from(table)
            .delete()
            .in("id", obsoleteIds)
            .eq("user_id", currentUser.id);

        if (deleteError) throw deleteError;
    }

    updateSyncStatus("connected");
}

async function persistCollection(table, key, rows) {
    saveLocalCache(key, rows);

    if (!currentUser) return;

    try {
        await syncCollection(table, rows);
    } catch (error) {
        console.error(`Sync error (${table}):`, error);
        updateSyncStatus("syncError");
        showToast(t("saveError"), "error");
    }
}

function saveTransactions() {
    return persistCollection("transactions", STORAGE_KEY, transactions);
}

function saveBudgets() {
    return persistCollection("budgets", BUDGETS_KEY, budgets);
}

function saveGoals() {
    return persistCollection("goals", GOALS_KEY, goals);
}

async function importLegacyData() {
    const oldTransactions = readLegacyData(LEGACY_KEYS.transactions);
    const oldBudgets = readLegacyData(LEGACY_KEYS.budgets);
    const oldGoals = readLegacyData(LEGACY_KEYS.goals);

    const hasLegacyData =
        oldTransactions.length ||
        oldBudgets.length ||
        oldGoals.length;

    if (!hasLegacyData) return false;

    const shouldImport = confirm(
        `${t("importTitle")}\n\n${t("importMessage")}`
    );

    if (!shouldImport) {
        transactions = [];
        budgets = [];
        goals = [];
        return false;
    }

    transactions = oldTransactions.map(item => ({
        ...item,
        id: item.id || createId()
    }));

    budgets = oldBudgets.map(item => ({
        ...item,
        id: item.id || createId()
    }));

    goals = oldGoals.map(item => ({
        ...item,
        id: item.id || createId(),
        history: Array.isArray(item.history) ? item.history : []
    }));

    await syncCollection("transactions", transactions);
    await syncCollection("budgets", budgets);
    await syncCollection("goals", goals);

    saveLocalCache(STORAGE_KEY, transactions);
    saveLocalCache(BUDGETS_KEY, budgets);
    saveLocalCache(GOALS_KEY, goals);

    return true;
}

async function loadUserData() {
    updateSyncStatus("syncing");

    try {
        const remoteTransactions = await fetchCollection("transactions");
        const remoteBudgets = await fetchCollection("budgets");
        const remoteGoals = await fetchCollection("goals");

        const hasRemoteData =
            remoteTransactions.length ||
            remoteBudgets.length ||
            remoteGoals.length;

        if (!hasRemoteData) {
            const imported = await importLegacyData();

            if (imported) {
                showToast(t("importSuccess"));
            }
        } else {
            transactions = remoteTransactions;
            budgets = remoteBudgets;
            goals = remoteGoals;
        }

        if (!hasRemoteData && !transactions.length && !budgets.length && !goals.length) {
            transactions = [];
            budgets = [];
            goals = [];
        }

        saveLocalCache(STORAGE_KEY, transactions);
        saveLocalCache(BUDGETS_KEY, budgets);
        saveLocalCache(GOALS_KEY, goals);

        updateSyncStatus("connected");
    } catch (error) {
        console.error("Data loading error:", error);
        updateSyncStatus("syncError");
        showToast(t("loadError"), "error");

        transactions = readLocalCache(STORAGE_KEY);
        budgets = readLocalCache(BUDGETS_KEY);
        goals = readLocalCache(GOALS_KEY);
    }
}

// ======================================================
// AUTHENTICATION
// ======================================================

function showAuthForm(formId) {
    [
        "login-form",
        "signup-form",
        "reset-form",
        "new-password-form"
    ].forEach(id => $(id).classList.toggle("hidden", id !== formId));

    $("auth-message").classList.add("hidden");
}

function showAuthMessage(message, type = "success") {
    const element = $("auth-message");

    element.textContent = message;
    element.classList.remove("hidden", "error");

    if (type === "error") {
        element.classList.add("error");
    }
}

function showApplication() {
    $("auth-screen").classList.add("hidden");
    $("app").classList.remove("hidden");

    const name = currentUser.user_metadata?.full_name ||
        currentUser.email?.split("@")[0] ||
        "User";

    $("profile-name").textContent = name;
    $("profile-email").textContent = currentUser.email || "";
    $("profile-avatar").textContent = name.charAt(0).toUpperCase();

    isAppReady = true;

    updateDashboard();
    renderTransactions();
    renderBudgets();
    renderGoals();
    renderReports();

    renderIcons();
}

function showAuthentication() {
    $("app").classList.add("hidden");
    $("auth-screen").classList.remove("hidden");

    isAppReady = false;
    currentUser = null;

    showAuthForm("login-form");
    renderIcons();
}

$("show-signup").addEventListener("click", () => {
    showAuthForm("signup-form");
});

$("show-login").addEventListener("click", () => {
    showAuthForm("login-form");
});

$("back-to-login").addEventListener("click", () => {
    showAuthForm("login-form");
});

$("forgot-password").addEventListener("click", () => {
    $("reset-email").value = $("login-email").value;
    showAuthForm("reset-form");
});

$("login-form").addEventListener("submit", async event => {
    event.preventDefault();

    const email = $("login-email").value.trim();
    const password = $("login-password").value;

    const button = $("login-form").querySelector('button[type="submit"]');
    button.disabled = true;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    button.disabled = false;

    if (error) {
        showAuthMessage(t("loginError"), "error");
        return;
    }

    currentUser = data.user;

    await startUserSession();
    showToast(t("loginSuccess"));
});

$("signup-form").addEventListener("submit", async event => {
    event.preventDefault();

    const name = $("signup-name").value.trim();
    const email = $("signup-email").value.trim();
    const password = $("signup-password").value;

    if (password.length < 6) {
        showAuthMessage(t("passwordMin"), "error");
        return;
    }

    const button = $("signup-form").querySelector('button[type="submit"]');
    button.disabled = true;

    const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: name
            },
            emailRedirectTo: window.location.origin + window.location.pathname
        }
    });

    button.disabled = false;

    if (error) {
        showAuthMessage(error.message, "error");
        return;
    }

    if (data.session && data.user) {
        currentUser = data.user;
        await startUserSession();
    } else {
        showAuthMessage(t("accountCreated"));
        showAuthForm("login-form");
    }
});

$("reset-form").addEventListener("submit", async event => {
    event.preventDefault();

    const email = $("reset-email").value.trim();

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + window.location.pathname
    });

    if (error) {
        showAuthMessage(t("resetPasswordError"), "error");
        return;
    }

    showAuthMessage(t("recoverySent"));
});

$("new-password-form").addEventListener("submit", async event => {
    event.preventDefault();

    const password = $("new-password").value;

    if (password.length < 6) {
        showAuthMessage(t("passwordMin"), "error");
        return;
    }

    const { error } = await supabaseClient.auth.updateUser({
        password
    });

    if (error) {
        showAuthMessage(error.message, "error");
        return;
    }

    showAuthMessage(t("passwordUpdated"));
    showAuthForm("login-form");
});

async function startUserSession() {
    if (!currentUser) return;

    await loadUserData();

    showApplication();
    updateCurrencyDisplay();
    applyTranslations();

    const params = new URLSearchParams(window.location.search);

    if (params.has("code") || window.location.hash.includes("access_token")) {
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}

$("logout-button").addEventListener("click", async () => {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        showToast(error.message, "error");
        return;
    }

    transactions = [];
    budgets = [];
    goals = [];

    showAuthentication();
    showToast(t("logoutSuccess"));
});

$("auth-language").addEventListener("change", event => {
    setLanguage(event.target.value);
});

$("language-select").addEventListener("change", event => {
    setLanguage(event.target.value);
});

supabaseClient.auth.onAuthStateChange(async (event, session) => {
    if (event === "PASSWORD_RECOVERY") {
        showAuthForm("new-password-form");
        $("auth-screen").classList.remove("hidden");
        $("app").classList.add("hidden");
        return;
    }

    if (session?.user && !isAppReady) {
        currentUser = session.user;
        await startUserSession();
    }

    if (!session && isAppReady) {
        transactions = [];
        budgets = [];
        goals = [];
        showAuthentication();
    }
});

// ======================================================
// FINANCIAL TOTALS
// ======================================================

function getTotals(items = transactions) {
    const income = items
        .filter(item => item.type === "income")
        .reduce((total, item) => total + Number(item.amount), 0);

    const expenses = items
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + Number(item.amount), 0);

    return {
        income,
        expenses,
        balance: income - expenses
    };
}

// ======================================================
// DASHBOARD
// ======================================================

function updateDashboard() {
    if (!$("total-balance")) return;

    const totals = getTotals();

    $("total-balance").textContent = formatMoney(totals.balance);
    $("total-income").textContent = formatMoney(totals.income);
    $("total-expenses").textContent = formatMoney(totals.expenses);

    $("summary-income").textContent = formatMoney(totals.income);
    $("summary-expenses").textContent = formatMoney(totals.expenses);
    $("summary-count").textContent = transactions.length;
    $("summary-balance").textContent = formatMoney(totals.balance);

    $("analytics-income").textContent = formatMoney(totals.income);
    $("analytics-expenses").textContent = formatMoney(totals.expenses);
    $("analytics-balance").textContent = formatMoney(totals.balance);
    $("analytics-count").textContent = transactions.length;

    renderRecentTransactions();
    updateCharts();
    updateTopCategory();
    renderBudgets();
    renderGoals();
}

function renderRecentTransactions() {
    const container = $("recent-transactions");
    if (!container) return;

    const recent = [...transactions]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 5);

    if (!recent.length) {
        container.innerHTML = `
            <div class="empty-state">
                <i data-lucide="inbox"></i>
                <p>${t("noTransactions")}</p>
                <p>${t("addFirstTransaction")}</p>
            </div>
        `;
        renderIcons();
        return;
    }

    container.innerHTML = recent.map(item => `
        <div class="transaction-item">
            <div class="transaction-icon">
                <i data-lucide="${getCategoryIcon(item.category)}"></i>
            </div>

            <div class="transaction-main">
                <strong>${escapeHTML(item.description)}</strong>
                <span>${escapeHTML(getCategoryName(item.category))} · ${formatDate(item.date)}</span>
            </div>

            <div class="transaction-right">
                <span class="transaction-amount ${item.type === "income" ? "income-amount" : "expense-amount"}">
                    ${item.type === "income" ? "+" : "-"}${formatMoney(item.amount)}
                </span>
            </div>
        </div>
    `).join("");

    renderIcons();
}

// ======================================================
// TRANSACTIONS
// ======================================================

function renderTransactions() {
    const container = $("transaction-list");
    if (!container) return;

    const search = $("search-input").value.toLowerCase().trim();
    const type = $("transaction-filter").value;
    const category = $("category-filter").value;
    const from = $("date-from").value;
    const to = $("date-to").value;

    let filtered = [...transactions];

    if (search) {
        filtered = filtered.filter(item =>
            String(item.description).toLowerCase().includes(search)
        );
    }

    if (type !== "all") {
        filtered = filtered.filter(item => item.type === type);
    }

    if (category !== "all") {
        filtered = filtered.filter(item => item.category === category);
    }

    if (from) filtered = filtered.filter(item => item.date >= from);
    if (to) filtered = filtered.filter(item => item.date <= to);

    filtered.sort((a, b) => b.date.localeCompare(a.date));

    if (!filtered.length) {
        container.innerHTML = `
            <div class="empty-state">
                <i data-lucide="search-x"></i>
                <p>${t("noTransactionsFound")}</p>
                <p>${t("changeFilters")}</p>
            </div>
        `;
        renderIcons();
        return;
    }

    container.innerHTML = filtered.map(item => `
        <div class="transaction-item">
            <div class="transaction-icon">
                <i data-lucide="${getCategoryIcon(item.category)}"></i>
            </div>

            <div class="transaction-main">
                <strong>${escapeHTML(item.description)}</strong>
                <span>${escapeHTML(getCategoryName(item.category))} · ${formatDate(item.date)}</span>
            </div>

            <div class="transaction-right">
                <span class="transaction-amount ${item.type === "income" ? "income-amount" : "expense-amount"}">
                    ${item.type === "income" ? "+" : "-"}${formatMoney(item.amount)}
                </span>

                <div class="transaction-actions">
                    <button class="small-action" data-action="edit" data-id="${escapeHTML(item.id)}" title="${t("edit")}">
                        <i data-lucide="pencil"></i>
                    </button>

                    <button class="small-action delete" data-action="delete" data-id="${escapeHTML(item.id)}" title="${t("delete")}">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join("");

    renderIcons();
}

function openTransactionModal(item = null) {
    editingId = item ? item.id : null;

    $("modal-title").textContent = item
        ? t("editTransaction")
        : t("addTransaction");

    $("description").value = item ? item.description : "";

    $("amount").value = item
        ? convertFromUSD(Number(item.amount)).toFixed(2)
        : "";

    $("amount-symbol").textContent = getAmountSymbol();
    $("type").value = item ? item.type : "income";
    $("category").value = item ? item.category : "salary";
    $("date").value = item ? item.date : getLocalDate();

    $("transaction-modal").classList.add("open");
    $("description").focus();
}

function closeTransactionModal() {
    $("transaction-modal").classList.remove("open");
    $("transaction-form").reset();
    editingId = null;
}

$("transaction-form").addEventListener("submit", async event => {
    event.preventDefault();

    const description = $("description").value.trim();
    const enteredAmount = Number($("amount").value);
    const type = $("type").value;
    const category = $("category").value;
    const date = $("date").value;

    if (!description || !Number.isFinite(enteredAmount) || enteredAmount <= 0 || !date) {
        showToast(t("validTransaction"), "error");
        return;
    }

    const transaction = {
        id: editingId || createId(),
        description,
        amount: convertToUSD(enteredAmount),
        type,
        category,
        date
    };

    if (editingId) {
        transactions = transactions.map(item =>
            item.id === editingId ? transaction : item
        );
    } else {
        transactions.push(transaction);
    }

    await saveTransactions();

    updateDashboard();
    renderTransactions();
    renderReports();
    closeTransactionModal();

    showToast(t("transactionSaved"));
});

$("transaction-list").addEventListener("click", async event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;

    const transaction = transactions.find(item => item.id === id);
    if (!transaction) return;

    if (action === "edit") {
        openTransactionModal(transaction);
    }

    if (action === "delete") {
        if (!confirm(t("deleteTransactionConfirm"))) return;

        transactions = transactions.filter(item => item.id !== id);

        await saveTransactions();

        updateDashboard();
        renderTransactions();
        renderReports();

        showToast(t("transactionDeleted"));
    }
});

// ======================================================
// CHARTS
// ======================================================

function chartTextColor() {
    return "#96918A";
}

function chartOptions() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: chartTextColor(),
                    usePointStyle: true,
                    padding: 16,
                    font: { family: "DM Sans", size: 10 }
                }
            },
            tooltip: {
                callbacks: {
                    label: context => `${context.dataset.label || context.label}: ${formatMoney(context.raw)}`
                }
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: chartTextColor() }
            },
            y: {
                beginAtZero: true,
                grid: { color: "rgba(255,255,255,.06)" },
                ticks: {
                    color: chartTextColor(),
                    callback: value => formatMoney(value)
                }
            }
        }
    };
}

function updateCharts() {
    updateFinanceChart();
    updateCategoryChart();
}

function updateFinanceChart() {
    const canvas = $("finance-chart");
    if (!canvas || !window.Chart) return;

    if (financeChart) financeChart.destroy();

    const totals = getTotals();

    financeChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: [t("income"), t("expenses")],
            datasets: [{
                label: t("amount"),
                data: [totals.income, totals.expenses],
                backgroundColor: ["#D6B66B", "#77716A"],
                borderRadius: 8,
                maxBarThickness: 65
            }]
        },
        options: {
            ...chartOptions(),
            plugins: {
                ...chartOptions().plugins,
                legend: { display: false }
            }
        }
    });
}

function updateCategoryChart() {
    const canvas = $("category-chart");
    if (!canvas || !window.Chart) return;

    if (categoryChart) categoryChart.destroy();

    const totals = {};

    transactions
        .filter(item => item.type === "expense")
        .forEach(item => {
            totals[item.category] =
                (totals[item.category] || 0) + Number(item.amount);
        });

    const labels = Object.keys(totals);
    const values = Object.values(totals);

    const palette = [
        "#D6B66B", "#A88B50", "#E9CC8D", "#77716A",
        "#B6A17A", "#8E7650", "#C5B18A", "#655A48",
        "#E0D1B1", "#9B927F", "#514A40"
    ];

    categoryChart = new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: labels.map(getCategoryName),
            datasets: [{
                data: values,
                backgroundColor: palette,
                borderColor: "#1B1B1B",
                borderWidth: 3,
                hoverOffset: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "68%",
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        color: chartTextColor(),
                        padding: 16,
                        usePointStyle: true,
                        pointStyle: "circle",
                        font: { size: 10 }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: context => `${context.label}: ${formatMoney(context.raw)}`
                    }
                }
            }
        }
    });
}

function updateTopCategory() {
    const totals = {};

    transactions
        .filter(item => item.type === "expense")
        .forEach(item => {
            totals[item.category] =
                (totals[item.category] || 0) + Number(item.amount);
        });

    const top = Object.entries(totals)
        .sort((a, b) => b[1] - a[1])[0];

    $("top-category").textContent = top
        ? getCategoryName(top[0])
        : "—";
}

// ======================================================
// CSV EXPORT
// ======================================================

function exportCSV() {
    if (!transactions.length) {
        showToast(t("noTransactionsExport"), "error");
        return;
    }

    const headers = [
        "Description",
        "Amount (USD)",
        "Type",
        "Category",
        "Date"
    ];

    const rows = transactions.map(item => [
        item.description,
        Number(item.amount).toFixed(2),
        item.type,
        getCategoryName(item.category),
        item.date
    ]);

    const csvContent = [headers, ...rows]
        .map(row => row.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(","))
        .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tavares-finance-transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
}

// ======================================================
// ADVANCED REPORTS
// ======================================================

function getMonthlyReportData() {
    const monthMap = new Map();

    transactions.forEach(item => {
        const month = item.date.slice(0, 7);

        if (!monthMap.has(month)) {
            monthMap.set(month, {
                month,
                income: 0,
                expenses: 0,
                balance: 0
            });
        }

        const record = monthMap.get(month);

        if (item.type === "income") {
            record.income += Number(item.amount);
        } else {
            record.expenses += Number(item.amount);
        }

        record.balance = record.income - record.expenses;
    });

    return [...monthMap.values()].sort((a, b) =>
        a.month.localeCompare(b.month)
    );
}

function renderReports() {
    if (!$("report-table-body")) return;

    const period = $("report-period").value || "6";
    let monthlyData = getMonthlyReportData();

    if (period !== "all") {
        monthlyData = monthlyData.slice(-Number(period));
    }

    const totalIncome = monthlyData.reduce((sum, item) => sum + item.income, 0);
    const totalExpenses = monthlyData.reduce((sum, item) => sum + item.expenses, 0);
    const totalBalance = totalIncome - totalExpenses;

    $("report-income").textContent = formatMoney(totalIncome);
    $("report-expenses").textContent = formatMoney(totalExpenses);
    $("report-balance").textContent = formatMoney(totalBalance);

    const bestMonth = [...monthlyData]
        .sort((a, b) => b.balance - a.balance)[0];

    const highestExpenses = [...monthlyData]
        .sort((a, b) => b.expenses - a.expenses)[0];

    $("best-month").textContent = bestMonth
        ? formatMonth(bestMonth.month)
        : "—";

    $("highest-spending-month").textContent = highestExpenses
        ? formatMonth(highestExpenses.month)
        : "—";

    $("report-table-body").innerHTML = monthlyData.length
        ? [...monthlyData].reverse().map(item => `
            <tr>
                <td>${escapeHTML(formatMonth(item.month))}</td>
                <td class="positive">${formatMoney(item.income)}</td>
                <td class="negative">${formatMoney(item.expenses)}</td>
                <td class="${item.balance >= 0 ? "positive" : "negative"}">${formatMoney(item.balance)}</td>
            </tr>
        `).join("")
        : `<tr><td colspan="4">${t("reportNoData")}</td></tr>`;

    updateMonthlyChart(monthlyData);
    updateBalanceChart(monthlyData);
}

function updateMonthlyChart(data) {
    const canvas = $("monthly-chart");
    if (!canvas || !window.Chart) return;

    if (monthlyChart) monthlyChart.destroy();

    monthlyChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: data.map(item => formatMonth(item.month)),
            datasets: [
                {
                    label: t("income"),
                    data: data.map(item => item.income),
                    backgroundColor: "#D6B66B",
                    borderRadius: 5
                },
                {
                    label: t("expenses"),
                    data: data.map(item => item.expenses),
                    backgroundColor: "#77716A",
                    borderRadius: 5
                }
            ]
        },
        options: chartOptions()
    });
}

function updateBalanceChart(data) {
    const canvas = $("balance-chart");
    if (!canvas || !window.Chart) return;

    if (balanceChart) balanceChart.destroy();

    balanceChart = new Chart(canvas, {
        type: "line",
        data: {
            labels: data.map(item => formatMonth(item.month)),
            datasets: [{
                label: t("netBalance"),
                data: data.map(item => item.balance),
                borderColor: "#D6B66B",
                backgroundColor: "rgba(214,182,107,.12)",
                fill: true,
                tension: .3,
                pointRadius: 4,
                pointBackgroundColor: "#E9CC8D"
            }]
        },
        options: chartOptions()
    });
}

$("report-period").addEventListener("change", renderReports);

// ======================================================
// MONTHLY BUDGETS
// ======================================================

function getSelectedBudgetMonth() {
    return $("budget-month").value || getCurrentMonth();
}

function getBudgetSpent(category, month) {
    return transactions
        .filter(item =>
            item.type === "expense" &&
            item.category === category &&
            item.date.startsWith(month)
        )
        .reduce((total, item) => total + Number(item.amount), 0);
}

function getBudgetStatus(percentage) {
    if (percentage >= 100) {
        return {
            className: "danger",
            text: t("budgetExceeded"),
            icon: "alert-circle"
        };
    }

    if (percentage >= 80) {
        return {
            className: "warning",
            text: t("approachingLimit"),
            icon: "alert-triangle"
        };
    }

    return {
        className: "normal",
        text: t("withinBudget"),
        icon: "check-circle"
    };
}

function renderBudgets() {
    const container = $("budget-list");
    if (!container) return;

    const month = getSelectedBudgetMonth();
    const monthlyBudgets = budgets.filter(item => item.month === month);

    const totalBudget = monthlyBudgets.reduce(
        (total, item) => total + Number(item.amount),
        0
    );

    const categoriesWithBudget = new Set(
        monthlyBudgets.map(item => item.category)
    );

    const totalSpent = transactions
        .filter(item =>
            item.type === "expense" &&
            item.date.startsWith(month) &&
            categoriesWithBudget.has(item.category)
        )
        .reduce((total, item) => total + Number(item.amount), 0);

    const remaining = totalBudget - totalSpent;

    $("budget-total").textContent = formatMoney(totalBudget);
    $("budget-spent").textContent = formatMoney(totalSpent);
    $("budget-remaining").textContent = formatMoney(remaining);

    $("budget-remaining").style.color = remaining < 0
        ? "var(--red)"
        : "var(--green)";

    if (!monthlyBudgets.length) {
        container.innerHTML = `
            <div class="budget-empty">
                <i data-lucide="wallet-cards"></i>
                <strong>${t("noBudgets")}</strong>
                <p>${t("createFirstBudget")}</p>
            </div>
        `;
        renderIcons();
        return;
    }

    const sorted = [...monthlyBudgets].sort((a, b) =>
        getCategoryName(a.category).localeCompare(getCategoryName(b.category))
    );

    container.innerHTML = sorted.map(budget => {
        const amount = Number(budget.amount);
        const spent = getBudgetSpent(budget.category, month);
        const percentage = amount > 0 ? spent / amount * 100 : 0;
        const status = getBudgetStatus(percentage);
        const left = amount - spent;

        return `
            <article class="budget-item">
                <div class="budget-item-top">
                    <div class="budget-category-info">
                        <div class="budget-category-icon">
                            <i data-lucide="${getCategoryIcon(budget.category)}"></i>
                        </div>
                        <div>
                            <strong>${escapeHTML(getCategoryName(budget.category))}</strong>
                            <span>${t("budgetStatus")}: ${formatMoney(amount)}</span>
                        </div>
                    </div>

                    <div class="budget-item-actions">
                        <button class="small-action" data-budget-action="edit" data-id="${escapeHTML(budget.id)}" title="${t("edit")}">
                            <i data-lucide="pencil"></i>
                        </button>
                        <button class="small-action delete" data-budget-action="delete" data-id="${escapeHTML(budget.id)}" title="${t("delete")}">
                            <i data-lucide="trash-2"></i>
                        </button>
                    </div>
                </div>

                <div class="budget-progress-track">
                    <div class="budget-progress-fill ${status.className}" style="width:${Math.min(percentage, 100)}%"></div>
                </div>

                <div class="budget-progress-info">
                    <span>${t("spent")}: <strong>${formatMoney(spent)}</strong></span>
                    <span>${percentage.toFixed(1)}% ${t("used")}</span>
                    <span>${left >= 0 ? t("remaining") : t("overBudget")}: <strong>${formatMoney(Math.abs(left))}</strong></span>
                </div>

                <div class="budget-status ${status.className}">
                    <i data-lucide="${status.icon}"></i>
                    ${status.text}
                </div>
            </article>
        `;
    }).join("");

    renderIcons();
}

function openBudgetModal(budget = null) {
    editingBudgetId = budget ? budget.id : null;

    $("budget-modal-title").textContent = budget
        ? t("editBudget")
        : t("addBudget");

    $("budget-category").value = budget ? budget.category : "food";

    $("budget-amount").value = budget
        ? convertFromUSD(Number(budget.amount)).toFixed(2)
        : "";

    $("budget-amount-symbol").textContent = getAmountSymbol();

    $("budget-target-month").value = budget
        ? budget.month
        : getSelectedBudgetMonth();

    $("budget-modal").classList.add("open");
}

function closeBudgetModal() {
    $("budget-modal").classList.remove("open");
    $("budget-form").reset();
    editingBudgetId = null;
}

$("budget-form").addEventListener("submit", async event => {
    event.preventDefault();

    const category = $("budget-category").value;
    const enteredAmount = Number($("budget-amount").value);
    const month = $("budget-target-month").value;

    if (!category || !Number.isFinite(enteredAmount) || enteredAmount <= 0 || !month) {
        showToast(t("validBudget"), "error");
        return;
    }

    const duplicate = budgets.find(item =>
        item.category === category &&
        item.month === month &&
        item.id !== editingBudgetId
    );

    if (duplicate) {
        showToast(t("duplicateBudget"), "error");
        return;
    }

    const budget = {
        id: editingBudgetId || createId(),
        category,
        amount: convertToUSD(enteredAmount),
        month
    };

    if (editingBudgetId) {
        budgets = budgets.map(item =>
            item.id === editingBudgetId ? budget : item
        );
    } else {
        budgets.push(budget);
    }

    await saveBudgets();

    $("budget-month").value = month;

    renderBudgets();
    closeBudgetModal();

    showToast(t("budgetSaved"));
});

$("budget-list").addEventListener("click", async event => {
    const button = event.target.closest("button[data-budget-action]");
    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.budgetAction;
    const budget = budgets.find(item => item.id === id);

    if (!budget) return;

    if (action === "edit") {
        openBudgetModal(budget);
    }

    if (action === "delete") {
        if (!confirm(t("deleteBudgetConfirm"))) return;

        budgets = budgets.filter(item => item.id !== id);

        await saveBudgets();
        renderBudgets();

        showToast(t("budgetDeleted"));
    }
});

// ======================================================
// FINANCIAL GOALS
// ======================================================

function getGoalProgress(goal) {
    const target = Number(goal.targetAmount);
    const current = Number(goal.currentAmount);

    if (target <= 0) return 0;

    return Math.min(current / target * 100, 100);
}

function isGoalCompleted(goal) {
    return Number(goal.currentAmount) >= Number(goal.targetAmount);
}

function getGoalRemaining(goal) {
    return Math.max(
        Number(goal.targetAmount) - Number(goal.currentAmount),
        0
    );
}

function getGoalDaysRemaining(goal) {
    const today = new Date(`${getLocalDate()}T00:00:00`);
    const deadline = new Date(`${goal.deadline}T00:00:00`);

    return Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
}

function getGoalMonthlyTarget(goal) {
    const remaining = getGoalRemaining(goal);

    if (remaining <= 0) return 0;

    const days = getGoalDaysRemaining(goal);

    if (days <= 0) return remaining;

    return remaining / Math.max(1, Math.ceil(days / 30));
}

function getGoalStatus(goal) {
    if (isGoalCompleted(goal)) {
        return {
            className: "completed",
            text: t("goalCompleted"),
            icon: "trophy"
        };
    }

    if (getGoalDaysRemaining(goal) < 0) {
        return {
            className: "overdue",
            text: t("deadlinePassed"),
            icon: "alert-circle"
        };
    }

    return {
        className: "active",
        text: t("inProgress"),
        icon: "target"
    };
}

function getGoalDateLabel(goal) {
    const days = getGoalDaysRemaining(goal);

    if (isGoalCompleted(goal)) return t("completed");
    if (days < 0) return `${Math.abs(days)} ${t("daysOverdue")}`;
    if (days === 0) return t("dueToday");
    if (days === 1) return `1 ${t("dayRemaining")}`;

    return `${days} ${t("daysRemaining")}`;
}

// GOAL PROJECTION

function getGoalProjection(goal) {
    const history = (goal.history || [])
        .filter(item => item.type === "deposit" && Number(item.amount) > 0);

    if (history.length < 2) return null;

    const firstDate = new Date(`${history[0].date}T00:00:00`);
    const lastDate = new Date(`${history[history.length - 1].date}T00:00:00`);

    const elapsedDays = Math.max(
        1,
        (lastDate - firstDate) / (1000 * 60 * 60 * 24)
    );

    const totalDeposited = history.reduce(
        (sum, item) => sum + Number(item.amount),
        0
    );

    const dailyAverage = totalDeposited / elapsedDays;

    if (!Number.isFinite(dailyAverage) || dailyAverage <= 0) return null;

    const remaining = getGoalRemaining(goal);
    const daysNeeded = Math.ceil(remaining / dailyAverage);

    const projectedDate = new Date();
    projectedDate.setDate(projectedDate.getDate() + daysNeeded);

    return {
        daysNeeded,
        date: projectedDate.toISOString().slice(0, 10),
        dailyAverage
    };
}

function getGoalMonthlySaved(goal) {
    const currentMonth = getCurrentMonth();

    return (goal.history || [])
        .filter(item =>
            item.type === "deposit" &&
            item.date.startsWith(currentMonth)
        )
        .reduce((sum, item) => sum + Number(item.amount), 0);
}

function renderGoals() {
    const container = $("goals-list");
    if (!container) return;

    const totalSaved = goals.reduce(
        (total, goal) => total + Number(goal.currentAmount || 0),
        0
    );

    const activeGoals = goals.filter(goal => !isGoalCompleted(goal));
    const completedGoals = goals.filter(isGoalCompleted);

    $("goals-total-saved").textContent = formatMoney(totalSaved);
    $("goals-active-count").textContent = activeGoals.length;
    $("goals-completed-count").textContent = completedGoals.length;

    if (!goals.length) {
        container.innerHTML = `
            <div class="goal-empty">
                <i data-lucide="target"></i>
                <strong>${t("noGoals")}</strong>
                <p>${t("createFirstGoal")}</p>
            </div>
        `;

        renderGoalHistory();
        renderIcons();
        return;
    }

    const sorted = [...goals].sort((a, b) => {
        const completedA = isGoalCompleted(a);
        const completedB = isGoalCompleted(b);

        if (completedA !== completedB) return completedA ? 1 : -1;

        return a.deadline.localeCompare(b.deadline);
    });

    container.innerHTML = sorted.map(goal => {
        const target = Number(goal.targetAmount);
        const current = Number(goal.currentAmount);
        const remaining = getGoalRemaining(goal);
        const percentage = getGoalProgress(goal);
        const status = getGoalStatus(goal);
        const monthlyTarget = getGoalMonthlyTarget(goal);
        const projection = getGoalProjection(goal);
        const monthlySaved = getGoalMonthlySaved(goal);

        return `
            <article class="goal-card">
                <div class="goal-card-top">
                    <div class="goal-card-info">
                        <div class="goal-card-icon">
                            <i data-lucide="${isGoalCompleted(goal) ? "trophy" : "target"}"></i>
                        </div>
                        <div>
                            <strong>${escapeHTML(goal.name)}</strong>
                            <span>${t("target")}: ${formatDate(goal.deadline)}</span>
                        </div>
                    </div>
                </div>

                <p class="goal-card-description">
                    ${escapeHTML(goal.description || t("noDescription"))}
                </p>

                <div class="goal-progress-track">
                    <div class="goal-progress-fill ${isGoalCompleted(goal) ? "completed" : ""}" style="width:${percentage}%"></div>
                </div>

                <div class="goal-progress-info">
                    <span>${formatMoney(current)} ${t("saved")}</span>
                    <strong>${percentage.toFixed(1)}%</strong>
                    <span>${formatMoney(target)}</span>
                </div>

                <div class="goal-card-values">
                    <div>
                        <span>${t("remainingAmount")}</span>
                        <strong>${formatMoney(remaining)}</strong>
                    </div>
                    <div>
                        <span>${t("monthlyTarget")}</span>
                        <strong>${formatMoney(monthlyTarget)}</strong>
                    </div>
                    <div>
                        <span>${t("goalActivity")}</span>
                        <strong>${formatMoney(monthlySaved)}</strong>
                    </div>
                </div>

                ${projection && !isGoalCompleted(goal) ? `
                    <div class="goal-projection">
                        <span>${currentLanguage === "pt-BR" ? "Estimativa pelo ritmo atual" : "Estimated at current pace"}</span>
                        <strong>${formatDate(projection.date)}</strong>
                    </div>
                ` : ""}

                <div class="goal-status ${status.className}">
                    <i data-lucide="${status.icon}"></i>
                    ${status.text} · ${escapeHTML(getGoalDateLabel(goal))}
                </div>

                <div class="goal-card-actions">
                    <button class="button button-primary" data-goal-action="deposit" data-id="${escapeHTML(goal.id)}" ${isGoalCompleted(goal) ? "disabled" : ""}>
                        <i data-lucide="plus"></i>${t("deposit")}
                    </button>

                    <button class="button button-ghost" data-goal-action="withdraw" data-id="${escapeHTML(goal.id)}" ${current <= 0 ? "disabled" : ""}>
                        <i data-lucide="minus"></i>${t("withdraw")}
                    </button>

                    <button class="small-action" data-goal-action="edit" data-id="${escapeHTML(goal.id)}" title="${t("edit")}">
                        <i data-lucide="pencil"></i>
                    </button>

                    <button class="small-action delete" data-goal-action="delete" data-id="${escapeHTML(goal.id)}" title="${t("delete")}">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            </article>
        `;
    }).join("");

    renderGoalHistory();
    renderIcons();
}

// ======================================================
// GOAL HISTORY
// ======================================================

function renderGoalHistory() {
    const container = $("goals-history");
    if (!container) return;

    const history = goals.flatMap(goal =>
        (goal.history || []).map(item => ({
            ...item,
            goalId: goal.id,
            goalName: goal.name
        }))
    );

    history.sort((a, b) => {
        const dateA = a.createdAt || new Date(`${a.date}T00:00:00`).getTime();
        const dateB = b.createdAt || new Date(`${b.date}T00:00:00`).getTime();

        return dateB - dateA;
    });

    const recent = history.slice(0, 20);

    if (!recent.length) {
        container.innerHTML = `
            <div class="goal-empty">
                <i data-lucide="history"></i>
                <strong>${t("noGoalActivity")}</strong>
                <p>${t("goalActivityEmpty")}</p>
            </div>
        `;
        renderIcons();
        return;
    }

    container.innerHTML = recent.map(item => {
        const isDeposit = item.type === "deposit";

        return `
            <div class="goal-history-item">
                <div class="goal-history-icon ${isDeposit ? "" : "withdrawal"}">
                    <i data-lucide="${isDeposit ? "arrow-down-left" : "arrow-up-right"}"></i>
                </div>

                <div class="goal-history-main">
                    <strong>${escapeHTML(item.goalName)}</strong>
                    <span>${isDeposit ? t("deposit") : t("withdrawal")} · ${formatDate(item.date)}</span>
                </div>

                <span class="goal-history-amount ${isDeposit ? "deposit" : "withdrawal"}">
                    ${isDeposit ? "+" : "-"}${formatMoney(item.amount)}
                </span>
            </div>
        `;
    }).join("");

    renderIcons();
}

// ======================================================
// CREATE AND EDIT GOALS
// ======================================================

function openGoalModal(goal = null) {
    editingGoalId = goal ? goal.id : null;

    $("goal-modal-title").textContent = goal
        ? t("editGoal")
        : t("createGoal");

    $("goal-name").value = goal ? goal.name : "";
    $("goal-description").value = goal ? goal.description || "" : "";

    $("goal-target").value = goal
        ? convertFromUSD(Number(goal.targetAmount)).toFixed(2)
        : "";

    $("goal-initial").value = goal
        ? convertFromUSD(Number(goal.currentAmount)).toFixed(2)
        : "0";

    $("goal-deadline").value = goal ? goal.deadline : getLocalDate();

    $("goal-target-symbol").textContent = getAmountSymbol();
    $("goal-initial-symbol").textContent = getAmountSymbol();

    $("goal-initial").disabled = Boolean(goal);

    $("goal-modal").classList.add("open");
}

function closeGoalModal() {
    $("goal-modal").classList.remove("open");
    $("goal-form").reset();
    $("goal-initial").disabled = false;
    editingGoalId = null;
}

$("goal-form").addEventListener("submit", async event => {
    event.preventDefault();

    const name = $("goal-name").value.trim();
    const description = $("goal-description").value.trim();
    const enteredTarget = Number($("goal-target").value);
    const enteredInitial = Number($("goal-initial").value);
    const deadline = $("goal-deadline").value;

    if (!name || !Number.isFinite(enteredTarget) || enteredTarget <= 0 || !deadline) {
        showToast(t("validGoal"), "error");
        return;
    }

    if (editingGoalId) {
        const existing = goals.find(item => item.id === editingGoalId);

        if (!existing) {
            showToast(t("goalNotFound"), "error");
            closeGoalModal();
            return;
        }

        existing.name = name;
        existing.description = description;
        existing.targetAmount = convertToUSD(enteredTarget);
        existing.deadline = deadline;
    } else {
        if (!Number.isFinite(enteredInitial) || enteredInitial < 0) {
            showToast(t("initialInvalid"), "error");
            return;
        }

        if (enteredInitial > enteredTarget) {
            showToast(t("invalidInitial"), "error");
            return;
        }

        const initialAmount = convertToUSD(enteredInitial);

        const goal = {
            id: createId(),
            name,
            description,
            targetAmount: convertToUSD(enteredTarget),
            currentAmount: initialAmount,
            deadline,
            history: []
        };

        if (initialAmount > 0) {
            goal.history.push({
                id: createId(),
                type: "deposit",
                amount: initialAmount,
                date: getLocalDate(),
                createdAt: Date.now()
            });
        }

        goals.push(goal);
    }

    await saveGoals();

    renderGoals();
    closeGoalModal();

    showToast(t("goalSaved"));
});

// ======================================================
// GOAL DEPOSITS AND WITHDRAWALS
// ======================================================

function openGoalMovementModal(goal, type) {
    if (!goal) return;

    if (type === "deposit" && isGoalCompleted(goal)) {
        showToast(t("goalAlreadyComplete"), "error");
        return;
    }

    if (type === "withdraw" && Number(goal.currentAmount) <= 0) {
        showToast(t("nothingToWithdraw"), "error");
        return;
    }

    activeMovementGoalId = goal.id;
    activeMovementType = type;

    const isDeposit = type === "deposit";

    $("goal-movement-title").textContent = isDeposit
        ? t("addMoney")
        : t("withdrawMoney");

    $("goal-movement-description").textContent =
        `${goal.name} · ${t("currentSaved")}: ${formatMoney(goal.currentAmount)}`;

    $("goal-movement-symbol").textContent = getAmountSymbol();
    $("goal-movement-amount").value = "";

    $("goal-movement-modal").classList.add("open");
}

function closeGoalMovementModal() {
    $("goal-movement-modal").classList.remove("open");
    $("goal-movement-form").reset();

    activeMovementGoalId = null;
    activeMovementType = "deposit";
}

$("goal-movement-form").addEventListener("submit", async event => {
    event.preventDefault();

    const goal = goals.find(item => item.id === activeMovementGoalId);

    if (!goal) {
        showToast(t("goalNotFound"), "error");
        closeGoalMovementModal();
        return;
    }

    const enteredAmount = Number($("goal-movement-amount").value);

    if (!Number.isFinite(enteredAmount) || enteredAmount <= 0) {
        showToast(t("validAmount"), "error");
        return;
    }

    const amountUSD = convertToUSD(enteredAmount);
    const currentAmount = Number(goal.currentAmount);

    if (activeMovementType === "deposit") {
        const remaining = getGoalRemaining(goal);

        if (amountUSD > remaining) {
            showToast(`${t("depositTooLarge")} ${formatMoney(remaining)}`, "error");
            return;
        }

        goal.currentAmount = currentAmount + amountUSD;
    } else {
        if (amountUSD > currentAmount) {
            showToast(`${t("withdrawTooLarge")} ${formatMoney(currentAmount)}`, "error");
            return;
        }

        goal.currentAmount = currentAmount - amountUSD;
    }

    if (!Array.isArray(goal.history)) {
        goal.history = [];
    }

    goal.history.push({
        id: createId(),
        type: activeMovementType,
        amount: amountUSD,
        date: getLocalDate(),
        createdAt: Date.now()
    });

    await saveGoals();

    renderGoals();
    closeGoalMovementModal();

    showToast(t("movementSaved"));
});

// GOAL ACTIONS

$("goals-list").addEventListener("click", async event => {
    const button = event.target.closest("button[data-goal-action]");
    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.goalAction;

    const goal = goals.find(item => item.id === id);
    if (!goal) return;

    if (action === "deposit") openGoalMovementModal(goal, "deposit");
    if (action === "withdraw") openGoalMovementModal(goal, "withdraw");
    if (action === "edit") openGoalModal(goal);

    if (action === "delete") {
        if (!confirm(t("deleteGoalConfirm"))) return;

        goals = goals.filter(item => item.id !== id);

        await saveGoals();
        renderGoals();

        showToast(t("goalDeleted"));
    }
});

// ======================================================
// SETTINGS AND CURRENCY
// ======================================================

function openSettings() {
    $("exchange-rate").value = settings.exchangeRate;
    $("settings-modal").classList.add("open");
}

$("open-settings").addEventListener("click", openSettings);

$("currency-select").addEventListener("change", event => {
    const currency = event.target.value;

    if (!["USD", "BRL"].includes(currency)) {
        event.target.value = settings.currency;
        return;
    }

    settings.currency = currency;

    saveSettings();
    updateCurrencyDisplay();
});

$("save-settings").addEventListener("click", () => {
    const rate = Number($("exchange-rate").value);

    if (!Number.isFinite(rate) || rate <= 0) {
        showToast(t("validExchangeRate"), "error");
        return;
    }

    settings.exchangeRate = rate;

    saveSettings();

    $("settings-modal").classList.remove("open");

    updateCurrencyDisplay();
});

// ======================================================
// FILTERS
// ======================================================

[
    "search-input",
    "transaction-filter",
    "category-filter",
    "date-from",
    "date-to"
].forEach(id => {
    $(id).addEventListener("input", renderTransactions);
});

$("clear-filters").addEventListener("click", () => {
    $("search-input").value = "";
    $("transaction-filter").value = "all";
    $("category-filter").value = "all";
    $("date-from").value = "";
    $("date-to").value = "";

    renderTransactions();
});

// ======================================================
// NAVIGATION
// ======================================================

function showSection(section) {
    const sections = [
        "dashboard",
        "transactions",
        "analytics",
        "reports",
        "budgets",
        "goals"
    ];

    if (!sections.includes(section)) return;

    sections.forEach(name => {
        $(`${name}-section`).classList.toggle("hidden", name !== section);
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.section === section);
    });

    const titles = {
        dashboard: t("dashboard"),
        transactions: t("transactions"),
        analytics: t("analytics"),
        reports: t("reports"),
        budgets: t("budgets"),
        goals: t("financialGoals")
    };

    $("page-title").textContent = titles[section];

    $("sidebar").classList.remove("open");

    if (section === "transactions") renderTransactions();
    if (section === "analytics") updateCharts();
    if (section === "reports") renderReports();
    if (section === "budgets") renderBudgets();
    if (section === "goals") renderGoals();
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showSection(link.dataset.section);
    });
});

$("view-all").addEventListener("click", () => {
    showSection("transactions");
});

// ======================================================
// MODAL CONTROLS
// ======================================================

$("open-modal").addEventListener("click", () => openTransactionModal());
$("close-modal").addEventListener("click", closeTransactionModal);
$("cancel-modal").addEventListener("click", closeTransactionModal);

$("transaction-modal").addEventListener("click", event => {
    if (event.target === $("transaction-modal")) closeTransactionModal();
});

$("export-csv").addEventListener("click", exportCSV);

$("open-budget-modal").addEventListener("click", () => openBudgetModal());
$("close-budget-modal").addEventListener("click", closeBudgetModal);
$("cancel-budget-modal").addEventListener("click", closeBudgetModal);

$("budget-modal").addEventListener("click", event => {
    if (event.target === $("budget-modal")) closeBudgetModal();
});

$("open-goal-modal").addEventListener("click", () => openGoalModal());
$("close-goal-modal").addEventListener("click", closeGoalModal);
$("cancel-goal-modal").addEventListener("click", closeGoalModal);

$("goal-modal").addEventListener("click", event => {
    if (event.target === $("goal-modal")) closeGoalModal();
});

$("close-goal-movement-modal").addEventListener("click", closeGoalMovementModal);
$("cancel-goal-movement-modal").addEventListener("click", closeGoalMovementModal);

$("goal-movement-modal").addEventListener("click", event => {
    if (event.target === $("goal-movement-modal")) closeGoalMovementModal();
});

$("close-settings").addEventListener("click", () => {
    $("settings-modal").classList.remove("open");
});

$("cancel-settings").addEventListener("click", () => {
    $("settings-modal").classList.remove("open");
});

$("settings-modal").addEventListener("click", event => {
    if (event.target === $("settings-modal")) {
        $("settings-modal").classList.remove("open");
    }
});

// ======================================================
// MONTH SELECTOR
// ======================================================

$("budget-month").addEventListener("change", renderBudgets);

// ======================================================
// MOBILE MENU
// ======================================================

$("menu-toggle").addEventListener("click", () => {
    $("sidebar").classList.toggle("open");
});

// ======================================================
// INITIALIZATION
// ======================================================

async function init() {
    $("date").value = getLocalDate();
    $("budget-month").value = getCurrentMonth();
    $("budget-target-month").value = getCurrentMonth();

    $("currency-select").value = settings.currency;
    $("language-select").value = currentLanguage;
    $("auth-language").value = currentLanguage;

    applyTranslations();
    updateCurrencyDisplay();

    const params = new URLSearchParams(window.location.search);
    const hasRecovery = params.has("code") ||
        window.location.hash.includes("type=recovery");

    if (hasRecovery) {
        $("auth-screen").classList.remove("hidden");
        $("app").classList.add("hidden");
        showAuthForm("new-password-form");
    }

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error("Session error:", error);
        showAuthentication();
        showAuthMessage(t("connectionError"), "error");
        return;
    }

    if (data.session?.user) {
        currentUser = data.session.user;
        await startUserSession();
    } else {
        showAuthentication();
    }

    renderIcons();
}

init();