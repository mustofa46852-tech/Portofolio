/* ==========================================
   SYNAPTASK - Core Frontend Logic (ES6+)
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // State Aplikasi
    let state = {
        folders: loadList('synaptask_folders', ['Utama', 'Pribadi', 'Pekerjaan'], normalizeFolder),
        currentFolder: 'Semua Kegiatan',
        tasks: loadList('synaptask_tasks', [], normalizeTask),
        trash: loadList('synaptask_trash', [], normalizeTask),
        theme: loadTheme(),
        currentFilter: 'all', // Filter Status Tugas (all / active / completed)
        currentSort: 'newest' // Pengurutan Tugas (newest / deadline / title)
    };

    // DOM Elements
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeToggleBtnMobile = document.getElementById('themeToggleBtnMobile');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const closeSidebarBtn = document.getElementById('closeSidebarBtn');

    const folderListEl = document.getElementById('folderList');
    const addFolderBtn = document.getElementById('addFolderBtn');
    const taskFolderSelect = document.getElementById('taskFolderSelect');
    const currentFolderTitle = document.getElementById('currentFolderTitle');
    const currentFolderDesc = document.getElementById('currentFolderDesc');
    const taskForm = document.getElementById('taskForm');
    const taskTitleInput = document.getElementById('taskTitleInput');
    const taskDeadlineInput = document.getElementById('taskDeadlineInput');
    const taskContentInput = document.getElementById('taskContentInput'); // Ini sekarang elemen div contenteditable
    const taskListEl = document.getElementById('taskList');
    const taskCounterEl = document.getElementById('taskCounter');
    const searchInput = document.getElementById('searchInput');
    const viewTrashBtn = document.getElementById('viewTrashBtn');
    const trashCountEl = document.getElementById('trashCount');
    const clearCompletedBtn = document.getElementById('clearCompletedBtn');
    const filterTabsContainer = document.querySelector('.filter-tabs');
    const sortSelect = document.getElementById('sortSelect');
    
    // Modal Elements
    const confirmModal = document.getElementById('confirmModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalCancelBtn = document.getElementById('modalCancelBtn');
    const modalConfirmBtn = document.getElementById('modalConfirmBtn');
    
    const folderModal = document.getElementById('folderModal');
    const folderForm = document.getElementById('folderForm');
    const folderNameInput = document.getElementById('folderNameInput');
    const folderError = document.getElementById('folderError');
    const closeFolderBtn = document.getElementById('closeFolderBtn');
    const folderCancelBtn = document.getElementById('folderCancelBtn');

    const trashModal = document.getElementById('trashModal');
    const closeTrashBtn = document.getElementById('closeTrashBtn');
    const trashListEl = document.getElementById('trashList');
    const clearTrashBtn = document.getElementById('clearTrashBtn');

    let deleteActionCallback = null;
    let deadlineInterval = null;
    let storageErrorShown = false;
    let syncTimer = null;

    // Inisialisasi Tema
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();

    // Inisialisasi Aplikasi
    initApp();

    function initApp() {
        renderFolders();
        renderTaskFolderSelect();
        renderTasks();
        updateTrashCount();
        checkDeadlines();
        
        // Interval pengecekan tenggat waktu otomatis setiap 1 menit
        clearInterval(deadlineInterval);
        deadlineInterval = setInterval(checkDeadlines, 60000);
    }

    // --- MANAJEMEN PENYIMPANAN (LocalStorage) ---
    function saveState() {
        try {
            localStorage.setItem('synaptask_folders', JSON.stringify(state.folders));
            localStorage.setItem('synaptask_tasks', JSON.stringify(state.tasks));
            localStorage.setItem('synaptask_trash', JSON.stringify(state.trash));
            localStorage.setItem('synaptask_theme', state.theme);
        } catch (err) {
            // Penyimpanan penuh/diblokir: aplikasi tetap berjalan, pengguna diberi tahu sekali per sesi
            if (!storageErrorShown) {
                storageErrorShown = true;
                alert('Gagal menyimpan data ke penyimpanan browser. Perubahan terbaru bisa hilang jika halaman ditutup.');
            }
        }
    }

    // --- SINKRONISASI ANTAR TAB ---
    // Event 'storage' hanya dikirim ke tab LAIN, sehingga tab ini tidak memicu sinkronisasi pada dirinya sendiri.
    // Tanpa ini, tab dengan state lama akan menimpa perubahan tab lain saat menyimpan.
    window.addEventListener('storage', (e) => {
        const syncKeys = ['synaptask_folders', 'synaptask_tasks', 'synaptask_trash', 'synaptask_theme'];
        if (e.key === null || !syncKeys.includes(e.key)) return;
        // saveState menulis 4 key berurutan: tunda sebentar agar hanya sinkron sekali
        clearTimeout(syncTimer);
        syncTimer = setTimeout(syncFromStorage, 50);
    });

    function syncFromStorage() {
        state.folders = loadList('synaptask_folders', state.folders, normalizeFolder);
        state.tasks = loadList('synaptask_tasks', state.tasks, normalizeTask);
        state.trash = loadList('synaptask_trash', state.trash, normalizeTask);

        try {
            const storedTheme = localStorage.getItem('synaptask_theme');
            if ((storedTheme === 'light' || storedTheme === 'dark') && storedTheme !== state.theme) {
                state.theme = storedTheme;
                document.documentElement.setAttribute('data-theme', state.theme);
                updateThemeIcon();
            }
        } catch (err) {
            // Abaikan: tema tetap seperti sekarang
        }

        // Dialog konfirmasi yang masih terbuka bisa merujuk data lama (mis. indeks trash): batalkan
        confirmModal.classList.add('hidden');
        deleteActionCallback = null;

        if (state.currentFolder !== 'Semua Kegiatan' && !state.folders.includes(state.currentFolder)) {
            state.currentFolder = 'Semua Kegiatan';
            currentFolderTitle.textContent = 'Semua Kegiatan';
            currentFolderDesc.textContent = 'Menampilkan seluruh jadwal.';
        }

        renderFolders();
        renderTaskFolderSelect();
        renderTasks(searchInput.value);
        updateTrashCount();
        if (!trashModal.classList.contains('hidden')) renderTrashList();
    }

    // --- TEMA TOGGLE ---
    function toggleTheme() {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', state.theme);
        updateThemeIcon();
        saveState();
    }

    themeToggleBtn.addEventListener('click', toggleTheme);
    themeToggleBtnMobile.addEventListener('click', toggleTheme);

    function updateThemeIcon() {
        const iconHtml = state.theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        themeToggleBtn.innerHTML = iconHtml;
        themeToggleBtnMobile.innerHTML = iconHtml;
    }

    // --- MOBILE SIDEBAR TOGGLE ---
    mobileMenuToggle.addEventListener('click', () => {
        sidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
    });

    closeSidebarBtn.addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);

    function closeSidebar() {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    }

    // --- RENDER FOLDER ---
    function renderFolders() {
        folderListEl.innerHTML = `
            <li class="folder-item ${state.currentFolder === 'Semua Kegiatan' ? 'active' : ''}" data-folder="Semua Kegiatan">
                <span><i class="fas fa-layer-group"></i> Semua Kegiatan</span>
            </li>
        `;

        state.folders.forEach(folder => {
            const li = document.createElement('li');
            li.className = `folder-item ${state.currentFolder === folder ? 'active' : ''}`;
            li.setAttribute('data-folder', folder);
            li.innerHTML = `
                <span><i class="fas fa-folder"></i> ${escapeHtml(folder)}</span>
                <button class="icon-btn-sm delete-folder" data-folder="${escapeHtml(folder)}" title="Hapus Folder"><i class="fas fa-times"></i></button>
            `;
            folderListEl.appendChild(li);
        });
    }

    function renderTaskFolderSelect() {
        const previousValue = taskFolderSelect.value;
        taskFolderSelect.innerHTML = '';
        state.folders.forEach(folder => {
            const opt = document.createElement('option');
            opt.value = folder;
            opt.textContent = folder;
            taskFolderSelect.appendChild(opt);
        });
        // Pulihkan pilihan sebelumnya bila foldernya masih ada
        if (previousValue && state.folders.includes(previousValue)) {
            taskFolderSelect.value = previousValue;
        }
    }

    // Klik folder di sidebar dengan animasi transisi
    folderListEl.addEventListener('click', (e) => {
        const folderItem = e.target.closest('.folder-item');
        const deleteBtn = e.target.closest('.delete-folder');

        if (deleteBtn) {
            e.stopPropagation();
            const folderToDelete = deleteBtn.getAttribute('data-folder');
            showConfirmModal(
                'Hapus Folder',
                `Yakin ingin menghapus folder "${folderToDelete}"? Tugas di dalamnya akan dipindahkan ke riwayat penghapusan.`,
                () => {
                    // Tugas folder dipindahkan ke trash (bisa dipulihkan), bukan dihapus permanen
                    state.tasks.filter(t => t.folder === folderToDelete).forEach(t => state.trash.push(t));
                    state.tasks = state.tasks.filter(t => t.folder !== folderToDelete);
                    state.folders = state.folders.filter(f => f !== folderToDelete);
                    if (state.currentFolder === folderToDelete) {
                        state.currentFolder = 'Semua Kegiatan';
                        currentFolderTitle.textContent = 'Semua Kegiatan';
                        currentFolderDesc.textContent = 'Menampilkan seluruh jadwal.';
                    }
                    saveState();
                    initApp();
                }
            );
            return;
        }

        if (folderItem) {
            const selectedFolder = folderItem.getAttribute('data-folder');
            if (state.currentFolder !== selectedFolder) {
                state.currentFolder = selectedFolder;
                currentFolderTitle.textContent = state.currentFolder;
                currentFolderDesc.textContent = state.currentFolder === 'Semua Kegiatan' ? 'Menampilkan seluruh jadwal.' : `Jadwal dalam folder: ${state.currentFolder}`;
                renderFolders();
                if (selectedFolder !== 'Semua Kegiatan') taskFolderSelect.value = selectedFolder;
                
                // Memicu ulang animasi perpindahan folder pada task list
                taskListEl.style.animation = 'none';
                taskListEl.offsetHeight; // trigger reflow
                taskListEl.style.animation = 'folderSlideFade 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
                
                renderTasks(searchInput.value);
                closeSidebar();
            }
        }
    });

    // Tambah Folder Baru (modal)
    function showFolderError(message) {
        folderError.textContent = message;
        folderError.hidden = !message;
        folderNameInput.classList.toggle('input-error', !!message);
        folderNameInput.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function openFolderModal() {
        folderNameInput.value = '';
        showFolderError('');
        folderModal.classList.remove('hidden');
        folderNameInput.focus();
    }

    function closeFolderModal() {
        folderModal.classList.add('hidden');
        addFolderBtn.focus();
    }

    addFolderBtn.addEventListener('click', openFolderModal);
    closeFolderBtn.addEventListener('click', closeFolderModal);
    folderCancelBtn.addEventListener('click', closeFolderModal);
    folderNameInput.addEventListener('input', () => showFolderError(''));

    folderModal.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeFolderModal();
        } else if (e.key === 'Tab') {
            // Jaga fokus tetap di dalam modal
            const items = folderModal.querySelectorAll('button, input');
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    folderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const trimmed = folderNameInput.value.trim();
        if (trimmed === '') {
            showFolderError('Nama folder tidak boleh kosong.');
        } else if (trimmed.toLowerCase() === 'semua kegiatan') {
            showFolderError('Nama itu dipakai sistem. Coba nama lain.');
        } else if (state.folders.some(f => f.toLowerCase() === trimmed.toLowerCase())) {
            showFolderError('Folder dengan nama itu sudah ada.');
        } else {
            state.folders.push(trimmed);
            saveState();
            renderFolders();
            renderTaskFolderSelect();
            closeFolderModal();
            return;
        }
        folderNameInput.focus();
    });

    // --- FILTER STATUS TUGAS ---
    if (filterTabsContainer) {
        filterTabsContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (btn) {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.currentFilter = btn.getAttribute('data-filter');
                renderTasks(searchInput.value);
            }
        });
    }

    // --- PENGURUTAN TUGAS (SORTING) ---
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            state.currentSort = e.target.value;
            renderTasks(searchInput.value);
        });
    }

    // --- BERSIHKAN TUGAS SELESAI ---
    if (clearCompletedBtn) {
        clearCompletedBtn.addEventListener('click', () => {
            const completedCount = state.tasks.filter(t => t.completed).length;
            if (completedCount === 0) {
                alert('Tidak ada tugas selesai yang dapat dibersihkan.');
                return;
            }
            showConfirmModal(
                'Bersihkan Tugas Selesai',
                `Pindahkan ${completedCount} tugas yang sudah selesai ke riwayat sampah?`,
                () => {
                    const activeTasks = [];
                    state.tasks.forEach(task => {
                        if (task.completed) {
                            state.trash.push(task);
                        } else {
                            activeTasks.push(task);
                        }
                    });
                    state.tasks = activeTasks;
                    saveState();
                    renderTasks(searchInput.value);
                    updateTrashCount();
                }
            );
        });
    }

    // --- 1. MENHUBUNGKAN TOOLBAR DENGAN PERINTAH BROWSER (execCommand) ---
    document.querySelectorAll('.format-toolbar button').forEach(btn => {
        btn.addEventListener('click', () => {
            const command = btn.getAttribute('data-command');
            const value = btn.getAttribute('data-value') || null;

            if (command) {
                document.execCommand(command, false, value);
                taskContentInput.focus();
            }
        });
    });

    // --- TAMBAH TUGAS / KEGIATAN (Mengambil innerHTML & Sanitasi) ---
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = taskTitleInput.value.trim();
        const deadline = taskDeadlineInput.value;
        const folder = taskFolderSelect.value;
        
        // Ambil struktur HTML murni dari contenteditable div dan bersihkan
        const rawContent = taskContentInput.textContent.trim() ? taskContentInput.innerHTML.trim() : '';
        const sanitizedContent = sanitizeHtml(rawContent);

        if (!folder) {
            alert('Buat folder dulu sebelum menambah kegiatan.');
            return;
        }
        if (!title || !deadline) return;

        const newTask = {
            id: Date.now(),
            title,
            deadline,
            folder,
            content: sanitizedContent,
            completed: false,
            createdAt: new Date().toISOString()
        };

        state.tasks.push(newTask);
        saveState();
        taskForm.reset();
        taskFolderSelect.value = folder;
        taskContentInput.innerHTML = ''; // Kosongkan editor visual
        renderTasks(searchInput.value);
    });

    // --- 2. KEAMANAN & PENYARINGAN HTML (Sanitization Murni JS) ---
    function sanitizeHtml(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        // Daftar tag HTML yang diizinkan untuk editor visual
        const allowedTags = ['b', 'strong', 'i', 'em', 'h2', 'h3', 'ul', 'ol', 'li', 'br', 'p', 'div'];
        
        // Fungsi rekursif untuk membersihkan node yang tidak diizinkan
        function cleanNode(node) {
            const children = Array.from(node.childNodes);
            
            children.forEach(child => {
                if (child.nodeType === Node.ELEMENT_NODE) {
                    const tagName = child.tagName.toLowerCase();
                    if (!allowedTags.includes(tagName)) {
                        // Jika tag tidak diizinkan, ganti dengan teks biasa isinya
                        const textNode = document.createTextNode(child.textContent);
                        node.replaceChild(textNode, child);
                    } else {
                        // Hapus semua atribut berbahaya (seperti onclick, onerror, style inline berbahaya, dll)
                        while (child.attributes.length > 0) {
                            child.removeAttribute(child.attributes[0].name);
                        }
                        cleanNode(child);
                    }
                } else if (child.nodeType === Node.TEXT_NODE) {
                    // Biarkan text node apa adanya
                } else {
                    // Hapus komentar atau node lain yang tidak dikenal
                    node.removeChild(child);
                }
            });
        }

        cleanNode(doc.body);
        return doc.body.innerHTML;
    }

    // --- RENDER TUGAS DENGAN FILTER & SORTING ---
    function renderTasks(searchQuery = '') {
        taskListEl.innerHTML = '';
        
        let filteredTasks = state.tasks.filter(task => {
            const matchesFolder = state.currentFolder === 'Semua Kegiatan' || task.folder === state.currentFolder;
            const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || task.content.replace(/<[^>]*>/g, ' ').toLowerCase().includes(searchQuery.toLowerCase());
            
            let matchesFilter = true;
            if (state.currentFilter === 'active') matchesFilter = !task.completed;
            if (state.currentFilter === 'completed') matchesFilter = task.completed;

            return matchesFolder && matchesSearch && matchesFilter;
        });

        // Logika Pengurutan (Sorting)
        filteredTasks.sort((a, b) => {
            if (state.currentSort === 'deadline') {
                return new Date(a.deadline) - new Date(b.deadline);
            } else if (state.currentSort === 'title') {
                return a.title.localeCompare(b.title);
            } else {
                return b.id - a.id;
            }
        });

        taskCounterEl.textContent = `${filteredTasks.length} tugas ditampilkan`;

        if (filteredTasks.length === 0) {
            taskListEl.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1;">Belum ada kegiatan di sini.</p>`;
            return;
        }

        const now = new Date();

        filteredTasks.forEach(task => {
            const deadlineDate = new Date(task.deadline);
            const diffHours = (deadlineDate - now) / (1000 * 60 * 60);
            
            let statusClass = '';
            let statusText = `Tenggat: ${new Date(task.deadline).toLocaleString('id-ID')}`;

            if (task.completed) {
                // Tugas selesai tidak diberi penanda tenggat
            } else if (deadlineDate < now) {
                statusClass = 'overdue';
                statusText += ' (TERLEWAT)';
            } else if (diffHours <= 24 && diffHours > 0) {
                statusClass = 'almost-due';
                statusText += ' (HAMPIR TENGGAT!)';
            }

            const card = document.createElement('div');
            card.className = `task-card ${task.completed ? 'completed' : ''} ${statusClass}`;
            card.innerHTML = `
                <div>
                    <div class="task-header-row">
                        <span class="task-badge">${escapeHtml(task.folder)}</span>
                        <div class="task-actions">
                            <button class="icon-btn toggle-complete" data-id="${Number(task.id)}" title="${task.completed ? 'Batalkan Selesai' : 'Selesai'}"><i class="fas ${task.completed ? 'fa-undo' : 'fa-check'}"></i></button>
                            <button class="icon-btn delete-task" data-id="${Number(task.id)}" title="Hapus"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                    <h3 class="task-title">${escapeHtml(task.title)}</h3>
                    <!-- 3. RENDERING KARTU JADWAL MENGGUNAKAN innerHTML HASIL SANITASI -->
                    <div class="task-body">${sanitizeHtml(task.content)}</div>
                </div>
                <div class="task-footer-row">
                    <span><i class="far fa-clock"></i> ${statusText}</span>
                </div>
            `;
            taskListEl.appendChild(card);
        });
    }

    // Pencarian instan dan penanganan tombol 'X' bawaan input search
    searchInput.addEventListener('input', (e) => {
        renderTasks(e.target.value);
    });

    searchInput.addEventListener('search', (e) => {
        renderTasks(e.target.value);
    });

    // Aksi Klik pada Task Card (Selesai / Hapus)
    taskListEl.addEventListener('click', (e) => {
        const completeBtn = e.target.closest('.toggle-complete');
        const deleteBtn = e.target.closest('.delete-task');
        const taskId = Number((completeBtn || deleteBtn)?.getAttribute('data-id'));

        if (completeBtn) {
            const task = state.tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = !task.completed;
                saveState();
                renderTasks(searchInput.value);
            }
        }

        if (deleteBtn) {
            showConfirmModal(
                'Hapus Kegiatan',
                'Apakah kamu ingin menghapus kegiatan ini? Item akan dipindahkan ke riwayat sampah.',
                () => {
                    const taskIndex = state.tasks.findIndex(t => t.id === taskId);
                    if (taskIndex !== -1) {
                        const removed = state.tasks.splice(taskIndex, 1)[0];
                        state.trash.push(removed);
                        saveState();
                        renderTasks(searchInput.value);
                        updateTrashCount();
                    }
                }
            );
        }
    });

    // --- CEK TENGGAT WAKTU OTOMATIS ---
    function checkDeadlines() {
        const now = new Date();
        state.tasks.forEach(task => {
            const deadlineDate = new Date(task.deadline);
            if (deadlineDate < now && !task.completed) {
                // Penanda otomatis overdue ditangani via class CSS
            }
        });
        renderTasks(searchInput.value);
    }

    // --- RIWAYAT PENGHAPUSAN & TRASH MODAL ---
    viewTrashBtn.addEventListener('click', () => {
        renderTrashList();
        trashModal.classList.remove('hidden');
        closeSidebar();
    });

    closeTrashBtn.addEventListener('click', () => {
        trashModal.classList.add('hidden');
    });

    function renderTrashList() {
        trashListEl.innerHTML = '';
        if (state.trash.length === 0) {
            trashListEl.innerHTML = `<p style="color: var(--text-muted);">Riwayat penghapusan kosong.</p>`;
            return;
        }

        state.trash.forEach((task, index) => {
            const item = document.createElement('div');
            item.className = 'trash-item';
            item.innerHTML = `
                <span><strong>${escapeHtml(task.title)}</strong> (${escapeHtml(task.folder)})</span>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="icon-btn-sm restore-task" data-index="${index}" title="Pulihkan"><i class="fas fa-trash-restore"></i></button>
                    <button class="icon-btn-sm delete-permanent" data-index="${index}" title="Hapus Permanen"><i class="fas fa-times"></i></button>
                </div>
            `;
            trashListEl.appendChild(item);
        });
    }

    trashListEl.addEventListener('click', (e) => {
        const restoreBtn = e.target.closest('.restore-task');
        const permDeleteBtn = e.target.closest('.delete-permanent');
        
        if (restoreBtn) {
            const index = Number(restoreBtn.getAttribute('data-index'));
            const restored = state.trash.splice(index, 1)[0];
            if (!state.folders.includes(restored.folder)) {
                state.folders.push(restored.folder);
                renderFolders();
                renderTaskFolderSelect();
            }
            state.tasks.push(restored);
            saveState();
            renderTasks(searchInput.value);
            renderTrashList();
            updateTrashCount();
        }

        if (permDeleteBtn) {
            showConfirmModal(
                'Hapus Permanen',
                'Item ini akan dihapus selamanya dari sistem. Lanjutkan?',
                () => {
                    const index = Number(permDeleteBtn.getAttribute('data-index'));
                    state.trash.splice(index, 1);
                    saveState();
                    renderTrashList();
                    updateTrashCount();
                }
            );
        }
    });

    clearTrashBtn.addEventListener('click', () => {
        showConfirmModal(
            'Kosongkan Sampah',
            'Semua riwayat penghapusan akan dibersihkan permanen.',
            () => {
                state.trash = [];
                saveState();
                renderTrashList();
                updateTrashCount();
            }
        );
    });

    function updateTrashCount() {
        trashCountEl.textContent = state.trash.length;
    }

    // --- POP-UP MODAL KONFIRMASI UMUM ---
    function showConfirmModal(title, desc, callback) {
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        deleteActionCallback = callback;
        confirmModal.classList.remove('hidden');
    }

    modalCancelBtn.addEventListener('click', () => {
        confirmModal.classList.add('hidden');
        deleteActionCallback = null;
    });

    modalConfirmBtn.addEventListener('click', () => {
        if (deleteActionCallback) deleteActionCallback();
        confirmModal.classList.add('hidden');
        deleteActionCallback = null;
    });

    // --- HELPER FUNCTIONS ---
    function loadList(key, fallback, normalizeItem) {
        let raw = null;
        try {
            raw = localStorage.getItem(key);
            const data = JSON.parse(raw);
            if (!Array.isArray(data)) {
                backupRaw(key, raw);
                return fallback;
            }
            if (!normalizeItem) return data;

            const cleaned = [];
            data.forEach(item => {
                const normalized = normalizeItem(item);
                if (normalized !== null) cleaned.push(normalized);
            });
            // Ada elemen yang dibuang: simpan salinan data asli agar bisa dipulihkan
            if (cleaned.length !== data.length) backupRaw(key, raw);
            return cleaned;
        } catch (err) {
            backupRaw(key, raw);
            return fallback;
        }
    }

    // Salinan data mentah sebelum tertimpa; tidak menimpa backup yang sudah ada
    function backupRaw(key, raw) {
        if (raw === null || raw === undefined) return;
        try {
            const backupKey = key + '_backup';
            if (localStorage.getItem(backupKey) === null) {
                localStorage.setItem(backupKey, raw);
            }
        } catch (err) {
            // Backup bersifat best-effort
        }
    }

    function normalizeFolder(item) {
        return typeof item === 'string' ? item : null;
    }

    function normalizeTask(item) {
        if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
        if (typeof item.title !== 'string' || typeof item.folder !== 'string') return null;

        const id = (typeof item.id === 'string' && item.id.trim() !== '') ? Number(item.id) : item.id;
        if (typeof id !== 'number' || !Number.isFinite(id)) return null;

        return Object.assign({}, item, {
            id,
            content: typeof item.content === 'string' ? item.content : '',
            completed: Boolean(item.completed)
        });
    }

    function loadTheme() {
        try {
            const stored = localStorage.getItem('synaptask_theme');
            return (stored === 'light' || stored === 'dark') ? stored : 'dark';
        } catch (err) {
            return 'dark';
        }
    }

    function escapeHtml(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }
});
