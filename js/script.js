  function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
  
    sidebar.classList.toggle('hidden');
  
    if (menuToggle) {
      if (sidebar.classList.contains('hidden')) {
        menuToggle.style.transform = 'rotate(0deg)';
      } else {
        menuToggle.style.transform = 'rotate(90deg)';
      }
    }
  }
  
  function carregarProjeto(url) {
    // Projetos que devem abrir em página completa (fora do iframe)
    const fullPageProjects = ['Calendario', 'Horarios'];
    
    // Verifica se o projeto deve abrir em página completa
    const shouldOpenFullPage = fullPageProjects.some(project => url.includes(project));
    
    if (shouldOpenFullPage) {
      // Abre em página completa/nova aba
      window.location.href = url;
    } else {
      // Abre dentro do iframe
      const iframe = document.getElementById('projeto-frame');
      const placeholder = document.getElementById('placeholder-text');
    
      iframe.src = url;
      iframe.style.display = 'block';
      placeholder.style.display = 'none';
      sidebar.classList.add('hidden');
    }
  }
  
  function selecionarProjeto(nomeProjeto) {
    // Essa função ainda existe para caso você queira usar também,
    // mas para carregar páginas o ideal agora é usar `carregarProjeto(url)`.
  }
  
  function toggleFolder(element) {
    const content = element.nextElementSibling;
    element.classList.toggle('open');
    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  }

  function voltarInicio() {
    const iframe = document.getElementById('projeto-frame');
    const placeholder = document.getElementById('placeholder-text');
    iframe.src = "";
    iframe.style.display = "none";
    placeholder.style.display = "block";
  }

  function novoProjeto() {
    const nomeProjeto = prompt("Digite o nome do novo projeto:");
    if (nomeProjeto) {
      const novoItem = document.createElement('div');
      novoItem.className = 'project-item';
      novoItem.innerText = nomeProjeto;
      novoItem.onclick = function() {
        alert('Página para "' + nomeProjeto + '" ainda não criada.');
      };
      document.querySelector('.project-list').appendChild(novoItem);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const iframe = document.getElementById('projeto-frame');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');

    if (iframe && iframe.getAttribute('src') === 'projetos/00_Testes/index.html') {
      sidebar.classList.add('hidden');
      mainContent.style.padding = '0';
    }
  });