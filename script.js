const btnCargarUsuarios = document.querySelector("#btn--cargarUsuarios");
const loader = document.querySelector("#loader--container");
const buscador = document.querySelector("#buscadorUser");
const contenedor = document.querySelector(".contenedor");

let USERS = [];
let cargado = false;

buscador.addEventListener("input", (e) => {
  if (USERS.length === 0) return;
  const texto = e.target.value.toLowerCase().trim();
  if (texto === "") {
    renderUsuarios(USERS);
    return;
  }

  const filtrados = USERS.filter(user =>
    user.name.toLowerCase().includes(texto)
  );

  renderUsuarios(filtrados);
});

const crearCard = (user) => {
  const card = document.createElement("div");
  card.className = "main--card";

  card.innerHTML = `
    <div class="foto">
      <img src="https://i.pravatar.cc/100?u=${user.email}" />
    </div>
    <p>nombre: ${user.name}</p>
    <p>email: ${user.email}</p>
    <p>ciudad: ${user.address.city}</p>
    <p>empresa: ${user.company.name}</p>

    <div class="extra hidden">
      <p>telefono: ${user.phone}</p>
      <p>website: ${user.website}</p>
    </div>

    <button class="btn--mas">Ver más</button>
  `;

  const btn = card.querySelector(".btn--mas");
  const extra = card.querySelector(".extra");

  btn.addEventListener("click", () => {
    extra.classList.toggle("hidden");

    if (extra.classList.contains("hidden")) {
      btn.textContent = "Ver más";
    } else {
      btn.textContent = "Ver menos";
    }
  });

  return card;
};

async function getUser() {
  if (cargado) return;
  try {
    btnCargarUsuarios.disabled = true;
    loader.style.display = "flex";

    const [response] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      new Promise(resolve => setTimeout(resolve, 1000))
    ]);

    if (!response.ok) {
      throw new Error("Error al consultar la API");
    }

    USERS = await response.json();
    cargado = true;
    renderUsuarios(USERS);

    buscador.value = ""

  } catch (error) {
    console.error(error);
  } finally {
    btnCargarUsuarios.disabled = false;
    loader.style.display = "none";
  }
}

function renderUsuarios(lista) {
  contenedor.innerHTML = "";

  if (lista.length === 0) {
    contenedor.innerHTML = "<p>No hay resultados</p>";
    return;
  }

  lista.forEach(user => {
    const li = document.createElement("li");
    li.appendChild(crearCard(user));
    contenedor.appendChild(li);
  });
}

btnCargarUsuarios.addEventListener('click', getUser)

/*
=====================================================
EXPLICACIONES A LAS PREGUNTAS
=====================================================

¿Qué es una promesa (Promise)?
  Una promesa es un objeto en JavaScript que representa el resultado futuro de una operación asíncrona.

  Puede tener tres estados:
    - pending (pendiente): la operación aún no termina
    - fulfilled (resuelta): la operación terminó correctamente
    - rejected (rechazada): ocurrió un error

  En mi codigo:
    - fetch() devuelve una promesa
    - response.json() también devuelve una promesa
    - Promise.all() maneja múltiples promesas al mismo tiempo

=====================================================

¿Qué hace fetch()?
  fetch() es una función nativa de JavaScript que permite hacer peticiones HTTP a un servidor (API).

  Un ejemplo en mi codigo:
    fetch("https://jsonplaceholder.typicode.com/users")

    - Hace una petición GET a la API
    - Devuelve una promesa que se resuelve con un objeto Response
    - Luego usamos response.json() para convertir la respuesta en datos JSON

=====================================================

¿Cómo se manejan los errores en JavaScript?
  En mi codigo:
    1. try...catch
      - El bloque try ejecuta el código
      - Si ocurre un error, pasa al catch

    2. throw new Error()
      - Se usa para lanzar errores manualmente
      - Por ejemplo:
        if (!response.ok) {
          throw new Error("Error al consultar la API");
        }

    3. catch (error)
      - Captura el error y permite manejarlo
      - Aquí se muestra en consola con console.error()

      4. finally
      - Se ejecuta siempre, haya error o no
      - Se usa para limpiar estados */