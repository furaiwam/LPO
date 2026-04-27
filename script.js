function setQuery(valor) {
  document.getElementById("query").value = valor;
}

function mostrar(texto, esError = false) {
  const box = document.getElementById("resultado");
  box.className = esError ? "error" : "ok";
  box.innerHTML = texto;
}

function mostrarPasosDemo() {
  mostrar(
    "Paso 1: buscando progenitor<br>" +
      "Paso 2: unificacion X=juan<br>" +
      "Resultado: true"
  );
}

function ejecutar() {
  const codigo = document.getElementById("codigo").value;
  const queryRaw = document.getElementById("query").value.trim();

  if (!queryRaw) {
    mostrar("Escribe una consulta Prolog.", true);
    return;
  }

  const query = queryRaw.endsWith(".") ? queryRaw : `${queryRaw}.`;
  const session = pl.create(1000);

  mostrar("Ejecutando consulta...");

  session.consult(codigo, {
    success: function () {
      session.query(query, {
        success: function () {
          session.answer(function (answer) {
            if (answer === false) {
              mostrar("Resultado: false", true);
              return;
            }

            if (answer === null) {
              mostrar("Sin mas respuestas.");
              return;
            }

            if (pl.type.is_error(answer)) {
              mostrar(`Error: ${answer.args[0].value}`, true);
              return;
            }

            const formatted = session.format_answer(answer);
            mostrar(`Resultado: ${formatted}`);
          });
        },
        error: function (err) {
          mostrar(`Error en la consulta: ${err}`, true);
        }
      });
    },
    error: function (err) {
      mostrar(`Error en la base de conocimiento: ${err}`, true);
    }
  });
}
