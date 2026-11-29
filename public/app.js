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

// QR code em tela cheia. Fecha no X, no Esc, no botão voltar do celular ou arrastando pra qualquer lado.
(function () {
  var abrir = document.querySelector("[data-acao=ampliar]");
  var tela = document.querySelector(".qr-tela");
  if (!abrir || !tela || typeof tela.showModal !== "function") return;

  var codigo = tela.querySelector(".qr-tela-codigo");
  var qr = abrir.querySelector(".qr-svg").cloneNode(true);
  qr.querySelector("path").setAttribute("stroke", "#000");
  codigo.appendChild(qr);

  abrir.disabled = false;
  abrir.querySelector(".qr-dica").textContent = "Toque para ampliar";

  abrir.addEventListener("click", function () {
    tela.showModal();
    history.pushState({ qr: true }, "");
  });

  // Ao fechar por X, Esc ou arraste, tira a entrada do histórico criada na abertura
  tela.addEventListener("close", function () {
    if (history.state && history.state.qr) history.back();
    abrir.focus();
  });

  // Botão voltar do celular
  window.addEventListener("popstate", function () {
    if (tela.open) tela.close();
  });

  tela.querySelector(".qr-fechar").addEventListener("click", function () { tela.close(); });

  // Arrastar pra fechar
  var inicio = null;
  var LIMITE = 90;

  tela.addEventListener("pointerdown", function (e) {
    if (e.target.closest(".qr-fechar")) return;
    inicio = { x: e.clientX, y: e.clientY };
    tela.classList.add("arrastando");
    tela.setPointerCapture(e.pointerId);
  });

  tela.addEventListener("pointermove", function (e) {
    if (!inicio) return;
    var dx = e.clientX - inicio.x, dy = e.clientY - inicio.y;
    var dist = Math.hypot(dx, dy);
    tela.style.transform = "translate(" + dx + "px," + dy + "px)";
    tela.style.opacity = String(Math.max(.4, 1 - dist / 400));
  });

  function soltar(e) {
    if (!inicio) return;
    var dist = Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y);
    inicio = null;
    tela.classList.remove("arrastando");
    tela.style.transform = "";
    tela.style.opacity = "";
    if (dist > LIMITE) tela.close();
  }
  tela.addEventListener("pointerup", soltar);
  tela.addEventListener("pointercancel", soltar);
})();
