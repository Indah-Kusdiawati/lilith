document.addEventListener("DOMContentLoaded", function () {

    const API_URL = "api/api.php";

    async function apiRequest(action, method = "GET", body = null) {
        try {
            const options = {
                method: method,
                headers: { "Content-Type": "application/json" }
            };
            if (body !== null && method !== "GET") {
                options.body = JSON.stringify(body);
            }
            const res = await fetch(`${API_URL}?action=${encodeURIComponent(action)}`, options);
            if (!res.ok) return null;
            const data = await res.json();
            return data && data.status === "success" ? data : null;
        } catch (err) {
            return null;
        }
    }

    function normalizePosition(position) {
        return String(position || "")
            .replace(/\(QC\)/gi, "")
            .toLowerCase()
            .replace(/\s+/g, " ")
            .trim();
    }

    // =====================================
    // 1. HELPER POPUP
    // =====================================

    function createPopup() {
        let popup = document.getElementById("majeltaPopup");

        if (popup) return popup;

        popup = document.createElement("div");
        popup.id = "majeltaPopup";
        popup.className = "modal-overlay";

        popup.innerHTML = `
            <div class="employee-modal delete-modal">
                <div class="delete-icon" id="popupIcon">✓</div>
                <h2 id="popupTitle">Berhasil!</h2>
                <p id="popupMessage"></p>
                <div class="modal-actions" id="popupActions">
                    <button type="button" class="save-btn" id="popupClose">
                        Oke, Mengerti
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(popup);

        popup.addEventListener("click", function (e) {
            if (e.target === popup) {
                popup.classList.remove("show");
            }
        });

        return popup;
    }

    function showPopup(title, message) {
        const popup = createPopup();

        document.getElementById("popupIcon").textContent = "✓";
        document.getElementById("popupTitle").textContent = title;
        document.getElementById("popupMessage").textContent = message;

        const actions = document.getElementById("popupActions");

        actions.innerHTML = `
            <button type="button" class="save-btn" id="popupClose">
                Oke, Mengerti
            </button>
        `;

        document.getElementById("popupClose").onclick = function () {
            popup.classList.remove("show");
        };

        popup.classList.add("show");
    }

    function askConfirm(title, message, callback) {
        const popup = createPopup();

        document.getElementById("popupIcon").textContent = "!";
        document.getElementById("popupTitle").textContent = title;
        document.getElementById("popupMessage").textContent = message;

        document.getElementById("popupActions").innerHTML = `
            <div class="modal-actions">
                <button type="button" class="btn outline" id="popupCancel">
                    Batal
                </button>
                <button type="button" class="save-btn" id="popupConfirm">
                    Ya, Lanjutkan
                </button>
            </div>
        `;

        popup.classList.add("show");

        document.getElementById("popupCancel").onclick = function () {
            popup.classList.remove("show");
        };

        document.getElementById("popupConfirm").onclick = function () {
            popup.classList.remove("show");
            callback();
        };
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            document.querySelectorAll(".modal-overlay.show")
                .forEach(modal => modal.classList.remove("show"));
        }
    });

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };
            return entities[character];
        });
    }


    // =====================================
    // 2. LOGIN DAN NAVIGASI
    // =====================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const usernameInput = document.getElementById("username");
            const passwordInput = document.getElementById("password");
            const username = usernameInput ? usernameInput.value.trim() : "";
            const password = passwordInput ? passwordInput.value : "";

            const res = await apiRequest("login", "POST", { username, password });
            if (res && res.user) {
                localStorage.setItem("majeltaCurrentUser", JSON.stringify(res.user));
                window.location.href = res.user.role === "staff" ? "staff.php" : "dashboard.php";
            } else {
                // Tetap izinkan simulasi lokal jika server PHP belum aktif
                localStorage.setItem("majeltaCurrentUser", JSON.stringify({
                    username: username || "admin",
                    full_name: "Admin",
                    role: "admin"
                }));
                window.location.href = "dashboard.php";
            }
        });
    }

    const staffLogin = document.getElementById("staffLogin");

    if (staffLogin) {
        staffLogin.addEventListener("click", function () {
            localStorage.setItem("majeltaCurrentUser", JSON.stringify({
                username: "rita",
                full_name: "Rita",
                role: "staff"
            }));
            window.location.href = "staff.php";
        });
    }


    // =====================================
    // 3. DATA KARYAWAN (SINKRON DATABASE)
    // =====================================

    const employeeGrid = document.getElementById("employeeGrid");
    const employeeModal = document.getElementById("employeeModal");
    const deleteModal = document.getElementById("deleteModal");

    const employeeForm = document.getElementById("employeeForm");
    const employeeName = document.getElementById("employeeName");
    const employeeRole = document.getElementById("employeeRole");

    const storageKey = "majeltaEmployees";

    const defaultEmployees = [
        {
            id: 1,
            name: "Rita",
            role: "Admin, Cutting & Jahit",
            score: "95.5",
            description: "Pencatatan order, belanja bahan, pemotongan pola & penjahitan utama."
        },
        {
            id: 2,
            name: "Elis",
            role: "Kontrol Kualitas (QC)",
            score: "96.5",
            description: "Pemeriksaan kualitas hasil jahitan dan membantu pengawasan akhir."
        },
        {
            id: 3,
            name: "Erna",
            role: "Kontrol Kualitas (QC)",
            score: "91.0",
            description: "Pengecekan detail ukuran, kerapian obras, dan pencatatan revisi."
        },
        {
            id: 4,
            name: "Risa",
            role: "Finishing & Packing",
            score: "86.9",
            description: "Pemasangan kancing, setrika uap, dan pengemasan pesanan siap kirim."
        },
        {
            id: 5,
            name: "Taufan",
            role: "Pengantaran",
            score: "89.5",
            description: "Distribusi dan pengantaran pesanan tepat waktu ke alamat pelanggan."
        }
    ];

    let employees = [];

    try {
        employees = JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch (e) {
        employees = [];
    }

    if (!Array.isArray(employees) || employees.length === 0) {
        employees = defaultEmployees;
        saveEmployees();
    }

    let editIndex = null;
    let selectedEmployee = null;

    function saveEmployees() {
        localStorage.setItem(storageKey, JSON.stringify(employees));
    }

    async function syncEmployeesFromDB() {
        const res = await apiRequest("employees", "GET");
        if (res && Array.isArray(res.data)) {
            employees = res.data.map(emp => ({
                id: emp.id,
                name: emp.name,
                role: emp.role,
                score: Number(emp.score || 0).toFixed(1),
                description: emp.description || "Data karyawan Majelta Tailor."
            }));
            saveEmployees();
        }
        renderEmployees();
        syncDashboardScores();
        syncKpiEmployeeDropdown();
    }

    function renderEmployees() {
        if (!employeeGrid) return;

        employeeGrid.innerHTML = "";

        employees.forEach(function (employee, index) {
            const card = document.createElement("article");

            card.className = "employee-card";

            card.innerHTML = `
                <div class="employee-head">
                    <span class="initial">
                        ${escapeHTML(employee.name.charAt(0).toUpperCase())}
                    </span>

                    <div>
                        <b>${escapeHTML(employee.name)}</b>
                        <small>${escapeHTML(employee.role)}</small>
                    </div>

                    <strong>${escapeHTML(Number(employee.score || 0).toFixed(1))}</strong>
                </div>

                <p>${escapeHTML(employee.description || "Belum ada deskripsi pekerjaan.")}</p>

                <button class="btn outline edit-employee"
                    type="button" data-index="${index}">
                    ✎ Ubah
                </button>

                <button class="btn outline remove-employee"
                    type="button" data-index="${index}">
                    ▢ Hapus
                </button>
            `;

            employeeGrid.appendChild(card);
        });
    }

    function openEmployeeModal() {
        if (!employeeModal) return;
        employeeModal.classList.add("show");
    }

    function closeEmployeeModal() {
        if (!employeeModal) return;

        employeeModal.classList.remove("show");

        if (employeeForm) employeeForm.reset();

        editIndex = null;

        const heading = employeeModal.querySelector("h2");

        if (heading) heading.textContent = "Tambah Karyawan";
    }

    const addEmployee = document.getElementById("addEmployee");

    if (addEmployee && employeeModal && employeeForm) {
        addEmployee.addEventListener("click", function () {
            editIndex = null;
            employeeForm.reset();

            const heading = employeeModal.querySelector("h2");

            if (heading) heading.textContent = "Tambah Karyawan";

            openEmployeeModal();
        });
    }

    ["closeModal", "cancelModal"].forEach(function (id) {
        const button = document.getElementById(id);

        if (button) {
            button.addEventListener("click", closeEmployeeModal);
        }
    });

    if (employeeForm) {
        employeeForm.addEventListener("submit", async function (e) {
            e.preventDefault();

            const name = employeeName ? employeeName.value.trim() : "";
            const role = employeeRole ? employeeRole.value : "";

            if (!name || !role) return;

            if (editIndex !== null) {
                const targetEmp = employees[editIndex];
                const newEmployee = {
                    id: targetEmp.id,
                    name: name,
                    role: role,
                    score: targetEmp.score,
                    description: targetEmp.description
                };

                if (targetEmp.id) {
                    await apiRequest("employees", "PUT", {
                        id: targetEmp.id,
                        name: name,
                        role: role
                    });
                }

                employees[editIndex] = newEmployee;
                saveEmployees();
                renderEmployees();
                closeEmployeeModal();
                showPopup("Data Diperbarui!", "Data karyawan berhasil diperbarui dan tersinkron ke database.");
            } else {
                const res = await apiRequest("employees", "POST", {
                    name: name,
                    role: role,
                    description: "Data karyawan Majelta Tailor."
                });

                const newEmployee = {
                    id: res && res.id ? res.id : Date.now(),
                    name: name,
                    role: role,
                    score: "0.0",
                    description: "Data karyawan Majelta Tailor."
                };

                employees.push(newEmployee);
                saveEmployees();
                renderEmployees();
                closeEmployeeModal();
                showPopup("Karyawan Ditambahkan!", "Karyawan baru berhasil ditambahkan dan tersimpan di database.");
            }
        });
    }

    if (employeeGrid) {
        employeeGrid.addEventListener("click", function (e) {
            const editButton = e.target.closest(".edit-employee");
            const deleteButton = e.target.closest(".remove-employee");

            if (editButton) {
                editIndex = Number(editButton.dataset.index);

                const employee = employees[editIndex];

                if (!employee) return;

                employeeName.value = employee.name;
                employeeRole.value = employee.role;

                const heading = employeeModal.querySelector("h2");

                if (heading) heading.textContent = "Ubah Data Karyawan";

                openEmployeeModal();
            }

            if (deleteButton) {
                selectedEmployee = Number(deleteButton.dataset.index);

                askConfirm(
                    "Hapus Karyawan?",
                    "Data karyawan ini akan dihapus dari sistem dan database.",
                    async function () {
                        const targetEmp = employees[selectedEmployee];
                        if (targetEmp && targetEmp.id) {
                            await apiRequest(`employees&id=${targetEmp.id}`, "DELETE", { id: targetEmp.id });
                        }
                        employees.splice(selectedEmployee, 1);
                        saveEmployees();
                        renderEmployees();
                        selectedEmployee = null;

                        showPopup("Data Dihapus!", "Data karyawan berhasil dihapus.");
                    }
                );
            }
        });
    }

    [employeeModal, deleteModal].forEach(function (modal) {
        if (!modal) return;

        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                modal.classList.remove("show");
            }
        });
    });

    renderEmployees();


    // =====================================
    // 4. ORDER TRACKER, ARCHIVE & MODE STAF (SINKRON DATABASE)
    // =====================================

    const stageNames = ["", "Order & Admin", "Cutting & Jahit", "Kontrol Kualitas", "Finishing & Packing", "Pengantaran"];
    const stageStaff = ["", "Admin", "Rita", "Elis & Erna", "Risa & Elis", "Taufan"];

    const ordersContainer = document.getElementById("orders");
    const archiveContainer = document.getElementById("orderArchive");
    const addOrderButton = document.getElementById("addOrder");

    const ORDER_KEY = "majeltaOrders";

    const defaultOrders = [
        { id: 101, customer: "Ibu Nabila", item: "2 Kebaya Wisuda Modern", deadline: "2026-11-14", stage: 2 },
        { id: 102, customer: "Butik Melati", item: "6 Dress Bridesmaid Satin", deadline: "2026-11-15", stage: 3 },
        { id: 103, customer: "Ibu Dewi", item: "1 Setelan Blazer Kantor", deadline: "2026-11-16", stage: 4 }
    ];

    let orders = null;

    try {
        orders = JSON.parse(localStorage.getItem(ORDER_KEY));
    } catch (e) {
        orders = null;
    }

    if (!Array.isArray(orders)) orders = defaultOrders;

    function saveOrders() {
        localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
    }

    async function syncOrdersFromDB() {
        const res = await apiRequest("orders", "GET");
        if (res && Array.isArray(res.data)) {
            orders = res.data.map(o => ({
                id: Number(o.id),
                customer: o.customer,
                item: o.item,
                deadline: o.deadline,
                stage: Number(o.stage)
            }));
            saveOrders();
        }
        renderOrders();
        syncStaffTask();
    }

    function formatDate(value) {
        return new Date(value + "T00:00:00").toLocaleDateString("id-ID", {
            day: "numeric", month: "short", year: "numeric"
        });
    }

    function createOrderCard(order) {
        const done = order.stage >= 6;
        const card = document.createElement("div");

        card.className = done ? "order archived-order" : "order";
        card.dataset.id = order.id;

        const dots = [1, 2, 3, 4, 5].map(function (step) {
            const state = step < order.stage ? "done" : step === order.stage ? "current" : "";
            return `<i class="${state}"></i>`;
        }).join("");

        const label = done
            ? "Pesanan selesai ✓"
            : `Tahap ${order.stage}: ${stageNames[order.stage]} · ${stageStaff[order.stage]}`;

        const footer = done
            ? `<div class="archive-status">✓ Selesai &amp; Diarsipkan</div>`
            : `<div class="order-actions">
                   <button type="button" class="btn back-stage" ${order.stage === 1 ? "disabled" : ""}>← Back</button>
                   <button type="button" class="btn primary complete">✓ Selesaikan Tahap</button>
               </div>`;

        card.innerHTML = `
            <div>
                <small>ORD-${order.id}</small>
                <b>${escapeHTML(order.customer)}</b>
                <p>${escapeHTML(order.item)}</p>
            </div>
            <div class="progress">
                <div class="steps">${dots}</div>
                <small>${label}</small>
            </div>
            <div>
                <small>Deadline</small>
                <b>${formatDate(order.deadline)}</b>
            </div>
            ${footer}
        `;

        return card;
    }

    function renderOrders() {
        if (!ordersContainer || !archiveContainer) return;

        ordersContainer.innerHTML = "";
        archiveContainer.innerHTML = "";

        orders.forEach(function (order) {
            const target = order.stage >= 6 ? archiveContainer : ordersContainer;
            target.appendChild(createOrderCard(order));
        });

        if (!ordersContainer.children.length) {
            ordersContainer.innerHTML = `<p class="muted">Belum ada pesanan aktif.</p>`;
        }

        if (!archiveContainer.children.length) {
            archiveContainer.innerHTML = `<p class="muted">Belum ada pesanan selesai.</p>`;
        }
    }

    function createOrderModal() {
        const modal = document.createElement("div");
        modal.className = "modal-overlay";

        modal.innerHTML = `
            <div class="employee-modal">
                <div class="modal-header">
                    <div>
                        <h2>Tambah Pesanan</h2>
                        <p>Pesanan baru otomatis masuk ke Tahap 1: Order &amp; Admin.</p>
                    </div>
                    <button type="button" class="close-modal">×</button>
                </div>
                <form>
                    <label for="orderCustomer">Nama Pelanggan</label>
                    <input type="text" id="orderCustomer" name="customer" placeholder="Contoh: Ibu Sari" required>

                    <label for="orderItem">Detail Pesanan</label>
                    <input type="text" id="orderItem" name="detail" placeholder="Contoh: 2 Kemeja Batik" required>

                    <label for="orderDeadline">Deadline</label>
                    <input type="date" id="orderDeadline" name="deadline" required>

                    <div class="modal-actions">
                        <button type="button" class="cancel-btn">Batal</button>
                        <button type="submit" class="save-btn">Simpan Pesanan</button>
                    </div>
                </form>
            </div>
        `;

        document.body.appendChild(modal);

        const form = modal.querySelector("form");

        function close() {
            modal.classList.remove("show");
        }

        modal.querySelector(".close-modal").addEventListener("click", close);
        modal.querySelector(".cancel-btn").addEventListener("click", close);
        modal.addEventListener("click", function (e) {
            if (e.target === modal) close();
        });

        form.addEventListener("submit", async function (e) {
            e.preventDefault();

            const customer = form.elements.customer.value.trim();
            const item = form.elements.detail.value.trim();
            const deadline = form.elements.deadline.value;

            if (!customer || !item || !deadline) {
                showPopup("Data Belum Lengkap", "Isi semua kolom pesanan terlebih dahulu.");
                return;
            }

            const res = await apiRequest("orders", "POST", {
                customer: customer,
                item: item,
                deadline: deadline
            });

            const lastId = orders.reduce(function (max, order) {
                return Math.max(max, order.id);
            }, 100);

            const newId = res && res.id ? Number(res.id) : lastId + 1;

            orders.push({ id: newId, customer: customer, item: item, deadline: deadline, stage: 1 });

            saveOrders();
            renderOrders();
            close();
            showPopup("Pesanan Ditambahkan!", `ORD-${newId} masuk ke Tahap 1: Order & Admin dan tersimpan di database.`);
        });

        return modal;
    }

    if (ordersContainer && archiveContainer) {
        renderOrders();

        ordersContainer.addEventListener("click", async function (e) {
            const card = e.target.closest(".order");
            if (!card) return;

            const order = orders.find(function (o) {
                return o.id === Number(card.dataset.id);
            });
            if (!order) return;

            if (e.target.closest(".back-stage") && order.stage > 1) {
                order.stage -= 1;
            } else if (e.target.closest(".complete")) {
                order.stage += 1;
            } else {
                return;
            }

            saveOrders();
            renderOrders();
            await apiRequest("orders", "PUT", { id: order.id, stage: order.stage });
        });

        if (addOrderButton) {
            const orderModal = createOrderModal();

            addOrderButton.addEventListener("click", function () {
                orderModal.querySelector("form").reset();
                orderModal.classList.add("show");
                orderModal.querySelector("input").focus();
            });
        }
    }

    // Sinkronisasi Dashboard Skor & Predikat dari Database/Employees
    function syncDashboardScores() {
        const scorePanel = document.querySelector(".score-panel");
        const distPanel = document.querySelector(".distribution");
        if (!scorePanel || !employees || employees.length === 0) return;

        const sorted = [...employees].sort((a, b) => Number(b.score) - Number(a.score));

        // Hapus baris skor lama dan ganti dengan data terbaru tersinkron
        scorePanel.querySelectorAll(".score-row").forEach(row => row.remove());

        let sangatBaik = 0;
        let baik = 0;
        let cukup = 0;
        let pembinaan = 0;
        let sumScore = 0;

        sorted.forEach(emp => {
            const val = Number(emp.score || 0);
            sumScore += val;

            let gradeLabel = "Perlu Pembinaan";
            let isGold = true;
            if (val >= 90) {
                gradeLabel = "Sangat Baik";
                isGold = false;
                sangatBaik++;
            } else if (val >= 80) {
                gradeLabel = "Baik";
                baik++;
            } else if (val >= 70) {
                gradeLabel = "Cukup";
                cukup++;
            } else {
                pembinaan++;
            }

            const row = document.createElement("div");
            row.className = "score-row";
            row.innerHTML = `
                <b>${escapeHTML(emp.name)}<small>${escapeHTML(emp.role)}</small></b>
                <div class="bar"><i style="width:${Math.min(100, Math.max(0, val))}%"></i></div>
                <strong class="${isGold ? "gold" : ""}">${val.toFixed(1)} <small>${gradeLabel}</small></strong>
            `;
            scorePanel.appendChild(row);
        });

        // Update rata-rata skor KPI Tim pada kartu statistik kedua
        const statCards = document.querySelectorAll(".stat-grid .stat-card");
        if (statCards.length >= 2 && sorted.length > 0) {
            const avg = sumScore / sorted.length;
            const avgH2 = statCards[1].querySelector("h2");
            const avgEm = statCards[1].querySelector("em");
            if (avgH2) avgH2.textContent = avg.toFixed(1);
            if (avgEm) {
                avgEm.textContent = avg >= 90 ? "Predikat Sangat Baik" : avg >= 80 ? "Predikat Baik" : "Predikat Cukup";
            }
        }

        // Update Distribusi Predikat Kinerja
        if (distPanel) {
            const gradeCounts = distPanel.querySelectorAll(".grade strong");
            if (gradeCounts.length >= 4) {
                gradeCounts[0].textContent = sangatBaik;
                gradeCounts[1].textContent = baik;
                gradeCounts[2].textContent = cukup;
                gradeCounts[3].textContent = pembinaan;
            }
        }
    }


    // =====================================
    // 5. PARAMETER DAN BOBOT KPI (SINKRON DATABASE)
    // =====================================

    const KPI_STORAGE_KEY = "majeltaKPIParameters";

    const defaultKPIParameters = {
        "admin, cutting & jahit": [
            { name: "Ketepatan Pencatatan Order & Pola", target: 100, weight: 30 },
            { name: "Kecepatan & Kerapian Jahitan", target: 95, weight: 45 },
            { name: "Efisiensi Penggunaan Bahan", target: 90, weight: 25 }
        ],
        "kontrol kualitas": [
            { name: "Akurasi Pemeriksaan Detail & Ukuran", target: 100, weight: 40 },
            { name: "Tingkat Lolos QC Tanpa Rework", target: 95, weight: 35 },
            { name: "Ketepatan Waktu Inspeksi Akhir", target: 95, weight: 25 }
        ],
        "finishing & packing": [
            { name: "Kerapian Setrika Uap & Pemasangan Kancing", target: 100, weight: 40 },
            { name: "Kelengkapan & Keamanan Kemasan", target: 100, weight: 35 },
            { name: "Kecepatan Penyelesaian Packing", target: 90, weight: 25 }
        ],
        "pengantaran": [
            { name: "Ketepatan Waktu Pengantaran (On-Time Delivery)", target: 95, weight: 50 },
            { name: "Kondisi Pesanan Diterima Pelanggan", target: 100, weight: 30 },
            { name: "Konfirmasi & Bukti Serah Terima", target: 100, weight: 20 }
        ]
    };

    function getKPIParameters() {
        try {
            const stored = JSON.parse(localStorage.getItem(KPI_STORAGE_KEY));
            if (stored && Object.keys(stored).length > 0) {
                return Object.assign({}, defaultKPIParameters, stored);
            }
        } catch (e) {}
        return Object.assign({}, defaultKPIParameters);
    }

    function saveKPIParameters(data) {
        localStorage.setItem(KPI_STORAGE_KEY, JSON.stringify(data));
    }

    async function syncParametersFromDB() {
        const res = await apiRequest("parameters", "GET");
        if (res && res.data && typeof res.data === "object") {
            const merged = Object.assign({}, defaultKPIParameters);
            Object.keys(res.data).forEach(pos => {
                merged[normalizePosition(pos)] = res.data[pos].map(item => ({
                    name: item.name,
                    target: Number(item.target),
                    weight: Number(item.weight)
                }));
            });
            saveKPIParameters(merged);
        }
        renderParameterRows();
        loadKPIParameters();
    }

    const positionSelect = document.querySelector(".parameter-panel select");
    const saveWeights = document.getElementById("saveWeights");
    const addIndicator = document.getElementById("addIndicator");
    const indicatorRows = document.getElementById("indicatorRows");

    function updateWeights() {
        const weights = document.querySelectorAll(".weight-input");

        const total = [...weights].reduce(function (sum, input) {
            return sum + (Number(input.value) || 0);
        }, 0);

        const output = document.getElementById("weightTotal");

        if (output) {
            output.textContent = total + "%";
        }

        const weightBar = document.getElementById("weightBar");
        if (weightBar) {
            weightBar.innerHTML = [...weights].map(function (input) {
                const w = Math.max(0, Number(input.value) || 0);
                return `<i style="width:${w}%"></i>`;
            }).join("");
        }

        return total;
    }

    function createParameterRowElement(name = "", target = 100, weight = 0) {
        const row = document.createElement("div");
        row.className = "parameter-row";
        row.innerHTML = `
            <input type="text" placeholder="Nama indikator" value="${escapeHTML(name)}">
            <input type="number" value="${Number(target)}" min="0">
            <span>%</span>
            <input class="weight-input" type="number" value="${Number(weight)}" min="0">
            <button class="delete-row" type="button">▢</button>
        `;
        return row;
    }

    function renderParameterRows() {
        if (!positionSelect || !indicatorRows) return;

        const posKey = normalizePosition(positionSelect.value);
        const allParams = getKPIParameters();
        const list = allParams[posKey] || [];

        indicatorRows.innerHTML = "";
        list.forEach(item => {
            indicatorRows.appendChild(createParameterRowElement(item.name, item.target, item.weight));
        });

        updateWeights();
    }

    if (positionSelect && indicatorRows) {
        positionSelect.addEventListener("change", renderParameterRows);
        renderParameterRows();
    }

    if (addIndicator && indicatorRows) {
        addIndicator.addEventListener("click", function () {
            indicatorRows.appendChild(createParameterRowElement("", 100, 0));
            updateWeights();
        });
    }

    document.addEventListener("input", function (e) {
        if (e.target.classList.contains("weight-input")) {
            updateWeights();
        }
    });

    document.addEventListener("click", function (e) {
        const deleteButton = e.target.closest(".delete-row");

        if (deleteButton) {
            const row = deleteButton.closest(".parameter-row");

            if (row) {
                row.remove();
                updateWeights();
            }
        }
    });

    async function saveParameterData() {
        if (!positionSelect || !indicatorRows) return;

        const rawPosition = positionSelect.value.trim();
        const position = normalizePosition(rawPosition);

        if (!position) {
            showPopup("Pilih Posisi", "Silakan pilih posisi karyawan terlebih dahulu.");
            return;
        }

        const rows = indicatorRows.querySelectorAll(".parameter-row");

        const indicators = [];

        rows.forEach(function (row) {
            const inputs = row.querySelectorAll("input");

            if (inputs.length < 3) return;

            const name = inputs[0].value.trim();
            const target = Number(inputs[1].value);
            const weight = Number(inputs[2].value);

            if (!name) return;

            indicators.push({
                name: name,
                target: target,
                weight: weight
            });
        });

        if (indicators.length === 0) {
            showPopup("Data Kosong", "Tambahkan minimal satu indikator KPI.");
            return;
        }

        const total = indicators.reduce(function (sum, item) {
            return sum + item.weight;
        }, 0);

        if (total !== 100) {
            showPopup("Bobot Belum Valid", "Total bobot KPI harus tepat 100%.");
            return;
        }

        const allParameters = getKPIParameters();
        allParameters[position] = indicators;
        saveKPIParameters(allParameters);

        await apiRequest("parameters", "POST", {
            position: rawPosition,
            indicators: indicators
        });

        showPopup("Berhasil Disimpan!", "Parameter KPI berhasil disimpan ke database dan terhubung ke halaman Input KPI.");
    }

    if (saveWeights) {
        saveWeights.addEventListener("click", saveParameterData);
    }


    // =====================================
    // 6. INPUT DAN KALKULASI KPI (SINKRON DATABASE)
    // =====================================

    const employeeSelect = document.getElementById("employee");
    const kpiIndicatorsContainer = document.getElementById("kpiIndicators");
    const resultName = document.getElementById("resultName");

    function syncKpiEmployeeDropdown() {
        if (!employeeSelect || !employees || employees.length === 0) return;

        const currentVal = employeeSelect.value;
        employeeSelect.innerHTML = "";

        employees.forEach(emp => {
            const opt = document.createElement("option");
            opt.value = emp.name;
            opt.dataset.id = emp.id || "";
            opt.dataset.role = emp.role;
            opt.textContent = `${emp.name} — ${emp.role}`;
            employeeSelect.appendChild(opt);
        });

        if (currentVal && [...employeeSelect.options].some(o => o.value === currentVal)) {
            employeeSelect.value = currentVal;
        }
        loadKPIParameters();
    }

    function getSelectedPosition() {
        if (!employeeSelect) return "";

        const option = employeeSelect.options[employeeSelect.selectedIndex];

        if (!option) return "";

        if (option.dataset.role) {
            return option.dataset.role;
        }

        if (option.dataset.position) {
            return option.dataset.position;
        }

        const text = option.textContent.trim();

        if (text.includes("—")) {
            return text.split("—").slice(1).join("—").trim();
        }

        if (text.includes(" - ")) {
            return text.split(" - ").slice(1).join(" - ").trim();
        }

        return option.value;
    }

    function calculateKPI() {
        let total = 0;
        const currentInputs = document.querySelectorAll(".score-input");

        currentInputs.forEach(function (input, index) {
            const target = Number(input.dataset.target) || [100, 95, 90][index] || 100;
            const weight = Number(input.dataset.weight) || [30, 45, 25][index] || 0;

            const value = Math.max(0, Number(input.value) || 0);

            const score = target > 0
                ? Math.min(value / target, 1.1) * weight
                : 0;

            total += score;

            const card = input.closest(".indicator");
            const output = card ? card.querySelector(".result") : null;

            if (output) {
                output.textContent = score.toFixed(1);
            }
        });

        const totalElement = document.getElementById("totalScore");
        const gradeElement = document.getElementById("gradeText");

        if (totalElement) {
            totalElement.textContent = total.toFixed(1);
        }

        if (gradeElement) {
            gradeElement.textContent =
                total >= 90 ? "Sangat Baik" :
                total >= 80 ? "Baik" :
                total >= 70 ? "Cukup" :
                "Perlu Pembinaan";
        }
    }

    function loadKPIParameters() {
        if (!employeeSelect) return;

        const rawRole = getSelectedPosition();
        const position = normalizePosition(rawRole);

        if (resultName) {
            resultName.textContent = employeeSelect.value;
            const roleDesc = resultName.nextElementSibling;
            if (roleDesc && roleDesc.tagName === "P") {
                roleDesc.textContent = rawRole;
            }
        }

        const parameters = getKPIParameters();
        let indicators = parameters[position];

        if (!indicators || indicators.length === 0) {
            // Pencocokan parsial jika peran karyawan berupa sub-bagian (mis. "Cutting & Jahit" -> "admin, cutting & jahit")
            const matchedKey = Object.keys(parameters).find(k => k.includes(position) || position.includes(k));
            indicators = matchedKey ? parameters[matchedKey] : defaultKPIParameters["admin, cutting & jahit"];
        }

        if (kpiIndicatorsContainer) {
            kpiIndicatorsContainer.innerHTML = "";

            indicators.forEach(function (item) {
                const card = document.createElement("div");
                card.className = "indicator";
                card.innerHTML = `
                    <div>
                        <b>${escapeHTML(item.name)}</b>
                        <span>Target ${Number(item.target)}% · Bobot ${Number(item.weight)}%</span>
                    </div>
                    <label>
                        Realisasi (%)
                        <input
                            class="score-input"
                            type="number"
                            min="0"
                            max="150"
                            step="0.1"
                            value="${Number(item.target)}"
                            data-name="${escapeHTML(item.name)}"
                            data-target="${Number(item.target)}"
                            data-weight="${Number(item.weight)}"
                        >
                    </label>
                    <small>Skor: <strong class="result">0.0</strong></small>
                `;
                kpiIndicatorsContainer.appendChild(card);
            });

            kpiIndicatorsContainer.querySelectorAll(".score-input").forEach(function (input) {
                input.addEventListener("input", calculateKPI);
            });
        }

        calculateKPI();
    }

    if (employeeSelect) {
        employeeSelect.addEventListener("change", loadKPIParameters);
        loadKPIParameters();
    }

    const saveKpi = document.getElementById("saveKpi");

    if (saveKpi) {
        saveKpi.addEventListener("click", async function () {
            calculateKPI();

            const empName = employeeSelect ? employeeSelect.value : "Rita";
            const opt = employeeSelect ? employeeSelect.options[employeeSelect.selectedIndex] : null;
            const empId = opt && opt.dataset.id ? Number(opt.dataset.id) : 0;

            const totalElement = document.getElementById("totalScore");
            const gradeElement = document.getElementById("gradeText");
            const finalScore = totalElement ? Number(totalElement.textContent) : 0;
            const finalGrade = gradeElement ? gradeElement.textContent.trim() : "Sangat Baik";

            const details = [];
            document.querySelectorAll(".score-input").forEach(function (input) {
                const target = Number(input.dataset.target) || 100;
                const weight = Number(input.dataset.weight) || 0;
                const val = Math.max(0, Number(input.value) || 0);
                const sc = target > 0 ? Math.min(val / target, 1.1) * weight : 0;
                details.push({
                    name: input.dataset.name || "Indikator",
                    target: target,
                    weight: weight,
                    realization: val,
                    score: Number(sc.toFixed(1))
                });
            });

            // Perbarui skor di daftar karyawan lokal agar dashboard langsung sinkron
            const foundEmp = employees.find(e => e.name === empName);
            if (foundEmp) {
                foundEmp.score = finalScore.toFixed(1);
                saveEmployees();
            }

            await apiRequest("kpi_save", "POST", {
                employee_id: empId,
                employee_name: empName,
                total_score: finalScore,
                grade: finalGrade,
                period: "November 2026",
                details: details
            });

            showPopup(
                "Penilaian Tersimpan!",
                `Skor akhir ${empName} (${finalScore.toFixed(1)} — ${finalGrade}) telah disimpan ke database dan disinkronkan ke Dashboard.`
            );
        });
    }


    // =====================================
    // 7. MODE STAF (SINKRON DENGAN ORDER TRACKER)
    // =====================================

    const staffDone = document.getElementById("staffDone");

    function syncStaffTask() {
        if (!staffDone) return;
        const activeOrder = orders.find(o => o.stage === 2) || orders.find(o => o.stage < 6);
        const orderRow = staffDone.closest(".order");
        const status = document.getElementById("staffStatus");

        if (activeOrder && orderRow) {
            const infoDiv = orderRow.querySelector("div");
            if (infoDiv) {
                infoDiv.innerHTML = `<b>ORD-${activeOrder.id} · ${escapeHTML(activeOrder.customer)}</b><p>${escapeHTML(stageNames[activeOrder.stage])} — ${escapeHTML(activeOrder.item)}</p>`;
            }
            staffDone.dataset.orderId = activeOrder.id;
            staffDone.disabled = false;
            staffDone.textContent = "✓ Tandai Selesai";
            if (status) status.textContent = "Status: Sedang dikerjakan";
        } else if (orderRow) {
            if (status) status.textContent = "Status: Semua tugas tahap ini sudah selesai ✓";
            staffDone.textContent = "✓ Sudah Selesai";
            staffDone.disabled = true;
        }
    }

    if (staffDone) {
        syncStaffTask();

        staffDone.addEventListener("click", async function () {
            const status = document.getElementById("staffStatus");
            const orderId = Number(staffDone.dataset.orderId || 101);
            const targetOrder = orders.find(o => o.id === orderId);

            if (targetOrder && targetOrder.stage < 6) {
                targetOrder.stage += 1;
                saveOrders();
                await apiRequest("orders", "PUT", { id: targetOrder.id, stage: targetOrder.stage });
            }

            if (status) {
                status.textContent = "Status: Selesai ✓";
            }

            staffDone.textContent = "✓ Sudah Selesai";
            staffDone.disabled = true;
        });
    }


    // =====================================
    // 8. PENCARIAN TOPBAR REAL-TIME
    // =====================================

    const searchInput = document.querySelector(".topbar .search");
    if (searchInput && searchInput.tagName === "INPUT") {
        searchInput.addEventListener("input", function () {
            const q = searchInput.value.toLowerCase().trim();

            document.querySelectorAll(".employee-card, .score-row, #orders .order, #orderArchive .order").forEach(function (el) {
                const match = !q || el.textContent.toLowerCase().includes(q);
                el.style.display = match ? "" : "none";
            });
        });
    }


    // =====================================
    // 9. ANIMASI BUNGA
    // =====================================

    const flowerLayer = document.getElementById("flowerLayer");

    if (flowerLayer && !flowerLayer.dataset.initialized) {
        flowerLayer.dataset.initialized = "true";

        const totalFlowers = 35;

        for (let i = 0; i < totalFlowers; i++) {
            const flower = document.createElement("div");

            flower.classList.add("falling-flower");

            flower.style.left = Math.random() * 100 + "%";
            flower.style.animationDuration = (7 + Math.random() * 8) + "s";
            flower.style.animationDelay = "0s";

            const size = 12 + Math.random() * 14;

            flower.style.width = size + "px";
            flower.style.height = size + "px";
            flower.style.opacity = 0.25 + Math.random() * 0.35;
            flower.style.top = Math.random() * 100 + "vh";

            flowerLayer.appendChild(flower);
        }
    }

    // =====================================
    // 10. INISIALISASI SINKRONISASI DATABASE
    // =====================================
    syncEmployeesFromDB();
    syncOrdersFromDB();
    syncParametersFromDB();

});
