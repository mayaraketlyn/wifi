<script>
const planoScroll = document.getElementById('planoScroll');
let scrollInterval;

// Função para rolar automaticamente
function startAutoScroll() {
  scrollInterval = setInterval(() => {
    // Se chegar no final, volta pro começo
    if (planoScroll.scrollLeft + planoScroll.clientWidth >= planoScroll.scrollWidth) {
      planoScroll.scrollLeft = 0;
    } else {
      planoScroll.scrollLeft += 1; // velocidade do scroll
    }
  }, 20); // intervalo em ms
}

// Para quando o mouse estiver sobre o container
planoScroll.addEventListener('mouseenter', () => {
  clearInterval(scrollInterval);
});

// Retoma quando o mouse sai
planoScroll.addEventListener('mouseleave', () => {
  startAutoScroll();
});

// Inicia ao carregar
startAutoScroll();
</script>
