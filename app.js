/* ==========================================
   VITTA HORTA - SISTEMA OPERACIONAL INTEGRADO
   ========================================== */

// 1. DADOS INICIAIS (FALLBACK)
const DEFAULT_PRODUCTS = [
    { name: "Batata temperada", category: "Tubérculos", salePrice: 12.00, weight: 400, ingredientCost: 3.80, packagingCost: 0.80, yieldFactor: 1.10 },
    { name: "Cenoura em cubos", category: "Legumes", salePrice: 9.50, weight: 300, ingredientCost: 2.90, packagingCost: 0.80, yieldFactor: 1.20 },
    { name: "Abobrinha em rodelas", category: "Legumes", salePrice: 9.50, weight: 300, ingredientCost: 3.20, packagingCost: 0.80, yieldFactor: 1.15 },
    { name: "Abóbora cabotiá em cubos", category: "Legumes", salePrice: 11.00, weight: 400, ingredientCost: 2.50, packagingCost: 0.80, yieldFactor: 1.25 },
    { name: "Mix para sopa", category: "Mixes", salePrice: 13.50, weight: 500, ingredientCost: 4.00, packagingCost: 0.80, yieldFactor: 1.18 },
    { name: "Repolho verde fatiado", category: "Folhas", salePrice: 8.00, weight: 250, ingredientCost: 2.00, packagingCost: 0.80, yieldFactor: 1.15 },
    { name: "Repolho roxo fatiado", category: "Folhas", salePrice: 9.00, weight: 250, ingredientCost: 2.80, packagingCost: 0.80, yieldFactor: 1.15 },
    { name: "Mix de repolhos", category: "Mixes", salePrice: 10.00, weight: 250, ingredientCost: 2.40, packagingCost: 0.80, yieldFactor: 1.15 },
    { name: "Couve fatiada", category: "Folhas", salePrice: 7.50, weight: 200, ingredientCost: 5.00, packagingCost: 0.80, yieldFactor: 1.25 }
];

const DEFAULT_FREIGHTS = [
    { name: "Centro", value: 6.00, obs: "Rota principal Centro" },
    { name: "Petrópolis", value: 8.00, obs: "Rota leste" },
    { name: "Boqueirão", value: 7.00, obs: "Rota norte" },
    { name: "Vergueiro", value: 6.00, obs: "Rota sul" },
    { name: "São Cristóvão", value: 8.00, obs: "Rota oeste" },
    { name: "Lucas Araújo", value: 7.00, obs: "Rota sudoeste" },
    { name: "Retirada (Sem Taxa)", value: 0.00, obs: "Retirada pelo cliente" }
];

const DEFAULT_ORDERS = [
    {
        id: "ord_1",
        clientName: "João Silva",
        phone: "54 99123-4567",
        address: "Rua Bento Gonçalves, 1200",
        bairro: "Centro",
        freightValue: 6.00,
        deliveryDate: "2026-07-12",
        paymentMethod: "Pix",
        status: "Entregue",
        items: [
            { productName: "Batata temperada", quantity: 2 },
            { productName: "Cenoura em cubos", quantity: 1 },
            { productName: "Couve fatiada", quantity: 2 }
        ],
        obs: "Entregar preferencialmente na parte da manhã"
    },
    {
        id: "ord_2",
        clientName: "Maria Santos",
        phone: "54 99234-5678",
        address: "Av. Brasil, 450, Ap 302",
        bairro: "Boqueirão",
        freightValue: 7.00,
        deliveryDate: "2026-07-12",
        paymentMethod: "Cartão de Crédito",
        status: "Produzido",
        items: [
            { productName: "Mix para sopa", quantity: 2 },
            { productName: "Repolho roxo fatiado", quantity: 1 },
            { productName: "Abobrinha em rodelas", quantity: 1 }
        ],
        obs: "Interfone com defeito, ligar ao chegar"
    },
    {
        id: "ord_3",
        clientName: "Pedro Oliveira",
        phone: "54 98112-2334",
        address: "Rua Morom, 1800",
        bairro: "Centro",
        freightValue: 6.00,
        deliveryDate: "2026-07-12",
        paymentMethod: "Pix",
        status: "Pendente",
        items: [
            { productName: "Batata temperada", quantity: 1 },
            { productName: "Abóbora cabotiá em cubos", quantity: 1 },
            { productName: "Mix de repolhos", quantity: 2 }
        ],
        obs: "Sem observações"
    },
    {
        id: "ord_4",
        clientName: "Ana Souza",
        phone: "54 98400-1122",
        address: "Retirada na sede da empresa",
        bairro: "Retirada (Sem Taxa)",
        freightValue: 0.00,
        deliveryDate: "2026-07-12",
        paymentMethod: "Pix",
        status: "Pendente",
        items: [
            { productName: "Couve fatiada", quantity: 3 },
            { productName: "Cenoura em cubos", quantity: 2 },
            { productName: "Batata temperada", quantity: 2 }
        ],
        obs: "Irá retirar no sábado no final da tarde se possível"
    }
];

// 2. ESTADO DA APLICAÇÃO
let state = {
    products: [],
    orders: [],
    freights: [],
    fixedCosts: 150.00
};

// Gráficos (referências globais)
let financeChartInstance = null;
let categoryChartInstance = null;

// Ficha técnica ativa no painel
let activeRecipeIndex = 0;

// 3. INICIALIZAÇÃO E PERSISTÊNCIA
document.addEventListener("DOMContentLoaded", () => {
    loadState();
    setupNavigation();
    setupEventListeners();
    
    // Renderiza a primeira aba
    navigate("dashboard");
    
    // Inicializa ícones
    lucide.createIcons();
});

function loadState() {
    const savedProducts = localStorage.getItem("vh_products");
    const savedOrders = localStorage.getItem("vh_orders");
    const savedFreights = localStorage.getItem("vh_freights");
    const savedFixedCosts = localStorage.getItem("vh_fixed_costs");

    state.products = savedProducts ? JSON.parse(savedProducts) : [...DEFAULT_PRODUCTS];
    state.orders = savedOrders ? JSON.parse(savedOrders) : [...DEFAULT_ORDERS];
    state.freights = savedFreights ? JSON.parse(savedFreights) : [...DEFAULT_FREIGHTS];
    state.fixedCosts = savedFixedCosts ? parseFloat(savedFixedCosts) : 150.00;
}

function saveState() {
    localStorage.setItem("vh_products", JSON.stringify(state.products));
    localStorage.setItem("vh_orders", JSON.stringify(state.orders));
    localStorage.setItem("vh_freights", JSON.stringify(state.freights));
    localStorage.setItem("vh_fixed_costs", state.fixedCosts.toString());
}

// 4. SISTEMA DE ROTAS (ABAS)
function setupNavigation() {
    const menuItems = document.querySelectorAll(".menu-item");
    
    menuItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const tabId = item.getAttribute("data-tab");
            
            // Remove active classes
            menuItems.forEach(mi => mi.classList.remove("active"));
            
            // Add active class
            item.classList.add("active");
            
            navigate(tabId);
            
            // Fecha a sidebar no mobile se estiver aberta
            const sidebar = document.getElementById("sidebar");
            if (sidebar.classList.contains("active")) {
                sidebar.classList.remove("active");
            }
        });
    });
}

function navigate(tabId) {
    // Altera visibilidade das seções
    const sections = document.querySelectorAll(".tab-content");
    sections.forEach(sec => sec.classList.remove("active"));
    
    const targetSection = document.getElementById(`${tabId}-tab`);
    if (targetSection) {
        targetSection.classList.add("active");
    }
    
    // Atualiza título da página
    const titles = {
        dashboard: "Dashboard & Resumo Financeiro",
        pedidos: "Controle de Pedidos da Semana",
        producao: "Mapa e Controle de Produção",
        compras: "Lista de Compras Automatizada",
        produtos: "Cadastro de Produtos",
        fichatecnica: "Fichas Técnicas e Margens",
        frete: "Calculadora de Frete por Bairro",
        whatsapp: "Formatador para WhatsApp"
    };
    
    document.getElementById("pageTitle").textContent = titles[tabId] || "Vitta Horta";
    
    // Executa renderizadores específicos da aba
    switch (tabId) {
        case "dashboard":
            renderDashboard();
            break;
        case "pedidos":
            renderOrders();
            break;
        case "producao":
            renderProduction();
            break;
        case "compras":
            renderShoppingList();
            break;
        case "produtos":
            renderProducts();
            break;
        case "fichatecnica":
            renderRecipes();
            break;
        case "frete":
            renderFreights();
            break;
        case "whatsapp":
            renderWhatsApp();
            break;
    }
}

// 5. EVENTOS DO SISTEMA
function setupEventListeners() {
    // Toggle Mobile Sidebar
    const menuToggleBtn = document.getElementById("menuToggleBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const sidebar = document.getElementById("sidebar");
    
    menuToggleBtn.addEventListener("click", () => sidebar.classList.add("active"));
    closeSidebarBtn.addEventListener("click", () => sidebar.classList.remove("active"));
    
    // Toggle Theme (Dark/Light)
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeIcon = document.getElementById("themeIcon");
    
    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        const isDark = document.body.classList.contains("dark-theme");
        themeIcon.setAttribute("data-lucide", isDark ? "sun" : "moon");
        lucide.createIcons();
        
        // Redesenhar gráficos para ajustar as cores se necessário
        if (document.getElementById("dashboard-tab").classList.contains("active")) {
            renderDashboard();
        }
    });

    // CUSTOS FIXOS
    document.getElementById("btnEditCustosFixos").addEventListener("click", () => {
        document.getElementById("inputCustoFixoSabor").value = state.fixedCosts;
        openModal("custosFixosModal");
    });
    
    document.getElementById("closeCustosFixosModal").addEventListener("click", () => closeModal("custosFixosModal"));
    
    document.getElementById("custosFixosForm").addEventListener("submit", (e) => {
        e.preventDefault();
        state.fixedCosts = parseFloat(document.getElementById("inputCustoFixoSabor").value) || 0;
        saveState();
        closeModal("custosFixosModal");
        renderDashboard();
    });

    // PRODUTOS
    document.getElementById("btnNewProduct").addEventListener("click", () => openProductModal());
    document.getElementById("closeProductModal").addEventListener("click", () => closeModal("productModal"));
    document.getElementById("btnCancelProduct").addEventListener("click", () => closeModal("productModal"));
    document.getElementById("productForm").addEventListener("submit", handleProductFormSubmit);
    
    // Pesquisa de Produtos
    document.getElementById("searchProductsInput").addEventListener("input", (e) => {
        renderProducts(e.target.value);
    });

    // FRETE
    document.getElementById("btnNewFreight").addEventListener("click", () => openFreightModal());
    document.getElementById("closeFreightModal").addEventListener("click", () => closeModal("freightModal"));
    document.getElementById("freightForm").addEventListener("submit", handleFreightFormSubmit);
    
    // Simulador de Frete
    document.getElementById("freteSimulateBairro").addEventListener("change", (e) => {
        const value = parseFloat(e.target.value);
        const selectedOption = e.target.options[e.target.selectedIndex];
        const label = selectedOption.text;
        
        const calcResult = document.getElementById("freightCalcResult");
        const freightVal = calcResult.querySelector(".freight-value");
        const freightDesc = calcResult.querySelector(".freight-desc");
        
        if (isNaN(value)) {
            freightVal.textContent = "R$ 0,00";
            freightDesc.textContent = "Selecione um bairro acima para ver o frete de entrega.";
        } else {
            freightVal.textContent = formatCurrency(value);
            freightDesc.textContent = `Taxa de entrega estimada para rota de Passo Fundo (${label}).`;
        }
    });

    // PEDIDOS
    document.getElementById("btnNewOrder").addEventListener("click", () => openOrderModal());
    document.getElementById("closeOrderModal").addEventListener("click", () => closeModal("orderModal"));
    document.getElementById("btnCancelOrder").addEventListener("click", () => closeModal("orderModal"));
    document.getElementById("orderForm").addEventListener("submit", handleOrderFormSubmit);
    document.getElementById("btnAddOrderItem").addEventListener("click", () => addOrderItemRow());
    document.getElementById("ordBairro").addEventListener("change", updateOrderTotals);
    
    // Pesquisa e Filtros de Pedidos
    document.getElementById("searchOrdersInput").addEventListener("input", filterAndRenderOrders);
    document.getElementById("filterOrderStatus").addEventListener("change", filterAndRenderOrders);

    // IMPRESSÃO MAPA PRODUÇÃO
    document.getElementById("btnPrintProduction").addEventListener("click", () => {
        window.print();
    });

    // MENSAGEM WHATSAPP
    document.getElementById("whatsappOrderSelect").addEventListener("change", handleWhatsAppOrderChange);
    document.getElementById("btnCopyWhatsAppMsg").addEventListener("click", copyWhatsAppMessage);

    // COPIAR LISTA DE COMPRAS
    document.getElementById("btnCopyShoppingList").addEventListener("click", copyShoppingListText);
}

// 6. CONTROLADORES DE MODAIS
function openModal(id) {
    document.getElementById(id).classList.add("active");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("active");
}

// ==========================================
// MÓDULO: CADASTRO DE PRODUTOS
// ==========================================
function renderProducts(filterQuery = "") {
    const tbody = document.getElementById("productsTableBody");
    tbody.innerHTML = "";
    
    const query = filterQuery.toLowerCase().trim();
    const filtered = state.products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
    
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="text-center text-muted">Nenhum produto cadastrado.</td></tr>`;
        return;
    }

    filtered.forEach((p, idx) => {
        const actualIndex = state.products.findIndex(prod => prod.name === p.name);
        
        // Cálculos
        const rawIngredientCostPerPkg = (p.ingredientCost * (p.weight / 1000)) * p.yieldFactor;
        const totalCost = rawIngredientCostPerPkg + p.packagingCost;
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${escapeHtml(p.name)}</strong></td>
            <td><span class="badge badge-pending">${escapeHtml(p.category)}</span></td>
            <td class="text-right font-medium">${formatCurrency(p.salePrice)}</td>
            <td class="text-right text-muted">${formatCurrency(rawIngredientCostPerPkg)} <small>(Insumo)</small></td>
            <td class="text-right text-muted">${formatCurrency(p.packagingCost)} <small>(Emb.)</small></td>
            <td class="text-right font-bold text-danger">${formatCurrency(totalCost)}</td>
            <td class="text-center">${p.weight}g</td>
            <td class="text-center font-medium">${p.yieldFactor.toFixed(2)}x</td>
            <td class="actions-cell">
                <button class="btn-icon" onclick="openProductModal(${actualIndex})" title="Editar Produto">
                    <i data-lucide="edit"></i>
                </button>
                <button class="btn-icon btn-icon-danger" onclick="deleteProduct(${actualIndex})" title="Excluir Produto">
                    <i data-lucide="trash-2"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    lucide.createIcons();
}

function openProductModal(index = -1) {
    const form = document.getElementById("productForm");
    form.reset();
    
    if (index >= 0) {
        const p = state.products[index];
        document.getElementById("productFormIndex").value = index;
        document.getElementById("productModalTitle").textContent = "Editar Produto";
        document.getElementById("prodName").value = p.name;
        document.getElementById("prodCategory").value = p.category;
        document.getElementById("prodWeight").value = p.weight;
        document.getElementById("prodSalePrice").value = p.salePrice;
        document.getElementById("prodIngredientCost").value = p.ingredientCost;
        document.getElementById("prodPackagingCost").value = p.packagingCost;
        document.getElementById("prodYieldFactor").value = p.yieldFactor;
    } else {
        document.getElementById("productFormIndex").value = -1;
        document.getElementById("productModalTitle").textContent = "Cadastrar Novo Produto";
        document.getElementById("prodYieldFactor").value = 1.15; // padrão 15% de perda
        document.getElementById("prodPackagingCost").value = 0.80; // padrão
    }
    
    openModal("productModal");
}

function handleProductFormSubmit(e) {
    e.preventDefault();
    
    const index = parseInt(document.getElementById("productFormIndex").value);
    
    const productData = {
        name: document.getElementById("prodName").value.trim(),
        category: document.getElementById("prodCategory").value,
        weight: parseInt(document.getElementById("prodWeight").value),
        salePrice: parseFloat(document.getElementById("prodSalePrice").value),
        ingredientCost: parseFloat(document.getElementById("prodIngredientCost").value),
        packagingCost: parseFloat(document.getElementById("prodPackagingCost").value),
        yieldFactor: parseFloat(document.getElementById("prodYieldFactor").value)
    };

    if (index >= 0) {
        // Editando existente
        const oldName = state.products[index].name;
        state.products[index] = productData;
        
        // Atualiza referências em pedidos se o nome mudou
        if (oldName !== productData.name) {
            state.orders.forEach(ord => {
                ord.items.forEach(it => {
                    if (it.productName === oldName) {
                        it.productName = productData.name;
                    }
                });
            });
        }
    } else {
        // Cadastrando novo
        // Valida se já existe
        if (state.products.some(p => p.name.toLowerCase() === productData.name.toLowerCase())) {
            alert("Já existe um produto cadastrado com este nome!");
            return;
        }
        state.products.push(productData);
    }
    
    saveState();
    closeModal("productModal");
    renderProducts();
    
    // Atualiza outras abas
    if (activeRecipeIndex >= state.products.length) {
        activeRecipeIndex = 0;
    }
}

function deleteProduct(index) {
    if (confirm(`Tem certeza que deseja excluir o produto "${state.products[index].name}"?`)) {
        state.products.splice(index, 1);
        saveState();
        renderProducts();
        
        if (activeRecipeIndex >= state.products.length) {
            activeRecipeIndex = Math.max(0, state.products.length - 1);
        }
    }
}

// ==========================================
// MÓDULO: CALCULADORA DE FRETE
// ==========================================
function renderFreights() {
    // Tabela de fretes
    const tbody = document.getElementById("freightTableBody");
    tbody.innerHTML = "";
    
    state.freights.forEach((f, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${escapeHtml(f.name)}</strong></td>
            <td class="text-right font-medium">${formatCurrency(f.value)}</td>
            <td><span class="text-muted">${escapeHtml(f.obs || "-")}</span></td>
            <td class="actions-cell">
                <button class="btn-icon" onclick="openFreightModal(${idx})" title="Editar Taxa">
                    <i data-lucide="edit"></i>
                </button>
                <button class="btn-icon btn-icon-danger" onclick="deleteFreight(${idx})" title="Excluir Taxa" ${f.name === 'Retirada (Sem Taxa)' ? 'disabled' : ''}>
                    <i data-lucide="trash-2"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    // Simulador select
    const simSelect = document.getElementById("freightSimulateBairro");
    simSelect.innerHTML = `<option value="">Selecione um bairro...</option>`;
    
    state.freights.forEach(f => {
        const opt = document.createElement("option");
        opt.value = f.value;
        opt.textContent = `${f.name} (${formatCurrency(f.value)})`;
        simSelect.appendChild(opt);
    });
    
    lucide.createIcons();
}

function openFreightModal(index = -1) {
    const form = document.getElementById("freightForm");
    form.reset();
    
    if (index >= 0) {
        const f = state.freights[index];
        document.getElementById("freightFormIndex").value = index;
        document.getElementById("freightModalTitle").textContent = "Editar Taxa de Entrega";
        document.getElementById("freightBairroName").value = f.name;
        document.getElementById("freightValue").value = f.value;
        document.getElementById("freightObs").value = f.obs || "";
        
        // Bloquear edição de nome do 'Retirada' para manter consistência
        if (f.name === "Retirada (Sem Taxa)") {
            document.getElementById("freightBairroName").readOnly = true;
        } else {
            document.getElementById("freightBairroName").readOnly = false;
        }
    } else {
        document.getElementById("freightFormIndex").value = -1;
        document.getElementById("freightModalTitle").textContent = "Adicionar Bairro";
        document.getElementById("freightBairroName").readOnly = false;
    }
    
    openModal("freightModal");
}

function handleFreightFormSubmit(e) {
    e.preventDefault();
    
    const index = parseInt(document.getElementById("freightFormIndex").value);
    
    const freightData = {
        name: document.getElementById("freightBairroName").value.trim(),
        value: parseFloat(document.getElementById("freightValue").value),
        obs: document.getElementById("freightObs").value.trim()
    };

    if (index >= 0) {
        const oldName = state.freights[index].name;
        state.freights[index] = freightData;
        
        // Atualiza frete nos pedidos em aberto
        state.orders.forEach(ord => {
            if (ord.bairro === oldName) {
                ord.bairro = freightData.name;
                ord.freightValue = freightData.value;
            }
        });
    } else {
        if (state.freights.some(f => f.name.toLowerCase() === freightData.name.toLowerCase())) {
            alert("Este bairro já está cadastrado!");
            return;
        }
        state.freights.push(freightData);
    }
    
    saveState();
    closeModal("freightModal");
    renderFreights();
}

function deleteFreight(index) {
    const f = state.freights[index];
    if (f.name === "Retirada (Sem Taxa)") {
        alert("A opção de retirada própria não pode ser excluída.");
        return;
    }
    
    if (confirm(`Tem certeza que deseja excluir a taxa de entrega para o bairro "${f.name}"?`)) {
        state.freights.splice(index, 1);
        saveState();
        renderFreights();
    }
}

// ==========================================
// MÓDULO: CONTROLE DE PEDIDOS DA SEMANA
// ==========================================
function filterAndRenderOrders() {
    const query = document.getElementById("searchOrdersInput").value.toLowerCase().trim();
    const statusFilter = document.getElementById("filterOrderStatus").value;
    
    renderOrders(query, statusFilter);
}

function renderOrders(filterQuery = "", statusFilter = "all") {
    const tbody = document.getElementById("ordersTableBody");
    tbody.innerHTML = "";
    
    let filtered = [...state.orders];
    
    if (filterQuery) {
        filtered = filtered.filter(o => o.clientName.toLowerCase().includes(filterQuery) || o.address.toLowerCase().includes(filterQuery));
    }
    
    if (statusFilter !== "all") {
        filtered = filtered.filter(o => o.status === statusFilter);
    }
    
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="text-center text-muted">Nenhum pedido encontrado.</td></tr>`;
        return;
    }

    filtered.forEach(o => {
        const actualIndex = state.orders.findIndex(ord => ord.id === o.id);
        
        // Calcula totais
        let subtotal = 0;
        let itemsSummary = [];
        
        o.items.forEach(it => {
            const p = state.products.find(prod => prod.name === it.productName);
            const price = p ? p.salePrice : 0;
            const itemCost = price * it.quantity;
            subtotal += itemCost;
            itemsSummary.push(`${it.quantity}x ${it.productName}`);
        });
        
        const total = subtotal + o.freightValue;
        
        let statusClass = "badge-pending";
        if (o.status === "Produzido") statusClass = "badge-produced";
        if (o.status === "Entregue") statusClass = "badge-success";
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <strong>${escapeHtml(o.clientName)}</strong><br>
                <small class="text-muted"><i data-lucide="phone" style="width:10px;height:10px;display:inline-block"></i> ${escapeHtml(o.phone)}</small>
            </td>
            <td>${formatDate(o.deliveryDate)}</td>
            <td>${o.bairro === 'Retirada (Sem Taxa)' ? '<span class="text-primary font-medium">Retirada</span>' : escapeHtml(o.bairro)}</td>
            <td class="max-w-200"><small>${escapeHtml(itemsSummary.join(", "))}</small></td>
            <td class="text-right font-medium">${formatCurrency(subtotal)}</td>
            <td class="text-right text-muted">${formatCurrency(o.freightValue)}</td>
            <td class="text-right font-bold text-success">${formatCurrency(total)}</td>
            <td>
                <span class="badge ${statusClass}" onclick="cycleOrderStatus('${o.id}')" style="cursor:pointer" title="Clique para alterar status">
                    ${o.status}
                </span>
            </td>
            <td class="actions-cell">
                <button class="btn-icon" onclick="openOrderModal(${actualIndex})" title="Editar Pedido">
                    <i data-lucide="edit"></i>
                </button>
                <button class="btn-icon btn-icon-danger" onclick="deleteOrder(${actualIndex})" title="Excluir Pedido">
                    <i data-lucide="trash-2"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    lucide.createIcons();
}

function cycleOrderStatus(orderId) {
    const ord = state.orders.find(o => o.id === orderId);
    if (!ord) return;
    
    if (ord.status === "Pendente") {
        ord.status = "Produzido";
    } else if (ord.status === "Produzido") {
        ord.status = "Entregue";
    } else {
        ord.status = "Pendente";
    }
    
    saveState();
    filterAndRenderOrders();
}

function openOrderModal(index = -1) {
    const form = document.getElementById("orderForm");
    form.reset();
    
    // Limpa lista de itens
    document.getElementById("orderItemsList").innerHTML = "";
    
    // Popula select de bairro
    const bairroSelect = document.getElementById("ordBairro");
    bairroSelect.innerHTML = `<option value="">Selecione...</option>`;
    state.freights.forEach(f => {
        const opt = document.createElement("option");
        opt.value = f.name;
        opt.textContent = `${f.name} (${formatCurrency(f.value)})`;
        bairroSelect.appendChild(opt);
    });
    
    if (index >= 0) {
        const o = state.orders[index];
        document.getElementById("orderFormIndex").value = index;
        document.getElementById("orderModalTitle").textContent = "Editar Pedido";
        document.getElementById("ordClientName").value = o.clientName;
        document.getElementById("ordPhone").value = o.phone;
        document.getElementById("ordAddress").value = o.address;
        document.getElementById("ordBairro").value = o.bairro;
        document.getElementById("ordDeliveryDate").value = o.deliveryDate;
        document.getElementById("ordPaymentMethod").value = o.paymentMethod;
        document.getElementById("ordStatus").value = o.status;
        document.getElementById("ordObs").value = o.obs || "";
        
        // Popula itens
        o.items.forEach(it => addOrderItemRow(it.productName, it.quantity));
    } else {
        document.getElementById("orderFormIndex").value = -1;
        document.getElementById("orderModalTitle").textContent = "Novo Pedido da Semana";
        document.getElementById("ordStatus").value = "Pendente";
        document.getElementById("ordPaymentMethod").value = "Pix";
        
        // Tenta setar a data de entrega para o próximo domingo
        const nextSunday = getNextSundayDate();
        document.getElementById("ordDeliveryDate").value = nextSunday;
        
        // Adiciona uma linha de item em branco por padrão
        addOrderItemRow();
    }
    
    updateOrderTotals();
    openModal("orderModal");
    lucide.createIcons();
}

function addOrderItemRow(productName = "", quantity = 1) {
    const container = document.getElementById("orderItemsList");
    const row = document.createElement("div");
    row.className = "order-item-row";
    
    // Monta Select de Produtos
    let options = `<option value="">Selecione o produto...</option>`;
    state.products.forEach(p => {
        const selected = p.name === productName ? "selected" : "";
        options += `<option value="${escapeHtml(p.name)}" ${selected}>${escapeHtml(p.name)} (${formatCurrency(p.salePrice)})</option>`;
    });
    
    row.innerHTML = `
        <select class="form-control item-product-select" required>
            ${options}
        </select>
        <input type="number" class="form-control item-qty-input" value="${quantity}" min="1" step="1" placeholder="Qtd" required>
        <span class="order-item-subtotal">R$ 0,00</span>
        <button type="button" class="btn-icon btn-icon-danger btn-sm" onclick="this.closest('.order-item-row').remove(); updateOrderTotals();" title="Remover item">
            <i data-lucide="minus"></i>
        </button>
    `;
    
    container.appendChild(row);
    
    // Adiciona escuta aos inputs para atualizar totais
    row.querySelector(".item-product-select").addEventListener("change", updateOrderTotals);
    row.querySelector(".item-qty-input").addEventListener("input", updateOrderTotals);
    
    updateOrderTotals();
    lucide.createIcons();
}

function updateOrderTotals() {
    let subtotal = 0;
    const itemRows = document.querySelectorAll(".order-item-row");
    
    itemRows.forEach(row => {
        const prodName = row.querySelector(".item-product-select").value;
        const qty = parseInt(row.querySelector(".item-qty-input").value) || 0;
        
        const p = state.products.find(prod => prod.name === prodName);
        const price = p ? p.salePrice : 0;
        const lineTotal = price * qty;
        subtotal += lineTotal;
        
        row.querySelector(".order-item-subtotal").textContent = formatCurrency(lineTotal);
    });
    
    // Frete
    const bairroName = document.getElementById("ordBairro").value;
    const freight = state.freights.find(f => f.name === bairroName);
    const freightVal = freight ? freight.value : 0;
    
    const total = subtotal + freightVal;
    
    document.getElementById("orderSubtotal").textContent = formatCurrency(subtotal);
    document.getElementById("orderFreightTotal").textContent = formatCurrency(freightVal);
    document.getElementById("orderGrandTotal").textContent = formatCurrency(total);
}

function handleOrderFormSubmit(e) {
    e.preventDefault();
    
    const index = parseInt(document.getElementById("orderFormIndex").value);
    
    // Coleta itens
    const items = [];
    const itemRows = document.querySelectorAll(".order-item-row");
    
    if (itemRows.length === 0) {
        alert("O pedido precisa conter pelo menos 1 produto!");
        return;
    }
    
    let hasInvalidItem = false;
    itemRows.forEach(row => {
        const prodName = row.querySelector(".item-product-select").value;
        const qty = parseInt(row.querySelector(".item-qty-input").value) || 0;
        
        if (!prodName || qty <= 0) {
            hasInvalidItem = true;
        } else {
            items.push({ productName: prodName, quantity: qty });
        }
    });
    
    if (hasInvalidItem) {
        alert("Verifique os produtos e quantidades selecionadas!");
        return;
    }
    
    const bairroName = document.getElementById("ordBairro").value;
    const freight = state.freights.find(f => f.name === bairroName);
    const freightVal = freight ? freight.value : 0;
    
    const orderData = {
        id: index >= 0 ? state.orders[index].id : "ord_" + Date.now(),
        clientName: document.getElementById("ordClientName").value.trim(),
        phone: document.getElementById("ordPhone").value.trim(),
        address: document.getElementById("ordAddress").value.trim(),
        bairro: bairroName,
        freightValue: freightVal,
        deliveryDate: document.getElementById("ordDeliveryDate").value,
        paymentMethod: document.getElementById("ordPaymentMethod").value,
        status: document.getElementById("ordStatus").value,
        items: items,
        obs: document.getElementById("ordObs").value.trim()
    };

    if (index >= 0) {
        state.orders[index] = orderData;
    } else {
        state.orders.push(orderData);
    }
    
    saveState();
    closeModal("orderModal");
    filterAndRenderOrders();
}

function deleteOrder(index) {
    if (confirm(`Excluir permanentemente o pedido de "${state.orders[index].clientName}"?`)) {
        state.orders.splice(index, 1);
        saveState();
        filterAndRenderOrders();
    }
}

// ==========================================
// MÓDULO: MAPA DE PRODUÇÃO
// ==========================================
function renderProduction() {
    const tbody = document.getElementById("productionTableBody");
    tbody.innerHTML = "";
    
    // Agrupa pedidos
    const totals = {};
    
    state.orders.forEach(ord => {
        ord.items.forEach(it => {
            if (!totals[it.productName]) {
                totals[it.productName] = 0;
            }
            totals[it.productName] += it.quantity;
        });
    });
    
    const productsInProduction = Object.keys(totals);
    
    if (productsInProduction.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">Sem pedidos registrados para consolidar produção.</td></tr>`;
        document.getElementById("productionChecklist").innerHTML = `<p class="text-muted text-center">Nenhum pacote pendente de separação.</p>`;
        return;
    }
    
    productsInProduction.forEach(prodName => {
        const p = state.products.find(prod => prod.name === prodName);
        if (!p) return;
        
        const packagesQty = totals[prodName];
        const netWeightKg = (packagesQty * p.weight) / 1000;
        const lossWeightKg = netWeightKg * (p.yieldFactor - 1);
        const grossWeightKg = netWeightKg * p.yieldFactor;
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${escapeHtml(p.name)}</strong></td>
            <td>${p.weight}g</td>
            <td class="text-center font-bold">${packagesQty} pacotes</td>
            <td class="text-center font-medium">${netWeightKg.toFixed(2)} kg</td>
            <td class="text-center text-muted">${lossWeightKg.toFixed(2)} kg (${Math.round((p.yieldFactor - 1) * 100)}%)</td>
            <td class="text-center font-bold text-primary">${grossWeightKg.toFixed(2)} kg</td>
        `;
        tbody.appendChild(tr);
    });
    
    // Checklist de separação / picking por cliente
    const checklistDiv = document.getElementById("productionChecklist");
    checklistDiv.innerHTML = "";
    
    state.orders.forEach((ord, oIdx) => {
        const itemsText = ord.items.map(it => `${it.quantity}x ${it.productName}`).join(", ");
        
        const item = document.createElement("div");
        item.className = `checklist-item ${ord.status === 'Entregue' || ord.status === 'Produzido' ? 'checked' : ''}`;
        item.id = `chk_order_${ord.id}`;
        
        item.innerHTML = `
            <div class="checklist-checkbox" onclick="toggleChecklistOrder('${ord.id}')">
                <i data-lucide="check"></i>
            </div>
            <div class="checklist-text">
                <strong>${escapeHtml(ord.clientName)}</strong>
                <span>${itemsText}</span>
                <span class="text-muted"><i data-lucide="map-pin" style="width:10px;height:10px;display:inline-block"></i> ${escapeHtml(ord.bairro)} - ${escapeHtml(ord.address)}</span>
            </div>
        `;
        checklistDiv.appendChild(item);
    });
    
    lucide.createIcons();
}

function toggleChecklistOrder(orderId) {
    const ord = state.orders.find(o => o.id === orderId);
    if (!ord) return;
    
    if (ord.status === "Pendente") {
        ord.status = "Produzido";
    } else {
        ord.status = "Pendente";
    }
    
    saveState();
    renderProduction();
}

// ==========================================
// MÓDULO: LISTA DE COMPRAS DA SEMANA
// ==========================================
function renderShoppingList() {
    const rawTbody = document.getElementById("shoppingListTableBody");
    const pkgTbody = document.getElementById("packagingListTableBody");
    
    rawTbody.innerHTML = "";
    pkgTbody.innerHTML = "";
    
    // 1. Agrega produtos demandados
    const demand = {}; // { productName: quantity }
    state.orders.forEach(ord => {
        ord.items.forEach(it => {
            if (!demand[it.productName]) {
                demand[it.productName] = 0;
            }
            demand[it.productName] += it.quantity;
        });
    });
    
    if (Object.keys(demand).length === 0) {
        rawTbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Nenhum produto em pedidos da semana.</td></tr>`;
        pkgTbody.innerHTML = `<tr><td colspan="3" class="text-center text-muted">Nenhuma embalagem necessária.</td></tr>`;
        document.getElementById("shoppingTotalCost").textContent = "R$ 0,00";
        return;
    }
    
    let totalGroceryCost = 0;
    let totalPackagingCost = 0;
    
    // 2. Tabela de Insumos Brutos (Matéria-prima)
    // Agrupamento por ingrediente correspondente ao nome do produto (considerando 1 ingrediente por produto para simplificar)
    const rawIngredients = {}; // { ingredientName: { qtyKg, costPerKg, category } }
    
    Object.keys(demand).forEach(prodName => {
        const p = state.products.find(prod => prod.name === prodName);
        if (!p) return;
        
        const packagesQty = demand[prodName];
        // Peso limpo necessário em kg
        const netWeightKg = (packagesQty * p.weight) / 1000;
        // Peso bruto com fator de correção
        const grossWeightKg = netWeightKg * p.yieldFactor;
        
        // O ingrediente bruto para cenoura em cubos é "Cenoura", etc.
        let ingredientName = p.name.split(" fatiada")[0].split(" em cubos")[0].split(" em rodelas")[0].split(" temperada")[0];
        
        if (!rawIngredients[ingredientName]) {
            rawIngredients[ingredientName] = {
                qtyKg: 0,
                costPerKg: p.ingredientCost,
                category: p.category
            };
        }
        
        rawIngredients[ingredientName].qtyKg += grossWeightKg;
    });
    
    Object.keys(rawIngredients).forEach(ingName => {
        const item = rawIngredients[ingName];
        const cost = item.qtyKg * item.costPerKg;
        totalGroceryCost += cost;
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${escapeHtml(ingName)} Bruto</strong></td>
            <td><span class="badge badge-pending">${escapeHtml(item.category)}</span></td>
            <td class="text-right font-bold">${item.qtyKg.toFixed(2)} kg</td>
            <td class="text-right text-muted">${formatCurrency(item.costPerKg)} /kg</td>
            <td class="text-right font-bold text-danger">${formatCurrency(cost)}</td>
        `;
        rawTbody.appendChild(tr);
    });
    
    // 3. Tabela de Embalagens e Insumos Finais
    const packagesNeeded = {}; // { packageSize: { qty, costPerUnit } }
    
    Object.keys(demand).forEach(prodName => {
        const p = state.products.find(prod => prod.name === prodName);
        if (!p) return;
        
        const packagesQty = demand[prodName];
        const pkgName = `Embalagem e Selo (${p.weight}g)`;
        
        if (!packagesNeeded[pkgName]) {
            packagesNeeded[pkgName] = {
                qty: 0,
                costPerUnit: p.packagingCost
            };
        }
        
        packagesNeeded[pkgName].qty += packagesQty;
    });
    
    Object.keys(packagesNeeded).forEach(pkgName => {
        const item = packagesNeeded[pkgName];
        const cost = item.qty * item.costPerUnit;
        totalPackagingCost += cost;
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${escapeHtml(pkgName)}</strong></td>
            <td class="text-center font-bold">${item.qty} un</td>
            <td class="text-right font-bold text-danger">${formatCurrency(cost)}</td>
        `;
        pkgTbody.appendChild(tr);
    });
    
    const overallInvestment = totalGroceryCost + totalPackagingCost;
    document.getElementById("shoppingTotalCost").textContent = formatCurrency(overallInvestment);
    
    // Salva variáveis no global para uso no Dashboard se necessário
    state.lastCalculatedVariableCosts = overallInvestment;
}

function copyShoppingListText() {
    let text = `🌱 *VITTA HORTA - LISTA DE COMPRAS* 🌱\n`;
    text += `=====================================\n\n`;
    
    text += `🛒 *MATÉRIA-PRIMA BRUTA:*\n`;
    
    // Re-calcula para texto
    const demand = {};
    state.orders.forEach(ord => {
        ord.items.forEach(it => {
            demand[it.productName] = (demand[it.productName] || 0) + it.quantity;
        });
    });
    
    const rawIngredients = {};
    Object.keys(demand).forEach(prodName => {
        const p = state.products.find(prod => prod.name === prodName);
        if (!p) return;
        const packagesQty = demand[prodName];
        const netWeightKg = (packagesQty * p.weight) / 1000;
        const grossWeightKg = netWeightKg * p.yieldFactor;
        
        let ingredientName = p.name.split(" fatiada")[0].split(" em cubos")[0].split(" em rodelas")[0].split(" temperada")[0];
        rawIngredients[ingredientName] = (rawIngredients[ingredientName] || 0) + grossWeightKg;
    });
    
    Object.keys(rawIngredients).forEach(ing => {
        text += `• ${ing}: ${rawIngredients[ing].toFixed(2)} kg\n`;
    });
    
    text += `\n📦 *EMBALAGENS & SELOS:*\n`;
    const packagesNeeded = {};
    Object.keys(demand).forEach(prodName => {
        const p = state.products.find(prod => prod.name === prodName);
        if (!p) return;
        packagesNeeded[`Saco processado e selo (${p.weight}g)`] = (packagesNeeded[`Saco processado e selo (${p.weight}g)`] || 0) + demand[prodName];
    });
    
    Object.keys(packagesNeeded).forEach(pkg => {
        text += `• ${pkg}: ${packagesNeeded[pkg]} unidades\n`;
    });
    
    text += `\n=====================================\n`;
    text += `Gerado automaticamente via Sistema Vitta Horta.`;
    
    navigator.clipboard.writeText(text).then(() => {
        alert("Lista de compras copiada para a área de transferência!");
    }).catch(err => {
        console.error("Erro ao copiar: ", err);
    });
}

// ==========================================
// MÓDULO: FICHAS TÉCNICAS
// ==========================================
function renderRecipes() {
    const listDiv = document.getElementById("recipeProductsList");
    listDiv.innerHTML = "";
    
    if (state.products.length === 0) {
        listDiv.innerHTML = `<p class="text-muted text-center">Nenhum produto cadastrado.</p>`;
        document.getElementById("recipeDetailCard").innerHTML = `
            <div class="empty-state">
                <i data-lucide="clipboard-list"></i>
                <p>Cadastre produtos para ver as fichas técnicas.</p>
            </div>`;
        return;
    }
    
    state.products.forEach((p, idx) => {
        const btn = document.createElement("button");
        btn.className = `recipe-item-btn ${idx === activeRecipeIndex ? 'active' : ''}`;
        btn.innerHTML = `
            <span>${escapeHtml(p.name)}</span>
            <span class="tag">${escapeHtml(p.category)}</span>
        `;
        btn.addEventListener("click", () => {
            activeRecipeIndex = idx;
            renderRecipes();
        });
        listDiv.appendChild(btn);
    });
    
    // Detalha o ativo
    const p = state.products[activeRecipeIndex];
    const detailCard = document.getElementById("recipeDetailCard");
    
    if (!p) {
        detailCard.innerHTML = `
            <div class="empty-state">
                <i data-lucide="clipboard-list"></i>
                <p>Selecione um produto ao lado para visualizar a Ficha Técnica.</p>
            </div>`;
        return;
    }
    
    // Cálculos da Ficha Técnica
    const netWeightKg = p.weight / 1000;
    const grossWeightKg = netWeightKg * p.yieldFactor;
    const lossPercentage = Math.round((p.yieldFactor - 1) * 100);
    
    const ingredientCostPerUnit = p.ingredientCost * grossWeightKg;
    const packagingCostPerUnit = p.packagingCost;
    const totalCostPerUnit = ingredientCostPerUnit + packagingCostPerUnit;
    const profitPerUnit = p.salePrice - totalCostPerUnit;
    const profitMargin = (profitPerUnit / p.salePrice) * 100;
    const markup = (profitPerUnit / totalCostPerUnit) * 100;
    
    // Markup Sugerido (Dobra o custo para ter 50% de margem)
    const suggestedPrice50 = totalCostPerUnit * 2.0;
    const suggestedPrice40 = totalCostPerUnit / 0.6;
    
    detailCard.innerHTML = `
        <div class="recipe-header">
            <div class="recipe-title-group">
                <h2>${escapeHtml(p.name)}</h2>
                <span>Categoria: <strong>${escapeHtml(p.category)}</strong> | Embalagem: <strong>Pacote de ${p.weight}g</strong></span>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="openProductModal(${activeRecipeIndex})">
                <i data-lucide="edit"></i> Editar Ficha
            </button>
        </div>
        
        <div class="recipe-stats-row">
            <div class="recipe-stat-box">
                <span>Custo Unitário Total</span>
                <h4 class="text-danger">${formatCurrency(totalCostPerUnit)}</h4>
            </div>
            <div class="recipe-stat-box">
                <span>Preço de Venda</span>
                <h4 class="text-success">${formatCurrency(p.salePrice)}</h4>
            </div>
            <div class="recipe-stat-box">
                <span>Lucro por Unidade</span>
                <h4 class="text-success">${formatCurrency(profitPerUnit)}</h4>
            </div>
            <div class="recipe-stat-box">
                <span>Margem de Lucro Est.</span>
                <h4 class="${profitMargin >= 40 ? 'text-success' : profitMargin >= 25 ? 'text-primary' : 'text-danger'}">${profitMargin.toFixed(1)}%</h4>
            </div>
        </div>
        
        <h3 class="recipe-section-title">Composição e Rendimento do Processamento</h3>
        <table class="data-table" style="margin-bottom: 24px;">
            <thead>
                <tr>
                    <th>Componente / Insumo</th>
                    <th class="text-right">Peso Bruto Necessário</th>
                    <th class="text-right">Fator Correção</th>
                    <th class="text-right">Peso Líquido Final</th>
                    <th class="text-right">Custo Unitário</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Vegetal In Natura (${escapeHtml(p.name.split(" ")[0])})</strong></td>
                    <td class="text-right">${(grossWeightKg * 1000).toFixed(0)}g</td>
                    <td class="text-right">${p.yieldFactor.toFixed(2)}x</td>
                    <td class="text-right">${p.weight}g</td>
                    <td class="text-right font-medium">${formatCurrency(ingredientCostPerUnit)}</td>
                </tr>
                <tr>
                    <td><strong>Embalagem Plástica e Rótulo Vitta</strong></td>
                    <td class="text-right">-</td>
                    <td class="text-right">-</td>
                    <td class="text-right">1 unidade</td>
                    <td class="text-right font-medium">${formatCurrency(packagingCostPerUnit)}</td>
                </tr>
                <tr class="highlight-row">
                    <td>CUSTO TOTAL DO PACOTE PROCESSADO</td>
                    <td class="text-right">-</td>
                    <td class="text-right">-</td>
                    <td class="text-right">-</td>
                    <td class="text-right font-bold text-danger">${formatCurrency(totalCostPerUnit)}</td>
                </tr>
            </tbody>
        </table>
        
        <div class="info-alert">
            <i data-lucide="help-circle"></i>
            <div>
                <span><strong>Fator de Correção (${p.yieldFactor.toFixed(2)}x):</strong> Indica que para obter <strong>${p.weight}g</strong> de produto limpo, é necessário processar <strong>${(grossWeightKg * 1000).toFixed(0)}g</strong> do vegetal bruto, gerando uma perda estimada de <strong>${lossPercentage}%</strong>.</span>
            </div>
        </div>
        
        <h3 class="recipe-section-title">Análise de Precificação Operacional</h3>
        <div class="dashboard-details-grid" style="margin-top: 10px;">
            <div class="recipe-stat-box" style="text-align: left;">
                <span>Markup Aplicado</span>
                <h4>${markup.toFixed(1)}% <small class="text-muted" style="font-size: 11px; font-weight: normal;">sobre o custo total</small></h4>
                <p class="text-muted" style="font-size: 11px; margin-top: 8px;">O preço de venda é de <strong>${(p.salePrice / totalCostPerUnit).toFixed(2)}x</strong> o custo de produção.</p>
            </div>
            
            <div class="recipe-stat-box" style="text-align: left;">
                <span>Sugestão de Preços Alternativos</span>
                <ul style="list-style: none; margin-top: 8px; font-size: 12px; display: flex; flex-direction: column; gap: 6px;">
                    <li style="display:flex; justify-content: space-between;">
                        <span>Margem de 50% (Markup 100%):</span>
                        <strong class="text-primary">${formatCurrency(suggestedPrice50)}</strong>
                    </li>
                    <li style="display:flex; justify-content: space-between;">
                        <span>Margem de 40% (Markup 66.7%):</span>
                        <strong class="text-primary">${formatCurrency(suggestedPrice40)}</strong>
                    </li>
                </ul>
            </div>
        </div>
    `;
    
    lucide.createIcons();
}

// ==========================================
// MÓDULO: FORMATADOR WHATSAPP
// ==========================================
function renderWhatsApp() {
    const select = document.getElementById("whatsappOrderSelect");
    select.innerHTML = `<option value="">Selecione um pedido...</option>`;
    
    state.orders.forEach(ord => {
        const opt = document.createElement("option");
        opt.value = ord.id;
        opt.textContent = `${ord.clientName} - ${formatCurrency(calculateOrderTotal(ord))} (${ord.status})`;
        select.appendChild(opt);
    });
    
    document.getElementById("whatsappOrderDetails").innerHTML = `<p class="text-muted">Selecione um pedido à esquerda.</p>`;
    document.getElementById("whatsappMessageBubble").textContent = `Selecione um pedido à esquerda para gerar a mensagem de confirmação automática.`;
    document.getElementById("btnCopyWhatsAppMsg").disabled = true;
}

function calculateOrderTotal(order) {
    let subtotal = 0;
    order.items.forEach(it => {
        const p = state.products.find(prod => prod.name === it.productName);
        const price = p ? p.salePrice : 0;
        subtotal += price * it.quantity;
    });
    return subtotal + order.freightValue;
}

function handleWhatsAppOrderChange(e) {
    const orderId = e.target.value;
    const ord = state.orders.find(o => o.id === orderId);
    
    const detailsDiv = document.getElementById("whatsappOrderDetails");
    const bubbleDiv = document.getElementById("whatsappMessageBubble");
    const btn = document.getElementById("btnCopyWhatsAppMsg");
    
    if (!ord) {
        detailsDiv.innerHTML = `<p class="text-muted">Nenhum pedido selecionado.</p>`;
        bubbleDiv.textContent = `Selecione um pedido à esquerda para gerar a mensagem de confirmação automática.`;
        btn.disabled = true;
        return;
    }
    
    // Detalhes rápidos do pedido
    let subtotal = 0;
    let itemsLi = "";
    
    ord.items.forEach(it => {
        const p = state.products.find(prod => prod.name === it.productName);
        const price = p ? p.salePrice : 0;
        const lineVal = price * it.quantity;
        subtotal += lineVal;
        itemsLi += `<li><span>${it.quantity}x ${it.productName}</span><strong>${formatCurrency(lineVal)}</strong></li>`;
    });
    
    const total = subtotal + ord.freightValue;
    
    detailsDiv.innerHTML = `
        <h4>Resumo do Cliente</h4>
        <ul>
            <li><span>Cliente:</span><strong>${escapeHtml(ord.clientName)}</strong></li>
            <li><span>WhatsApp:</span><strong>${escapeHtml(ord.phone)}</strong></li>
            <li><span>Entrega/Bairro:</span><strong>${escapeHtml(ord.bairro)}</strong></li>
            ${itemsLi}
            <li style="border-top:1px dashed var(--border-color); padding-top:6px; margin-top:6px;"><span>Subtotal:</span><strong>${formatCurrency(subtotal)}</strong></li>
            <li><span>Frete:</span><strong>${formatCurrency(ord.freightValue)}</strong></li>
            <li><span>Total Geral:</span><strong class="text-success">${formatCurrency(total)}</strong></li>
        </ul>
    `;
    
    // Gera mensagem do WhatsApp
    const message = generateWhatsAppMessageString(ord, subtotal, total);
    bubbleDiv.textContent = message;
    btn.disabled = false;
}

function generateWhatsAppMessageString(ord, subtotal, total) {
    let msg = `🌱 *VITTA HORTA - CONFIRMAÇÃO* 🌱\n`;
    msg += `Olá, *${ord.clientName}*! Tudo bem?\n`;
    msg += `Recebemos o seu pedido. Segue o resumo para conferência:\n\n`;
    msg += `-------------------------------------------\n`;
    msg += `*PRODUTOS SOLICITADOS:*\n`;
    
    ord.items.forEach(it => {
        const p = state.products.find(prod => prod.name === it.productName);
        const price = p ? p.salePrice : 0;
        msg += `• *${it.quantity}x ${it.productName}* (${p ? p.weight : 0}g) — ${formatCurrency(price)}/un (Sub: ${formatCurrency(price * it.quantity)})\n`;
    });
    
    msg += `-------------------------------------------\n`;
    msg += `*Subtotal:* ${formatCurrency(subtotal)}\n`;
    msg += `*Taxa de Entrega (${ord.bairro}):* ${formatCurrency(ord.freightValue)}\n`;
    msg += `*Total do Pedido:* *${formatCurrency(total)}*\n\n`;
    
    msg += `*Forma de Pagamento:* ${ord.paymentMethod}\n`;
    msg += `*Endereço de Entrega:* ${ord.address}\n`;
    msg += `*Previsão de Entrega:* ${formatDate(ord.deliveryDate)} (Domingo)\n\n`;
    
    if (ord.paymentMethod.toLowerCase().includes("pix")) {
        msg += `Para confirmar seu pedido, por favor envie o Pix para a nossa chave:\n`;
        msg += `🔑 Chave Pix CNPJ: *12.345.678/0001-99*\n`;
        msg += `_(Vitta Horta Hortaliças Minimamente Processadas Ltda)_\n\n`;
        msg += `Após o envio, nos mande o comprovante por aqui. `;
    } else {
        msg += `O pagamento será realizado no momento da entrega/retirada.\n\n`;
    }
    
    msg += `Qualquer dúvida estamos à disposição. Agradecemos a preferência! 💚`;
    return msg;
}

function copyWhatsAppMessage() {
    const bubble = document.getElementById("whatsappMessageBubble");
    const text = bubble.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById("btnCopyWhatsAppMsg");
        const originalHTML = btn.innerHTML;
        btn.innerHTML = `<i data-lucide="check"></i> Copiado!`;
        lucide.createIcons();
        
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            lucide.createIcons();
        }, 2000);
    }).catch(err => {
        alert("Erro ao copiar a mensagem!");
        console.error("Falha ao copiar: ", err);
    });
}

// ==========================================
// MÓDULO: DASHBOARD & FINANCEIRO
// ==========================================
function renderDashboard() {
    // Calculadora Financeira Semanal
    let totalFaturamento = 0;
    let totalFretes = 0;
    let totalPedidosCount = state.orders.length;
    let pendentesCount = 0;
    let finalizadosCount = 0;
    
    // Categorias de Vendas para gráficos
    const categoryTotals = {};
    
    // Custos Variáveis
    let calculatedVariableCosts = 0;

    state.orders.forEach(o => {
        if (o.status === "Entregue") finalizadosCount++;
        else pendentesCount++;
        
        totalFretes += o.freightValue;
        
        o.items.forEach(it => {
            const p = state.products.find(prod => prod.name === it.productName);
            if (p) {
                const saleVal = p.salePrice * it.quantity;
                totalFaturamento += saleVal;
                
                // Agrupador de Categoria
                categoryTotals[p.category] = (categoryTotals[p.category] || 0) + saleVal;
                
                // Calcula custos reais dos insumos vendidos nos pedidos
                const netWeightKg = (it.quantity * p.weight) / 1000;
                const grossWeightKg = netWeightKg * p.yieldFactor;
                const ingredientCost = grossWeightKg * p.ingredientCost;
                const packagingCost = it.quantity * p.packagingCost;
                
                calculatedVariableCosts += (ingredientCost + packagingCost);
            }
        });
    });

    const totalFaturamentoGeral = totalFaturamento + totalFretes;
    const lucroLiquidoEstimado = totalFaturamentoGeral - calculatedVariableCosts - state.fixedCosts;
    const margemLucro = totalFaturamentoGeral > 0 ? (lucroLiquidoEstimado / totalFaturamentoGeral) * 100 : 0;
    const ticketMedio = totalPedidosCount > 0 ? (totalFaturamentoGeral / totalPedidosCount) : 0;

    // Atualiza KPIs em Tela
    document.getElementById("kpiFaturamento").textContent = formatCurrency(totalFaturamentoGeral);
    document.getElementById("kpiFreteIncluso").textContent = `Incluindo ${formatCurrency(totalFretes)} em fretes`;
    
    document.getElementById("kpiLucro").textContent = formatCurrency(lucroLiquidoEstimado);
    document.getElementById("kpiMargem").textContent = `Margem Líquida Est.: ${margemLucro.toFixed(1)}%`;
    if (lucroLiquidoEstimado < 0) {
        document.getElementById("kpiLucro").className = "kpi-value text-danger";
    } else {
        document.getElementById("kpiLucro").className = "kpi-value text-success";
    }

    document.getElementById("kpiTotalPedidos").textContent = totalPedidosCount;
    document.getElementById("kpiStatusPedidos").textContent = `${pendentesCount} pendentes / ${finalizadosCount} finalizados`;
    
    document.getElementById("kpiTicketMedio").textContent = formatCurrency(ticketMedio);

    // Tabela detalhada
    document.getElementById("lblReceitaProdutos").textContent = formatCurrency(totalFaturamento);
    document.getElementById("lblReceitaFrete").textContent = formatCurrency(totalFretes);
    document.getElementById("lblFaturamentoBruto").textContent = formatCurrency(totalFaturamentoGeral);
    document.getElementById("lblCustosVariaveis").textContent = `- ${formatCurrency(calculatedVariableCosts)}`;
    document.getElementById("lblCustosFixos").textContent = ` - ${formatCurrency(state.fixedCosts)}`;
    
    const resLiquidoLabel = document.getElementById("lblResultadoLiquido");
    resLiquidoLabel.textContent = formatCurrency(lucroLiquidoEstimado);
    if (lucroLiquidoEstimado < 0) {
        resLiquidoLabel.className = "text-right font-bold text-danger";
    } else {
        resLiquidoLabel.className = "text-right font-bold text-success";
    }

    // Renderiza Gráficos Chart.js
    renderCharts(totalFaturamentoGeral, calculatedVariableCosts, state.fixedCosts, lucroLiquidoEstimado, categoryTotals);
}

function renderCharts(faturamento, varCosts, fixCosts, lucro, categoryTotals) {
    const isDark = document.body.classList.contains("dark-theme");
    const textColor = isDark ? "#ecf0f1" : "#2c3e50";
    const gridColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)";

    // 1. Gráfico Financeiro (Comparativo)
    const ctxFinance = document.getElementById("financeChart").getContext("2d");
    if (financeChartInstance) {
        financeChartInstance.destroy();
    }
    
    financeChartInstance = new Chart(ctxFinance, {
        type: "bar",
        data: {
            labels: ["Faturamento Bruto", "Custos Variáveis", "Custos Fixos", "Lucro Estimado"],
            datasets: [{
                label: "Valor em R$",
                data: [faturamento, varCosts, fixCosts, Math.max(0, lucro)],
                backgroundColor: [
                    "#2b7a4b", // Faturamento (verde)
                    "#e74c3c", // Variáveis (vermelho)
                    "#f39c12", // Fixos (amarelo)
                    "#2ecc71"  // Lucro (verde claro)
                ],
                borderRadius: 8,
                borderWidth: 0,
                barPercentage: 0.6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `R$ ${context.parsed.y.toFixed(2).replace(".", ",")}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    grid: { color: gridColor },
                    ticks: {
                        color: textColor,
                        callback: function(value) {
                            return "R$ " + value;
                        }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: textColor }
                }
            }
        }
    });

    // 2. Gráfico por Categoria
    const ctxCategory = document.getElementById("categoryChart").getContext("2d");
    if (categoryChartInstance) {
        categoryChartInstance.destroy();
    }

    const categories = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);

    if (categories.length === 0) {
        // Fallback se não houver vendas
        categories.push("Sem Vendas");
        values.push(0);
    }

    categoryChartInstance = new Chart(ctxCategory, {
        type: "doughnut",
        data: {
            labels: categories,
            datasets: [{
                data: values,
                backgroundColor: [
                    "#2b7a4b", // Legumes
                    "#e68a00", // Folhas
                    "#3498db", // Mixes
                    "#9b59b6", // Tubérculos
                    "#1abc9c"
                ],
                borderWidth: isDark ? 2 : 1,
                borderColor: isDark ? "#111a14" : "#ffffff"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: { color: textColor, padding: 16 }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const val = context.raw;
                            return `R$ ${val.toFixed(2).replace(".", ",")}`;
                        }
                    }
                }
            },
            cutout: "70%"
        }
    });
}

// ==========================================
// UTILITÁRIOS E AUXILIARES
// ==========================================
function formatCurrency(value) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(value);
}

function formatDate(dateStr) {
    if (!dateStr) return "-";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function getNextSundayDate() {
    const today = new Date();
    const resultDate = new Date(today);
    
    // Adiciona dias até o próximo domingo (0 = Domingo)
    const day = today.getDay();
    const distance = (7 - day) % 7;
    const daysToAdd = distance === 0 ? 7 : distance; // se hoje é domingo, retorna o próximo
    
    resultDate.setDate(today.getDate() + daysToAdd);
    
    const yyyy = resultDate.getFullYear();
    const mm = String(resultDate.getMonth() + 1).padStart(2, '0');
    const dd = String(resultDate.getDate()).padStart(2, '0');
    
    return `${yyyy}-${mm}-${dd}`;
}

function escapeHtml(unsafe) {
    if (!unsafe) return "";
    return unsafe
        .toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
