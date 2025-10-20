function filterContent() {
    // Obter o valor do input
    var input = document.getElementById("searchInput");
    var filter = input.value.toUpperCase(); // Converter para maiúsculo para comparação case-insensitive
  
    // Obter todos os elementos da lista
    var ul = document.getElementById("itemsList");
    var li = ul.getElementsByTagName("li");
  
    // Iterar sobre os elementos da lista
    for (var i = 0; i < li.length; i++) {
      var textValue = li[i].textContent || li[i].innerText; // Obter o texto do item
  
      // Se o texto contém o valor da pesquisa, mostre o item; caso contrário, oculte-o
      if (textValue.toUpperCase().indexOf(filter) > -1) {
        li[i].style.display = ""; // Torna o elemento visível
      } else {
        li[i].style.display = "none"; // Oculta o elemento
      }
    }
  }