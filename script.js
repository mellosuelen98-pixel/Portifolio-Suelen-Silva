//Aguarda o carregamento completo da arvore DOM 
document.addEventListener('DOMContentLoaded', () => {
    /*=============================================
      FUNCIONALIDADE 1: ALTERNAÇÃO DE TEMA (CLARO/ESCURO)
      ==============================================*/
    const themeBtn = document.getElementById('toggle-theme');

    themeBtn.addEventListener('click', () => {
     //Alterna a classe dark-mode na tag body
     document.body.classList.toggle('dark-mode');

     //Altera o texto do botão de acordo com o modo ativo
     if(document.body.classList.contains('dark-mode')){
        themeBtn.textContent = 'Modo Claro';
    } else {
        themeBtn.textContent = 'Modo Escuro';
    }
  });
});




/*================================================
  FUNCIONALIDADE 2: VALIDAÇÃO DO FORMULÁRIO DE CONTATO
  ================================================*/
  const contactForm = document.getElementById('contact-form');

  contactForm.addEventlistener('submit', (event) => {
    //Impede o envio padrão da página para fazer a validação
    event.preventDefault();
    
    //Captura os valores digitados nos inputs
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    //1. Verificação se os campos estão totalmentes preenchidos
    if (nome === ''|| email === '' || mensagem === ''){
        alert('Por favor, preencha todos os campos obrigatórios antes de enviar');
        return; //Interrompe a execução
    }
  
  //2. validação do formato do e-mail usando expressão regular (Regex)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)){
     alert('Por favor, insira um endereço de e-mail válido (exemplo: usuario@88gmail.com) ');
     return; // Interrompe a execução
  }

  /*================================================
     SIMULAÇÃO DE ENVIO BEM-SUCEDIDO
    ================================================*/
 // Se passar por todas as validaçoes exibe o alerta de sucesso
    alert('Mensagem enviada com sucesso! (Simulação de envio concluida)');

// Limpa todos os campos do formulario para a proxima interaçao
contactForm.reset();
  });
  
  