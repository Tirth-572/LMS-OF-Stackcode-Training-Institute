document.addEventListener('DOMContentLoaded', () => {
    // Sidebar Toggle Functionality
    const sidebarToggles = document.querySelectorAll('.header-left .icon-btn');
    const sidebar = document.querySelector('.sidebar');

    if (sidebarToggles.length > 0 && sidebar) {
        sidebarToggles.forEach(btn => {
            btn.addEventListener('click', () => {
                sidebar.classList.toggle('collapsed');
            });
        });
    }

    // Profile Update Popup
    const updateBtn = document.getElementById('update-profile-btn');
    const toast = document.getElementById('toast-popup');

    if (updateBtn && toast) {
        updateBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent accidental form submissions if any
            toast.classList.remove('hidden');
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
                toast.classList.add('hidden');
            }, 3000);
        });
    }

    // Leave Modal Logic
    const leaveModal = document.getElementById('leaveModal');
    if (leaveModal) {
        const applyLeaveBtn = document.getElementById('applyLeaveBtn');
        const closeLeaveModal = document.getElementById('closeLeaveModal');
        const cancelLeaveBtn = document.getElementById('cancelLeaveBtn');
        const sendLeaveBtn = document.getElementById('sendLeaveBtn');

        const mailBody = document.getElementById('mailBody');
        const mailSubject = document.getElementById('mailSubject');

        // AI Suggestion, Export, Import
        const aiSuggestBtn = document.getElementById('aiSuggestBtn');
        const exportMailBtn = document.getElementById('exportMailBtn');
        const importMailBtn = document.getElementById('importMailBtn');
        const importMailInput = document.getElementById('importMailInput');

        applyLeaveBtn.addEventListener('click', () => {
            leaveModal.classList.add('active');
        });

        const closeModal = () => {
            leaveModal.classList.remove('active');
            // Clear content so it's not "permanent"
            if (mailSubject) mailSubject.value = '';
            if (mailBody) mailBody.value = '';
        };

        closeLeaveModal.addEventListener('click', closeModal);
        cancelLeaveBtn.addEventListener('click', closeModal);

        sendLeaveBtn.addEventListener('click', () => {
            closeModal();
            const toast = document.getElementById('successToast');
            if (toast) {
                toast.classList.add('show');
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }
        });

        // AI Suggestion
        aiSuggestBtn.addEventListener('click', () => {
            const aiTemplate = `Dear HR Manager,

I am writing to formally request a leave of absence from [Start Date] to [End Date] due to [Reason]. 
I have ensured that all my current tasks are handed over to my team members so that work continues smoothly during my absence.

Kindly approve my leave request.

Sincerely,
Tirth Vadariya`;
            mailSubject.value = "Application for Leave";
            mailBody.value = aiTemplate;
        });

        // Export Mail
        exportMailBtn.addEventListener('click', () => {
            const textToExport = mailBody.value;
            if (!textToExport) {
                alert("No content to export!");
                return;
            }
            const blob = new Blob([textToExport], { type: "text/plain" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = "leave-application.txt";
            a.click();
            URL.revokeObjectURL(url);
        });

        // Import Mail
        importMailBtn.addEventListener('click', () => {
            importMailInput.click();
        });

        importMailInput.addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    mailBody.value = e.target.result;
                };
                reader.readAsText(file);
            }
        });
    }

    // --- NEW MODAL INJECTIONS ---
    const notiContainer = document.querySelector('.notification-container');
    if (notiContainer && !document.getElementById('noti-dropdown')) {
        notiContainer.style.position = 'relative';
        const notiDropdown = document.createElement('div');
        notiDropdown.id = 'noti-dropdown';
        notiDropdown.className = 'notification-dropdown hidden';
        notiDropdown.innerHTML = `
            <div class="noti-header">
                <div><strong style="color:var(--text-dark);">Notifications</strong> <span class="badge" style="background:#bfdbfe; color:#1e40af; padding:2px 8px; border-radius:12px; font-size:12px; margin-left:8px;">12 new</span></div>
                <button class="text-btn" style="color:var(--text-light); font-size:12px;"><i class="fa-solid fa-check-double"></i> Mark all read</button>
            </div>
            <div class="noti-body">
                <div class="noti-item" style="display:flex; gap:16px; padding:16px; border-bottom:1px solid #f1f5f9; position:relative;">
                    <div class="noti-icon" style="background:#eff6ff; width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#3b82f6;"><i class="fa-regular fa-calendar"></i></div>
                    <div class="noti-content" style="flex:1;">
                        <h4 style="margin-bottom:4px; font-size:14px; color:var(--text-dark);">No Session Today</h4>
                        <p style="font-size:13px; color:var(--text-light); margin-bottom:8px;">You have no session scheduled for today (17 Apr 2026)</p>
                        <span class="noti-time" style="font-size:11px; color:#94a3b8; text-transform:uppercase;">17 APR 2026, 03:30 AM</span>
                    </div>
                    <div class="noti-unread-dot" style="width:8px; height:8px; background:#3b82f6; border-radius:50%; position:absolute; right:16px; top:24px;"></div>
                </div>
                <div class="noti-item" style="display:flex; gap:16px; padding:16px; position:relative;">
                    <div class="noti-icon" style="background:#fefce8; width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#ca8a04;"><i class="fa-solid fa-clipboard-list"></i></div>
                    <div class="noti-content" style="flex:1;">
                        <h4 style="margin-bottom:4px; font-size:14px; color:var(--text-dark);">New Task Assigned</h4>
                        <p style="font-size:13px; color:var(--text-light); margin-bottom:8px;">A new task 'Tanstack query' has been assigned to you.</p>
                        <span class="noti-time" style="font-size:11px; color:#94a3b8; text-transform:uppercase;">16 APR 2026, 05:02 AM</span>
                    </div>
                    <div class="noti-unread-dot" style="width:8px; height:8px; background:#3b82f6; border-radius:50%; position:absolute; right:16px; top:24px;"></div>
                </div>
            </div>
            <div class="noti-footer" style="padding:12px; text-align:center; border-top:1px solid #f1f5f9;">
                <button class="text-btn" style="color:var(--primary-color); font-weight:600; width:100%;">Close</button>
            </div>
        `;
        notiContainer.appendChild(notiDropdown);

        const bellBtn = notiContainer.querySelector('.icon-btn');
        bellBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            notiDropdown.classList.toggle('hidden');
        });
        notiDropdown.querySelector('.noti-footer button').addEventListener('click', () => notiDropdown.classList.add('hidden'));
        document.addEventListener('click', (e) => {
            if (!notiContainer.contains(e.target)) notiDropdown.classList.add('hidden');
        });
    }

    if (!document.getElementById('bugModal')) {
        const bugModal = document.createElement('div');
        bugModal.id = 'bugModal';
        bugModal.className = 'modal-overlay';
        bugModal.innerHTML = `
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <h2>Report an Issue</h2>
                    <button class="close-btn" id="closeBugModal"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <div class="modal-body">
                    <div style="margin-bottom: 24px;">
                        <h3 style="font-size: 16px; margin-bottom: 12px;"><span style="background: #e2e8f0; padding: 2px 8px; border-radius: 50%; margin-right: 8px; font-size: 13px;">1</span> Attach Evidence <span style="font-weight: 400; color: var(--text-light);">(Optional)</span></h3>
                        <div class="upload-box" style="border: 2px dashed #cbd5e1; border-radius: 12px; padding: 40px; text-align: center; cursor: pointer; transition: 0.3s; background: #f8fafc;">
                            <div style="width: 64px; height: 64px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; font-size: 24px; color: #94a3b8; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                <i class="fa-regular fa-image"></i>
                            </div>
                            <h4 style="font-size: 18px; color: #334155; margin-bottom: 8px;">Upload a screenshot</h4>
                            <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">Drag and drop an image here, or click to browse your files.</p>
                            <div style="display: flex; gap: 12px; justify-content: center; font-size: 11px; font-weight: 600; color: #94a3b8; letter-spacing: 0.5px;">
                                <span>PNG</span>•<span>JPG</span>•<span>GIF</span>•<span>MAX 5MB</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer" style="justify-content: flex-end; gap: 16px; background: #fdfdfd;">
                    <button class="btn-secondary" id="cancelBugBtn" style="border: none; background: transparent; font-weight: 500; color: #64748b; box-shadow: none;">Cancel</button>
                    <button class="btn-primary" id="submitBugBtn" style="background-color: #ef4444; border-color: #ef4444;"><i class="fa-solid fa-paper-plane" style="margin-right: 8px;"></i> Submit Report</button>
                </div>
            </div>
        `;
        document.body.appendChild(bugModal);

        const bugBtns = document.querySelectorAll('.fa-bug');
        bugBtns.forEach(icon => {
            icon.closest('button').addEventListener('click', () => {
                bugModal.classList.add('active');
            });
        });
        document.getElementById('closeBugModal').addEventListener('click', () => bugModal.classList.remove('active'));
        document.getElementById('cancelBugBtn').addEventListener('click', () => bugModal.classList.remove('active'));
        document.getElementById('submitBugBtn').addEventListener('click', () => {
            bugModal.classList.remove('active');
            const alertToast = document.getElementById('successToast') || createToast('Bug report submitted successfully!');
            if (alertToast) {
                document.getElementById('toastMessage').innerText = 'Bug report submitted successfully!';
                alertToast.classList.add('show');
                setTimeout(() => alertToast.classList.remove('show'), 3000);
            }
        });
    }

    if (window.location.search.includes('login=success')) {
        const toast = document.createElement('div');
        toast.className = 'toast show';
        toast.style.position = 'fixed';
        toast.style.bottom = '30px';
        toast.style.right = '30px';
        toast.style.backgroundColor = '#10b981';
        toast.style.color = '#fff';
        toast.style.padding = '16px 24px';
        toast.style.borderRadius = '8px';
        toast.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)';
        toast.style.zIndex = '9999';
        toast.style.display = 'flex';
        toast.style.alignItems = 'center';
        toast.style.fontWeight = '500';
        toast.innerHTML = '<i class="fa-solid fa-circle-check" style="margin-right:12px; font-size: 20px;"></i> Welcome back, Tirth Vadariya!';
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // --- DYNAMIC INTERACTIONS (Ripple & Expansion) ---
    const interactiveElements = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-item, .course-btn, .summary-card, .course-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mousedown', function (e) {
            // Calculate relative click position ensuring child boundaries don't break calculation
            const rect = this.getBoundingClientRect();
            // Optional check for elements with native clicks to skip big ripples
            if (e.target.tagName.toLowerCase() === 'a' && this !== e.target) return;

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            const size = Math.max(this.clientWidth, this.clientHeight);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.marginLeft = ripple.style.marginTop = `-${size / 2}px`;

            const currentPosition = window.getComputedStyle(this).position;
            if (currentPosition === 'static') {
                this.style.position = 'relative';
            }
            // Temporarily hide overflow for buttons to contain ripple
            if (this.tagName === 'BUTTON' || this.classList.contains('nav-item')) {
                this.style.overflow = 'hidden';
            }

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Dynamic Module Expansion in Courses
    const toggleModuleBtns = document.querySelectorAll('.toggle-module-btn');
    toggleModuleBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation(); // Prevent ripple misfire on container
            const card = this.closest('.course-card');
            const moduleList = card.querySelector('.module-list');

            if (moduleList) {
                moduleList.classList.toggle('expanded');
                if (moduleList.classList.contains('expanded')) {
                    this.innerHTML = '<i class="fa-solid fa-chevron-up"></i> Hide Modules';
                    // Re-calculate padding/margin dynamic transition via max-height CSS
                } else {
                    this.innerHTML = '<i class="fa-solid fa-layer-group"></i> View Modules';
                }
            }
        });
    });
});
