 // Configuração da Data
        flatpickr("#calendario", {
            dateFormat: "d/m/Y",
            minDate: "today",
            locale: "pt" // Agora funcionando com o script de tradução incluído no head
        });

        // Configuração do Horário
        flatpickr("#horario", {
            enableTime: true,
            noCalendar: true,
            dateFormat: "H:i",
            time_24hr: true
        });

        // Função de Exclusão
        function confirmarExclusao(id, nomeTarefa) {
            Swal.fire({
                title: 'Tem certeza?',
                text: `Deseja mesmo excluir: "${nomeTarefa}"?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#ef4444',
                cancelButtonColor: '#6b7280',
                confirmButtonText: 'Sim, excluir!',
                cancelButtonText: 'Cancelar'
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = "/remover/" + id;
                }
            })
        }

        window.addEventListener('load', () => {
            const splash = document.getElementById('splash-screen');

            // Verifica se o usuário já viu a splash nesta sessão
            if (sessionStorage.getItem('splashFinished')) {
                splash.style.display = 'none'; // Esconde direto se já viu
            } else {
                setTimeout(() => {
                    splash.classList.add('hidden');
                    // Salva no navegador que ele já viu a animação
                    sessionStorage.setItem('splashFinished', 'true');
                }, 3000);
            }
        });

        function compartilharTarefa(textoTarefa) {
            if (navigator.share) {
                navigator.share({
                    title: 'Tarefa Importante 📝',
                    text: `Ei, olha essa tarefa: ${textoTarefa}`,
                    url: window.location.href
                })
                    .then(() => {
                        // Feedback visual de sucesso
                        Swal.fire({
                            toast: true,
                            position: 'top-end',
                            icon: 'success',
                            title: 'Compartilhado!',
                            showConfirmButton: false,
                            timer: 1500
                        });
                    })
                    .catch((error) => console.log('Compartilhamento cancelado'));
            } else {
                // Fallback elegante com SweetAlert
                Swal.fire({
                    title: 'Compartilhar Tarefa',
                    text: textoTarefa,
                    input: 'text',
                    inputValue: textoTarefa,
                    confirmButtonText: 'Copiar Texto',
                }).then((result) => {
                    if (result.isConfirmed) {
                        navigator.clipboard.writeText(textoTarefa);
                        Swal.fire('Copiado!', 'O texto foi enviado para sua área de transferência.', 'success');
                    }
                });
            }
        }