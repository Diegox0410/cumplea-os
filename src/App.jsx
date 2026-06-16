import { useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import "./App.css";

const gatos = [
  "/10.png",
  "/11.png",
  "/12.png",
  "/13.png",
  "/14.png",
  "/15.png",
  "/16.png",
  "/17.png",
  "/18.png",
  "/19.png",
];

const frases = [
  "😹 Muy lento",
  "🙀 ¿Eso fue un intento?",
  "🐱 Casi me atrapas",
  "😼 Sigue intentando",
  "🍕 Necesitas más práctica",
  "😹 ¿Ya te cansaste?",
  "🙈 Estoy aquí",
  "😏 Demasiado mayor para esto",
  "🎂 Vamos, tú puedes",
  "🐾 Intenta otra vez"
];

export default function App() {

  const [pantalla, setPantalla] = useState(1);
  const [clicks, setClicks] = useState(0);

  const [gatoActual, setGatoActual] =
    useState(gatos[0]);

  const [mensaje, setMensaje] =
    useState(frases[0]);

  const [posicion, setPosicion] =
    useState({
      top: "40%",
      left: "40%",
    });

  const [tamano, setTamano] =
    useState(180);

  const audioRef = useRef(null);

  const moverGato = () => {

    const nuevaImagen =
      gatos[Math.floor(
        Math.random() * gatos.length
      )];

    const nuevaFrase =
      frases[Math.floor(
        Math.random() * frases.length
      )];

    const top =
      Math.random() * 75 + 5;

    const left =
      Math.random() * 75 + 5;

    setPosicion({
      top: `${top}%`,
      left: `${left}%`,
    });

    if (clicks >= 7) {
      setTamano(
        Math.floor(
          Math.random() * 120 + 90
        )
      );
    }

    setGatoActual(nuevaImagen);
    setMensaje(nuevaFrase);
  };

  const atraparGato = () => {

    setClicks((prev) => prev + 1);

    moverGato();
  };

  const gatoFalso = () => {

    const mensajes = [
      "🙀 Ese no soy yo",
      "😹 Sigue buscando",
      "🍕 Casi",
      "😼 Te engañé"
    ];

    alert(
      mensajes[
        Math.floor(
          Math.random() *
          mensajes.length
        )
      ]
    );
  };

  useEffect(() => {

    if (clicks >= 10) {

      setPantalla(6);

      setTimeout(() => {

        if (audioRef.current) {

          audioRef.current.play()
            .catch(() => {});
        }

      }, 500);
    }

  }, [clicks]);

  const activarAudio = () => {

    if (audioRef.current) {

      audioRef.current.play();
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setPantalla(2);
  };

  return (

    <div className="container">

      <audio
        ref={audioRef}
        src="/Cumpleaños.mp3"
      />

      <div className="card">

        {pantalla === 1 && (
          <>
            <h1>
              📨 Tienes un mensaje especial
            </h1>

            <button
              className="arcade-btn"
              onClick={activarAudio}
            >
              🎁 Abrir mensaje
            </button>
          </>
        )}

        {pantalla === 2 && (
          <>
            <img
              src={gatoActual}
              className="gato"
            />

            <h1>
              ¿Seguro que quieres verlo?
            </h1>

            <button
              className="arcade-btn"
              onClick={() => setPantalla(3)}
            >
              Claro que sí
            </button>
          </>
        )}

        {pantalla === 3 && (
          <>
            <img
              src={gatoActual}
              className="gato"
            />

            <h1>
              Primero debes superar una prueba...
            </h1>

            <button
              className="arcade-btn"
              onClick={() => setPantalla(4)}
            >
              Acepto el reto
            </button>
          </>
        )}

        {pantalla === 4 && (
          <>
            <img
              src={gatoActual}
              className="gato"
            />

            <h1>
              Atrapa al gato 10 veces
            </h1>

            <button
              className="arcade-btn"
              onClick={() => setPantalla(5)}
            >
              Empezar
            </button>
          </>
        )}

        {pantalla === 5 && (
          <>
            <h1>
              😼 Atrápame si puedes
            </h1>

            <h2>
              {clicks}/10
            </h2>

            <p>{mensaje}</p>

            <div className="zona-gato">

              <img
                src={gatoActual}
                className="gato-movil"
                style={{
                  top: posicion.top,
                  left: posicion.left,
                  width: `${tamano}px`,
                }}
                onMouseEnter={moverGato}
                onClick={atraparGato}
              />

              {clicks >= 7 && (
                <>
                  <img
                    src="/11.png"
                    className="gato-falso"
                    onClick={gatoFalso}
                    style={{
                      top:"15%",
                      left:"15%"
                    }}
                  />

                  <img
                    src="/15.png"
                    className="gato-falso"
                    onClick={gatoFalso}
                    style={{
                      top:"60%",
                      left:"20%"
                    }}
                  />

                  <img
                    src="/18.png"
                    className="gato-falso"
                    onClick={gatoFalso}
                    style={{
                      top:"30%",
                      left:"75%"
                    }}
                  />
                </>
              )}

            </div>
          </>
        )}

        {pantalla === 6 && (
          <>
            <Confetti />

            <h1>
              🎂 FELIZ CUMPLEAÑOS 🎂
            </h1>

            <div className="mensaje-final">
              Espero que este día esté lleno
              de alegría, sonrisas, momentos
              inolvidables y muchas metas
              cumplidas.
            </div>

            <div className="mensaje-final">
              Gracias por ser una persona tan
              especial ❤️
            </div>

            <audio
              controls
              autoPlay
              src="/Cumpleaños.mp3"
            />

            <div className="lluvia">
              {gatos.map((g, i) => (
                <img
                  key={i}
                  src={g}
                  className="mini-gato"
                />
              ))}
            </div>
          </>
        )}

      </div>

    </div>
  );
}