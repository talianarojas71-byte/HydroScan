 let recognition;
let isLoading = false;


  const knowledgeBase = {
  "Hola": "Hola! Soy el asistente de hydroscan. ¿En que puedo ayudarte hoy?",
  "hola": "Hola! Soy el asistente de hydroscan. ¿En que puedo ayudarte hoy?",
  "buenas": "Hola! Soy el asistente de hydroscan. ¿En que puedo ayudarte hoy?",
  "hay alguien ahi?": "Hola! Soy el asistente de HYDROSCAN. Estoy aquí para ayudarte a entender cómo funciona nuestro sistema de monitoreo de calidad del agua. ¿En qué puedo ayudarte hoy?",
  "que es hydroscan?": "HYDROSCAN es un sistema portátil diseñado para monitorear la calidad del agua en tiempo real. Utiliza sensores de pH, turbidez y conductividad para analizar el agua y determinar si es segura para el consumo humano. La información recolectada se muestra de manera clara en una aplicación móvil y en una página web para que cualquier persona pueda interpretarla fácilmente.",
  "para que sirve el sensor de pH?": "El sensor de pH mide el nivel de acidez o alcalinidad del agua. Este parámetro es crucial porque un pH muy alto o muy bajo puede indicar contaminación o condiciones que hacen que el agua no sea segura para beber. Lo ideal para el consumo humano es que el pH esté entre 6.5 y 8.5.",
  "para que sirve el sensor de turbidez?": "El sensor de turbidez detecta cuántas partículas hay en suspensión en el agua. A mayor turbidez, menos clara está el agua, lo cual puede indicar presencia de contaminantes como tierra, microorganismos o residuos orgánicos. Un agua muy turbia puede ser perjudicial para la salud.",
  "para que sirve el sensor de conductividad?": "Este sensor mide la capacidad del agua para conducir electricidad, lo cual está relacionado con la cantidad de sales disueltas o contaminantes iónicos. Una conductividad muy alta puede indicar presencia de minerales o sustancias químicas que podrían hacer que el agua no sea segura para beber.",
  "como se envian los datos?": "Los datos recolectados por los sensores se envían desde la placa ESP32 directamente a una hoja de cálculo de Google Sheets. Esto se hace a través de un formulario de Google Forms, aprovechando la conectividad WiFi del ESP32 para que el proceso sea automático y en tiempo real.",
  "como se visualizan los datos?": "Los datos se muestran tanto en una página web como en una aplicación móvil desarrollada con MIT App Inventor. Allí las personas pueden ver los valores de los sensores, gráficos interactivos y alertas si el agua no es apta para el consumo humano.",
  "quienes son los creadores del proyecto?": "Las creadoras del proyecto HYDROSCAN son Taliana Rojas Suárez y Sofía Jaramillo Ospina, dos estudiantes comprometidas con el bienestar de las comunidades y el acceso a tecnologías accesibles para evaluar la calidad del agua.",
  "quienes son las integrantes?": "Las integrantes del proyecto HYDROSCAN son Taliana Rojas Suárez y Sofía Jaramillo Ospina, quienes desarrollaron la idea, diseñaron el sistema, y lo implementaron con el objetivo de brindar una solución práctica para monitorear el agua.",
  "quien hizo el proyecto?": "El proyecto fue realizado por Taliana Rojas Suárez y Sofía Jaramillo Ospina, quienes trabajaron en todas las etapas del diseño, desarrollo e implementación de HYDROSCAN.",
  "quienes trabajaron en Hydroscan?": "El proyecto fue llevado a cabo por Taliana Rojas Suárez y Sofía Jaramillo Ospina, encargadas de la programación, conexión de sensores, diseño de la app y del sitio web.",
  "que hace la aplicacion movil?": "La aplicación móvil de HYDROSCAN recibe los datos directamente desde Google Sheets y analiza si el agua es apta para el consumo humano. Además, presenta gráficos con los valores de los sensores, alertas en caso de contaminación y una interfaz sencilla para cualquier usuario.",
  "como clasifica la calidad del agua?": "El sistema clasifica la calidad del agua según los valores de pH, turbidez y conductividad. El agua puede ser clara (apta), turbia (precaución) o sucia (no apta), lo que permite tomar decisiones informadas sobre su uso.",
  "para quien esta dirigido el proyecto?": "HYDROSCAN está dirigido principalmente a personas que viven en zonas rurales o con acceso limitado a análisis profesionales de agua, aunque puede ser usado por cualquier persona interesada en conocer la calidad del agua que consume.",
  "como ayuda este proyecto a la comunidad?": "HYDROSCAN ayuda a la comunidad permitiendo que cualquier persona pueda saber si el agua que consume es segura. Así se previenen enfermedades causadas por el agua contaminada y se fomenta el cuidado de la salud pública.",
  "que tecnologia se utiliza en el proyecto?": "El proyecto usa una placa ESP32 con conectividad WiFi, sensores de pH, turbidez y conductividad, además de herramientas como Google Forms, Google Sheets, MIT App Inventor y HTML para la página web.",
  "el proyecto funciona en tiempo real?": "Sí, HYDROSCAN permite visualizar los datos de calidad del agua en tiempo real, tanto en la aplicación móvil como en el sitio web. Esto es posible gracias a la conexión WiFi del ESP32 que transmite los datos en el momento en que se detectan.",
  "se puede adaptar el proyecto a otras zonas?": "Sí, HYDROSCAN es fácilmente adaptable. Puede instalarse en distintas fuentes de agua y configurarse según las necesidades de la comunidad, sin requerir equipos costosos o conocimientos avanzados.",
  "que pasa si el agua no es apta?": "Si los valores de los sensores indican que el agua no es apta, la app lanza una alerta clara que informa a los usuarios del riesgo. En ese caso, se recomienda no consumir el agua y buscar alternativas como hervirla o usar otro suministro.",
  "como se alimenta el sistema?": "El sistema puede alimentarse mediante corriente eléctrica convencional o usando una batería recargable, lo que permite llevarlo a zonas donde no hay acceso a energía de forma constante.",
  "que materiales se usaron?": "Para el prototipo se utilizaron sensores de pH, turbidez y conductividad, cables, una protoboard, una placa ESP32, resistencias, y otros componentes electrónicos básicos. También se implementaron herramientas digitales como MIT App Inventor y Google Sheets.",
  "que es el ESP32?": "El ESP32 es un microcontrolador de bajo costo con conectividad WiFi y Bluetooth, ideal para proyectos de Internet de las Cosas (IoT). En HYDROSCAN se usa para recoger datos de los sensores y enviarlos en tiempo real a la nube.",
  "que es la turbidez?": "La turbidez es una medida de cuán clara o sucia está el agua. Se basa en la cantidad de partículas suspendidas, como barro, microorganismos u otros residuos que afectan la transparencia del agua.",
  "por que es importante medir el pH?": "Porque el pH del agua nos indica si esta es ácida, neutra o alcalina. Valores muy altos o bajos pueden ser tóxicos para el cuerpo humano y también afectan la presencia de microorganismos peligrosos o útiles en el agua.",
  "como se si el agua es apta?": "El agua se considera apta si el pH está entre 6.5 y 8.5, la turbidez es baja (agua clara) y la conductividad se encuentra en un rango seguro. Cuando uno o más de estos parámetros están fuera de rango, la app clasifica el agua como no apta.",
  "que significa agua turbia?": "Significa que el agua tiene muchas partículas suspendidas, como sedimentos, microorganismos o contaminantes. No siempre indica que sea peligrosa, pero sí requiere precaución y análisis adicional.",
  "que hace el proyecto?": "HYDROSCAN monitorea en tiempo real la calidad del agua usando sensores, y muestra los resultados en una app y una página web para ayudar a saber si el agua es segura para beber.",
  "cual es la mision?": "La misión de HYDROSCAN es brindar una herramienta tecnológica accesible, confiable y educativa que permita monitorear la calidad del agua y proteger la salud de las personas.",
  "cual es la vision?": "La visión del proyecto es convertirse en una solución reconocida a nivel nacional para facilitar el monitoreo del agua potable en tiempo real, especialmente en zonas vulnerables.",
  "de que trata?": "HYDROSCAN es un sistema portátil que analiza el agua mediante sensores y muestra los resultados a través de una aplicación móvil y una página web. Ayuda a saber si el agua es potable o no.",
  "por que es importante medir la calidad del agua?": "Porque el agua contaminada puede causar enfermedades como diarrea, infecciones o incluso problemas crónicos. Medir su calidad ayuda a prevenir riesgos y garantiza el acceso a agua segura.",
  "que sensores usa el proyecto?": "El sistema usa sensores de pH para medir acidez, de turbidez para claridad del agua, y de conductividad para saber cuántas sales u iones disueltos contiene el agua.",
  "cual es el objetivo principal del proyecto?": "Detectar de forma rápida, accesible y en tiempo real si el agua es apta para el consumo humano, usando tecnología de bajo costo y fácil uso.",
  "que hacer si el agua no es apta?": "Lo recomendable es no consumirla, buscar otra fuente o tratarla mediante hervido, filtrado o desinfección antes de utilizarla para beber o cocinar.",
  "en que se diferencia HYDROSCAN de otros proyectos?": "HYDROSCAN se destaca por integrar sensores físicos, conectividad a la nube, una app móvil intuitiva y una página web informativa, todo en un solo sistema portátil y fácil de usar.",
  "se puede usar hydroscan en zonas rurales?": "Sí, HYDROSCAN fue pensado para zonas rurales donde no se cuenta con laboratorios ni acceso constante a análisis profesionales del agua. Su portabilidad lo hace ideal para esas condiciones.",
  "que pasa si no hay internet?": "Si no hay conexión, el sistema puede almacenar temporalmente los datos y enviarlos automáticamente cuando se restablezca el acceso a internet.",
  "que materiales usa el prototipo?": "El prototipo incluye una placa ESP32, sensores de calidad del agua, cables, una protoboard, batería y componentes electrónicos básicos. También usa herramientas como MIT App Inventor y Google Sheets para visualización.",
  "que futuro tiene este proyecto?": "HYDROSCAN tiene el potencial de escalar a nivel nacional como solución para escuelas, zonas rurales o veredas, ofreciendo una forma práctica y confiable de saber si el agua es potable."

};

function cleanText(text) {
  return text.replace(/[*_`]/g, '').replace(/(<([^>]+)>)/ig, '');
}

function handleFAQ(question) {
  document.getElementById('userInput').value = question;
  generateResponse();
}

function startSpeechRecognition() {
  if ('webkitSpeechRecognition' in window) {
    recognition = new webkitSpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.onresult = function (event) {
      document.getElementById('userInput').value = event.results[0][0].transcript;
      generateResponse();
    };
    recognition.start();
    recognition.onend = () => recognition.start();
  } else {
    alert('Reconocimiento de voz no soportado en este navegador.');
  }
}

function speak(text) {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    speechSynthesis.speak(utterance);
  }
}

function generateResponse() {
  if (isLoading) return;
  isLoading = true;

  const userInput = document.getElementById('userInput').value.trim().toLowerCase();
  const responseDiv = document.getElementById('responseDiv');

  if (!userInput) {
    responseDiv.textContent = "Por favor, ingresa una pregunta.";
    isLoading = false;
    return;
  }

  const responseText = knowledgeBase[userInput];
  if (responseText) {
    responseDiv.textContent = responseText;
    speak(responseText);
    isLoading = false;
  } else {
    fetch('response.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: userInput })
    })
      .then(response => response.json())
      .then(data => {
        isLoading = false;
        if (data.error) {
          responseDiv.textContent = `Error: ${data.error}`;
        } else {
          const cleanedText = cleanText(data.text);
          responseDiv.textContent = cleanedText;
          speak(cleanedText);
        }
      })
      .catch(() => {
        isLoading = false;
        responseDiv.textContent = "Lo siento, no pude procesar tu solicitud.";
      });
  }
}