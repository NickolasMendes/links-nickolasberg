// Botões "Compartilhar" e "Copiar link". Sem JavaScript, a página funciona igual (só não mostra esses dois).
(function () {
  var url = "https://nickolasberg.pages.dev/";
  var caixa = document.querySelector(".compartilhar");
  var aviso = document.querySelector(".aviso");
  if (!caixa || !aviso) return;

  function avisar(texto) {
    aviso.textContent = texto;
    clearTimeout(avisar.t);
    avisar.t = setTimeout(function () { aviso.textContent = ""; }, 3000);
  }

  function copiar() {
    if (!navigator.clipboard) { avisar("Não deu pra copiar aqui. O link é " + url); return; }
    navigator.clipboard.writeText(url).then(
      function () { avisar("Link copiado"); },
      function () { avisar("Não deu pra copiar aqui. O link é " + url); }
    );
  }

  caixa.addEventListener("click", function (e) {
    var botao = e.target.closest("button");
    if (!botao) return;
    if (botao.dataset.acao === "copiar") return copiar();
    if (navigator.share) {
      navigator.share({ title: "Nickolas Berg | Desenvolvedor", url: url }).catch(function (err) {
        if (err && err.name !== "AbortError") copiar();
      });
    } else {
      copiar();
    }
  });

  caixa.hidden = false;
})();
