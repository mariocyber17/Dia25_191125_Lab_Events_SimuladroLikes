const form = document.getElementById('form-publicacion');
const inputTitulo = document.getElementById('input-titulo');
const inputDescripcion = document.getElementById('input-descripcion');
const inputImagen = document.getElementById('input-imagen');
const feed = document.getElementById('feed');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const titulo = inputTitulo.value.trim();
  const descripcion = inputDescripcion.value.trim();
  const archivo = inputImagen.files[0];

  // Validación simple
  if (!titulo || !descripcion) {
    alert("Título y descripción son obligatorios");
    return;
  }

  // Crear card
  const card = document.createElement("article");
  card.className = "card";

  // Imagen (usar placeholder si no suben una)
  const img = document.createElement("img");
  if (archivo) {
    img.src = URL.createObjectURL(archivo); // previsualización
    img.alt = titulo;
  } else {
    img.src = "https://via.placeholder.com/600x400?text=Sin+imagen";
    img.alt = "sin imagen";
  }

  const body = document.createElement("div");
  body.className = "body";
  const h3 = document.createElement("h3");
  h3.textContent = titulo;

  const p = document.createElement("p");
  p.textContent = descripcion;

  body.appendChild(h3);
  body.appendChild(p);

  const likeBtn = document.createElement("button");
  likeBtn.className = "like-btn";
  likeBtn.textContent = "❤️ 0";

  likeBtn.addEventListener("click", function () {
  let partes = likeBtn.textContent.split(" ");
  let contador = parseInt(partes[1]);

  // Siempre suma, nunca resta
  contador++;

  likeBtn.textContent = `❤️ ${contador}`;
});


  body.appendChild(likeBtn);

  card.appendChild(img);
  card.appendChild(body);

  // Agrega la card al inicio del feed
  feed.prepend(card);

  // Reset del formulario
  form.reset();
});
