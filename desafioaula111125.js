// Elementos DOM
        const usersContainer = document.getElementById('users-container');
        const userDetailsPanel = document.getElementById('user-details-panel');
        const panelContent = document.getElementById('panel-content');
        const closePanelBtn = document.getElementById('close-panel-btn');
        const overlay = document.getElementById('overlay');

        // Função para buscar dados da API
        async function fetchUsers() {
            try {
                const response = await fetch('https://randomuser.me/api/?results=10');
                if (!response.ok) {
                    throw new Error('Erro ao buscar dados da API');
                }
                const data = await response.json();
                return data.results;
            } catch (error) {
                console.error('Erro:', error);
                usersContainer.innerHTML = `
                    <div class="loading">
                        <p>Erro ao carregar usuários. Tente novamente mais tarde.</p>
                    </div>
                `;
                return [];
            }
        }

        // Função para formatar a data de nascimento
        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('pt-BR');
        }

        // Função para criar os cards dos usuários
        function createUserCards(users) {
            usersContainer.innerHTML = '';
            
            users.forEach(user => {
                const userCard = document.createElement('div');
                userCard.className = 'user-card';
                
                userCard.innerHTML = `
                    <img src="${user.picture.medium}" alt="${user.name.first} ${user.name.last}" class="user-photo">
                    <div class="user-info">
                        <h3 class="user-name">${user.name.first} ${user.name.last}</h3>
                    </div>
                `;
                
                // Adicionar evento de clique na foto
                userCard.querySelector('.user-photo').addEventListener('click', () => {
                    showUserDetails(user);
                });
                
                usersContainer.appendChild(userCard);
            });
        }

        // Função para exibir os detalhes do usuário
        function showUserDetails(user) {
            panelContent.innerHTML = `
                <img src="${user.picture.large}" alt="${user.name.first} ${user.name.last}" class="user-details-photo">
                <div class="user-details-info">
                    <div class="info-item">
                        <span class="info-label">Nome completo</span>
                        <span class="info-value">${user.name.title} ${user.name.first} ${user.name.last}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Nome de usuário</span>
                        <span class="info-value">${user.login.username}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Data de nascimento</span>
                        <span class="info-value">${formatDate(user.dob.date)}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">E-mail</span>
                        <span class="info-value">${user.email}</span>
                    </div>
                </div>
            `;
            
            // Exibir o painel e o overlay
            userDetailsPanel.classList.add('active');
            overlay.classList.add('active');
            
            // Prevenir rolagem do body quando o painel estiver aberto
            document.body.style.overflow = 'hidden';
        }

        // Função para fechar o painel de detalhes
        function closeUserDetails() {
            userDetailsPanel.classList.remove('active');
            overlay.classList.remove('active');
            
            // Restaurar rolagem do body
            document.body.style.overflow = '';
        }

        // Event listeners
        closePanelBtn.addEventListener('click', closeUserDetails);
        overlay.addEventListener('click', closeUserDetails);

        // Inicializar a aplicação
        async function init() {
            const users = await fetchUsers();
            if (users.length > 0) {
                createUserCards(users);
            }
        }

        // Iniciar quando o DOM estiver carregado
        document.addEventListener('DOMContentLoaded', init);