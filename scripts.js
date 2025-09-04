let body = document.querySelector("body");
let tenis = document.querySelector(".nike1");

function mudarVisual(cor, imagem) {
  console.log(cor, imagem);

  tenis.classList.add("troca-efeito");

  body.style.backgroundColor = cor;

  setTimeout(() => {
    tenis.src = imagem;
    tenis.classList.remove("troca-efeito");
  }, 500);
}
