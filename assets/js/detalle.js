const ciudades= [
    {
        id:1,
        nombre: "Nueva York",
        img: "assets/img/central_park.png", 
        icono: '<i class="bi bi-snow3"></i>',
        temperatura: "30°F",
        estado: "nevando",
        mensaje: "En la nieve, practica gratitud por el calor de tu hogar y corazón.",
        humedad: "20%",
        viento: "25 km/h"
     },



    {
        id:2,
        nombre: "Tokio",
        img: "assets/img/tokio.jpeg", 
        icono: '<i class="bi bi-cloud-drizzle"></i>',
        temperatura: "14°F",
        estado: "lluvia suave",
        mensaje: "Momento perfecto para respiración consciente y dejar que tus preocupaciones se disuelvan con cada gota.",
        humedad: "18%",
        viento: "15 km/h"
     },



    {
        id:3,
        nombre: "Buenos Aires",
        img: "assets/img/buenos_aires.jpeg", 
        icono: '<i class="bi bi-brightness-high"></i>',
        temperatura: "28°C",
        estado: "soleado",
        mensaje: "Energía vibrante para conectar con tu confianza interior y brillar como el sol.",
        humedad: "40%",
        viento: "10 km/h"
     },



    {
        id:4,
        nombre: "Madrid",
        img: "assets/img/madrid.png", 
        icono: '<i class="bi bi-brightness-high"></i>',
        temperatura: "32°C",
        estado: "soleado intenso",
        mensaje: "El sol recarga energía.Camina 25 minutos al aire libre sin auriculares para conectar.",
        humedad: "15%",
        viento: "10 km/h"
     },

    {
        id:5,
        nombre: "Londres",
        img: "assets/img/londres.png", 
        icono: '<i class="bi bi-cloud-fill"></i>',
        temperatura: "12°C",
        estado: "nublado",
        mensaje: "Días grises piden calor interno.Chocolate caliente más diario de gratitud.",
        humedad: "30%",
        viento: "22 km/h"
     },

      {
        id:6,
        nombre: "Río de Janeiro",
        img: "assets/img/rio_de_janeiro.png", 
        icono: '<i class="bi bi-brightness-high"></i>',
        temperatura: "34°C",
        estado: "soleado",
        mensaje: "Luz, mar y energía.Permite que el sol de Río te recuerde que mereces disfrutar, jugar y cuidad de tu bienestar interior.",
        humedad: "40%",
        viento: "10 km/h"
     },

       {
        id:7,
        nombre: "Ciudad de México",
        img: "assets/img/ciudad_de_mexico.png", 
        icono: '<i class="bi bi-cloud-fog-fill"></i>',
        temperatura: "16°C",
        estado: "neblina",
        mensaje: "La neblina te invita a ir más despacio.Aún si afuera todo se ve borroso, puedes respirar profundo y hacer claridad dentro de ti, paso a paso.",
        humedad: "15%",
        viento: "12 km/h"
     },

       {
        id:8,
        nombre: "Sídney",
        img: "assets/img/sidney.png", 
        icono: '<i class="bi bi-sunrise"></i>',
        temperatura: "26°C",
        estado: "soleado",
        mensaje: "El sol de Sidney sale sobre el puerto, recordándote; cada día cura tu corazón.",
        humedad: "30%",
        viento: "18 km/h"
     },

     {
        id:9,
        nombre: "Santiago",
        img: "assets/img/santiago.png", 
        icono: '<i class="bi bi-cloud-sun"></i>',
        temperatura: "27°C",
        estado: "mayormente despejado",
        mensaje: "Este día es una invitación a la calma interior, así como el cielo se libera de nubes, puedes aprovechar esta luz para aclarar tus pensamientos, soltar preocupaciones y enfocarte en lo que hoy sí depende de ti.",
        humedad: "28%",
        viento: "18 km/h"
     },

       {
        id:10,
        nombre: "Paris",
        img: "assets/img/paris.jpeg", 
        icono: '<i class="bi bi-cloud-sun"></i>',
        temperatura: "18°C",
        estado: "mayormente despejado",
        mensaje: "Acepta tus propios cambios. Hay belleza y fortaleza en la calma.Mantente firme, como esta icónica torre, mientras abrazas el ciclo de renovación en tu vida emocional.",
        humedad: "15%",
        viento: "17 km/h"
     },

      {
        id:11,
        nombre: "Bogotá",
        img: "assets/img/bogota.jpeg", 
        icono: '<i class="bi bi-cloud-hail-fill"></i>',
        temperatura: "10°C",
        estado: "granizo acompañado de lluvia",
        mensaje: "Al igual que una tormenta, el granizo es temporal.La clave no es evitar que caiga, sino tener la certeza de que pasará.Abrígate, busca refugio y mantente firme.Después de la granizada siempre regresa la calma.",
        humedad: "10%",
        viento: "25 km/h"
     },
     
      {
        id:12,
        nombre: "Lima",
        img: "assets/img/lima.jpeg", 
        icono: '<i class="bi bi-brightness-high"></i>',
        temperatura: "28°C",
        estado: "soleado",
        mensaje: "Permítete fluir, no luches contra la ola de la tristeza o el estrés, obsérvala, respira y confía en que, inevitablemente, la calma regresará.",
        humedad: "25%",
        viento: "18 km/h"
     },

    ];

    const pronosticoSemanal = [
        { dia : "lunes", temp: "27°F", estado: "nevado intenso" },
        { dia : "martes", temp: "26°F", estado: "nieve ligera" },
        { dia : "miércoles", temp: "30°F", estado: "parcialmente nublado" },
        { dia : "jueves", temp: "22°F", estado: "soleado, muy frío" },
        { dia : "viernes", temp: "24°F", estado: "lluvia helada" },
        { dia : "sábado", temp: "20°F", estado: "nublado, frío" },
        { dia : "domingo", temp: "27°F", estado: "despejado" },

    ];

    function mostrarDetalle() {
        const contenedor= document.getElementById('detalle-ciudad');

        const idGuardado = localStorage.getItem('ciudadSeleccionada');
        if (!idGuardado) {
            contenedor.innerHTML = `
            <div class="alert alert-warning">
            No se encontró nunguna ciudad seleccionada.
            <a href="index.html" class="alert-link">Volver al inicio</a>
            </div>
        `;
        return
        }
    

     const ciudad = ciudades.find(c => c.id=== Number(idGuardado));
     if (!ciudad) {
        contenedor.innerHTML = `
        <div class="alert alert-danger">
        La ciudad seleccionada no existe.
        <a href="index.html" class="alert-link">Volver al inicio</a>
        </div>
    `;
    return
    }

    let html = `
        <div class="row g-4 align-items-center">
            <div class="col-md-5">
                <div class="card shadow-lg border-0">
                    <img src="${ciudad.img}" class="card-img-top" alt="${ciudad.nombre}">
                    <div class="card-body text-center">
                        <div class="display-3 mb-3 text-primary">${ciudad.icono}
                    </div>
                    <h1 class="h2 fw-bold mb-2">${ciudad.nombre}</h1>
                    <p class="display-6 fw-bold text-primary mb-2">${ciudad.temperatura}</p>
                    <span class="badge bg-info mb-3">${ciudad.estado}</span>
                    <p class="card-text fs-5">${ciudad.mensaje}</p>
                </div>
            </div>
        </div>

        <div class="col-md-7">
            <h2 class="h4 fw-bold mb-3">Clima actual</h2>
            <ul class="list-group mb-4">
                <li class="list-group-item d-flex justify-content-between">
                    <span>Temperatura</span>
                    <span class="fw-bold">${ciudad.temperatura}</span>
                </li>
                <li class="list-group-item d-flex justify-content-between">
                    <span>Humedad</span>
                    <span class="fw-bold">${ciudad.humedad}</span>
                </li>
                <li class="list-group-item d-flex justify-content-between">
                    <span>Viento</span>
                    <span class="fw-bold">${ciudad.viento}</span>
                </li>
            </ul>

            <h2 class="h4 fw-bold mb-3">Pronóstico de la semana</h2>
            <div class="row row-cols-1 row-cols-sm-2 g-3">
    `; 
    
    pronosticoSemanal.forEach(dia => {
        html += `
            <div class="col">
                <div class="card h-100 border-0 shadow-sm">
                    <div class="card-body text-center">
                        <h3 class="h6 fw-bold mb-1">${dia.dia}</h3>
                        <p class="mb-1">${dia.temp}</p>
                        <span class="badge bg-secondary">${dia.estado}</span>
                    </div>
                </div>        
            </div>
        `; 
    });

        html += `
                </div>

                <a href="index.html" class="btn btn-outline-primary mt-4">
                    <i class="bi bi-arrow-left me-2"></i>Volver al inicio</a>
                    </div>
                </div>
            `;

            contenedor.innerHTML = html;
    }

    document.addEventListener('DOMContentLoaded', mostrarDetalle);


    
        


    