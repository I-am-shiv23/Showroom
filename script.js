
        document.addEventListener('DOMContentLoaded', () => {
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');

            // --- Mobile Menu Toggle ---
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });

            // Close menu if an anchor link is clicked
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    if (!mobileMenu.classList.contains('hidden')) {
                         mobileMenu.classList.add('hidden');
                    }
                });
            });

            // --- Authentication Modal Logic ---
            const modalOverlay = document.getElementById('auth-modal-overlay');
            const modalContent = document.getElementById('auth-modal-content');
            const openModalDesktopBtn = document.getElementById('open-auth-modal-desktop');
            const openModalMobileBtn = document.getElementById('open-auth-modal-mobile');
            const closeModalBtn = document.getElementById('close-auth-modal');
            const showLoginBtn = document.getElementById('show-login-btn');
            const showRegisterBtn = document.getElementById('show-register-btn');
            const loginPanel = document.getElementById('login-panel');
            const registerPanel = document.getElementById('register-panel');

            // Function to open the modal
            function openModal() {
                modalOverlay.classList.add('open');
                document.body.style.overflow = 'hidden'; // Prevent scrolling background
            }

            // Function to close the modal
            function closeModal() {
                modalOverlay.classList.remove('open');
                document.body.style.overflow = ''; // Restore scrolling
            }

            // Event listeners to open the modal
            openModalDesktopBtn.addEventListener('click', openModal);
            openModalMobileBtn.addEventListener('click', () => {
                openModal();
                mobileMenu.classList.add('hidden'); // Close mobile menu if open
            });

            // Event listener to close the modal
            closeModalBtn.addEventListener('click', closeModal);
            modalOverlay.addEventListener('click', (e) => {
                if (e.target === modalOverlay) {
                    closeModal();
                }
            });

            // Accessibility: Close with Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
                    closeModal();
                }
            });

            // Function to switch between Login and Register panels
            function showPanel(panelToShow, buttonToActivate, buttonToDeactivate) {
                if (panelToShow === loginPanel) {
                    loginPanel.classList.remove('hidden');
                    registerPanel.classList.add('hidden');
                } else {
                    loginPanel.classList.add('hidden');
                    registerPanel.classList.remove('hidden');
                }

                // Update tab styles
                buttonToActivate.classList.add('border-indigo-600', 'text-indigo-700');
                buttonToActivate.classList.remove('border-transparent', 'text-gray-500');

                buttonToDeactivate.classList.remove('border-indigo-600', 'text-indigo-700');
                buttonToDeactivate.classList.add('border-transparent', 'text-gray-500');
            }

            // Panel switch event listeners
            showLoginBtn.addEventListener('click', () => {
                showPanel(loginPanel, showLoginBtn, showRegisterBtn);
            });
            showRegisterBtn.addEventListener('click', () => {
                showPanel(registerPanel, showRegisterBtn, showLoginBtn);
            });
        });