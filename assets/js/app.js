const ciudades= [
    {
        id:1,
        nombre: "Nueva York",
        img: "assets/img/central_park.png", 
        icono: '<i class="bi bi-snow3"></i>',
        temperatura: "30°F",
        estado: "nevando",
        mensaje: "En la nieve, practica gratitud por el calor de tu hogar y corazón.",
     },



    {
        id:2,
        nombre: "Tokio",
        img: "assets/img/tokio.jpeg", 
        icono: '<i class="bi bi-cloud-drizzle"></i>',
        temperatura: "14°F",
        estado: "lluvia suave",
        mensaje: "Momento perfecto para respiración consciente y dejar que tus preocupaciones se disuelvan con cada gota.",
     },



    {
        id:3,
        nombre: "Buenos Aires",
        img: "assets/img/buenos_aires.jpeg", 
        icono: '<i class="bi bi-brightness-high"></i>',
        temperatura: "28°C",
        estado: "soleado",
        mensaje: "Energía vibrante para conectar con tu confianza interior y brillar como el sol.",
     },



    {
        id:4,
        nombre: "Madrid",
        img: "assets/img/madrid.png", 
        icono: '<i class="bi bi-brightness-high"></i>',
        temperatura: "32°C",
        estado: "soleado intenso",
        mensaje: "El sol recarga energía.Camina 25 minutos al aire libre sin auriculares para conectar.",
     },

    {
        id:5,
        nombre: "Londres",
        img: "assets/img/londres.png", 
        icono: '<i class="bi bi-cloud-fill"></i>',
        temperatura: "12°C",
        estado: "nublado",
        mensaje: "Días grises piden calor interno.Chocolate caliente más diario de gratitud.",
     },

      {
        id:6,
        nombre: "Río de Janeiro",
        img: "assets/img/rio_de_janeiro.png", 
        icono: '<i class="bi bi-brightness-high"></i>',
        temperatura: "34°C",
        estado: "soleado",
        mensaje: "Luz, mar y energía.Permite que el sol de Río te recuerde que mereces disfrutar, jugar y cuidad de tu bienestar interior.",
     },

       {
        id:7,
        nombre: "Ciudad de México",
        img: "assets/img/ciudad_de_mexico.png", 
        icono: '<i class="bi bi-cloud-fog-fill"></i>',
        temperatura: "16°C",
        estado: "neblina",
        mensaje: "La neblina te invita a ir más despacio.Aún si afuera todo se ve borroso, puedes respirar profundo y hacer claridad dentro de ti, paso a paso.",
     },

       {
        id:8,
        nombre: "Sídney",
        img: "assets/img/sidney.png", 
        icono: '<i class="bi bi-sunrise"></i>',
        temperatura: "26°C",
        estado: "soleado",
        mensaje: "El sol de Sidney sale sobre el puerto, recordándote; cada día cura tu corazón.",
     },

     {
        id:9,
        nombre: "Santiago",
        img: "assets/img/santiago.png", 
        icono: '<i class="bi bi-cloud-sun"></i>',
        temperatura: "27°C",
        estado: "mayormente despejado",
        mensaje: "Este día es una invitación a la calma interior, así como el cielo se libera de nubes, puedes aprovechar esta luz para aclarar tus pensamientos, soltar preocupaciones y enfocarte en lo que hoy sí depende de ti.",
     },

       {
        id:10,
        nombre: "Paris",
        img: "assets/img/paris.jpeg", 
        icono: '<i class="bi bi-cloud-sun"></i>',
        temperatura: "18°C",
        estado: "mayormente despejado",
        mensaje: "Acepta tus propios cambios. Hay belleza y fortaleza en la calma.Mantente firme, como esta icónica torre, mientras abrazas el ciclo de renovación en tu vida emocional.",
     },

      {
        id:11,
        nombre: "Bogotá",
        img: "assets/img/bogota.jpeg", 
        icono: '<i class="bi bi-cloud-hail-fill"></i>',
        temperatura: "10°C",
        estado: "granizo acompañado de lluvia",
        mensaje: "Al igual que una tormenta, el granizo es temporal.La clave no es evitar que caiga, sino tener la certeza de que pasará.Abrígate, busca refugio y mantente firme.Después de la granizada siempre regresa la calma.",
     },
     
      {
        id:12,
        nombre: "Lima",
        img: "assets/img/lima.jpeg", 
        icono: '<i class="bi bi-brightness-high"></i>',
        temperatura: "28°C",
        estado: "soleado",
        mensaje: "Permítete fluir, no luches contra la ola de la tristeza o el estrés, obsérvala, respira y confía en que, inevitablemente, la calma regresará.",
     },

    ];

    function toggleFlip(event) {
        const cardElement = event.currentTarget.querySelector('.weather-card')
        cardElement.classList.toggle('flipped');

}
    function crearTarjetas(){

        const grilla = document.getElementById('grilla-emociones');
        let htmlContent = '';

        ciudades.forEach(ciudad => {
         htmlContent += `
        <article class="col tarjeta-clickable" data-ciudad="${ciudad.id}">
            <div class="card h-100 weather-card cursor-pointer" data-ciudad="${ciudad.id}">
            <img src="${ciudad.img}" class="card-img-top" alt="${ciudad.nombre}">
            <div class="card-body p-4 text-center">
            <div class="display-3 mb-3">${ciudad.icono}</div>
            <h2 class="fs-2 fw-bold mb-2">${ciudad.nombre}</h2>
            <p class="display-6 fw-bold text-primary mb-2">${ciudad.temperatura}</p>
            <span class="badge bg-info mb-3">${ciudad.estado}</span>
            <p class="card-text fs-5">${ciudad.mensaje}</p>
        </div>
    </div>
</article>
        `;
    });

    grilla.innerHTML = htmlContent;
    const tarjetas = document.querySelectorAll('.tarjeta-clickable');
    tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener('click', toggleFlip);

    });
}

    document.addEventListener('DOMContentLoaded',crearTarjetas);

    document.addEventListener('click', (e) => {
        const card = e.target.closest('.weather-card');
        if (!card) return;

        const ciudadId = card.dataset.ciudad;
        localStorage.setItem('ciudadSeleccionada', ciudadId);
        window.location.href = 'detalle.html';
    });


    

