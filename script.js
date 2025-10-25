
        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('form-torcedor');
            const cpfInput = document.getElementById('cpf');
            const cpfError = document.getElementById('cpf-error');

            // --- 1. Máscara de CPF (000.000.000-00) ---
            cpfInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é dígito
                
                // Aplica a máscara
                if (value.length > 9) {
                    value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
                } else if (value.length > 6) {
                    value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
                } else if (value.length > 3) {
                    value = value.replace(/(\d{3})(\d{1,3})/, '$1.$2');
                }
                
                e.target.value = value;
            });

            // --- 2. Validação do Formulário ao Enviar ---
            form.addEventListener('submit', function(e) {
                e.preventDefault(); // Impede o envio real do formulário
                
                let cpf = cpfInput.value.replace(/\D/g, ''); // Pega o CPF limpo
                
                if (validaCPF(cpf)) {
                    // CPF VÁLIDO
                    cpfError.style.display = 'none';
                    cpfInput.style.borderColor = '#ddd';
                    
                    // Sucesso!
                    alert('Torcedor cadastrado com sucesso!');
                    
                    // Aqui você enviaria os dados para o servidor
                    // fetch('/seu-endpoint', { method: 'POST', body: new FormData(form) })
                    
                    form.reset(); // Limpa o formulário
                } else {
                    // CPF INVÁLIDO
                    cpfError.style.display = 'block';
                    cpfInput.style.borderColor = '#dc3545';
                    cpfInput.focus();
                }
            });

            // --- 3. Função de Validação de CPF (Algoritmo) ---
            function validaCPF(cpf) {
                if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
                    return false; // Verifica tamanho e se todos os dígitos são iguais
                }
                
                let soma = 0;
                let resto;

                // Valida primeiro dígito verificador
                for (let i = 1; i <= 9; i++) {
                    soma = soma + parseInt(cpf.substring(i - 1, i)) * (11 - i);
                }
                resto = (soma * 10) % 11;
                if ((resto === 10) || (resto === 11)) {
                    resto = 0;
                }
                if (resto !== parseInt(cpf.substring(9, 10))) {
                    return false;
                }

                soma = 0;
                // Valida segundo dígito verificador
                for (let i = 1; i <= 10; i++) {
                    soma = soma + parseInt(cpf.substring(i - 1, i)) * (12 - i);
                }
                resto = (soma * 10) % 11;
                if ((resto === 10) || (resto === 11)) {
                    resto = 0;
                }
                if (resto !== parseInt(cpf.substring(10, 11))) {
                    return false;
                }

                return true; // CPF é válido
            }
        });