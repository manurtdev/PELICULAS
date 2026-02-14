//Variables globales
let usuarios = {
    admin : "admin123",
    usuario : "123456",
    demo : "demo123"
};

let usuarioActual = null;
let peliculasGlobales = [];

//Inicializacion de funciones 
document.addEventListener("DOMContentLoaded", ()=>{
    inicializarApp(); //cargar aplicacion
    eventos();//cargar eventos
});


function inicializarApp(){
    //Cargar usuarios registrados en el Local Storage 
    cargarUsuariosRegistrados();

    //Verificar si hay un usuario loggeado
    let userLogged = localStorage.getItem("usuarioLogueado");
    if (userLogged){
        usuarioActual = JSON.parse(userLogged);
        mostrarmainContent();
    }
};

function cargarUsuariosRegistrados(){
    //Obtener usuarios del local storage y agregarlo a la variable local de usuarios
    let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados"));
    if(usuariosRegistrados){
        Object.assign(usuarios, usuariosRegistrados);
    }
}



//Eventos del usuario
function eventos(){
    //Boton lOGIN
    document.querySelector("#form-login").addEventListener("submit", login);
    //Boton LOGOUT
    document.querySelector("#btnSalir").addEventListener("click", logOut);
    //Boton registrar
    document.querySelector("#form-registrar").addEventListener("submit", registrarse);
}

function login(e){
    e.preventDefault();
    let user = document.querySelector("#inputUser").value;
    let password = document.querySelector("#inputPassword").value;

    if(usuarios[user] && usuarios[user]===password){
        usuarioActual = user;
        localStorage.setItem("usuarioLogueado", JSON.stringify(user));
        mostrarmainContent();
        document.querySelector("#form-login").reset();
    } else{
        alert("El usuario y la contraseña no son válidos");
    }
}

function mostrarmainContent(){
    //Insertar nombre de usuario en el Span
    document.querySelector(".usuarioLogueado").textContent = usuarioActual;

    document.querySelector("#loginSection").style.display = "none";
    document.querySelector("#btnEntrar").style.display = "none";
    document.querySelector("#btnSalir").style.display = "block";
    document.querySelector("#mainContent").style.display = "block";

    //Cargar peliculas
    cargarPeliculas();

}

function mostrarLogin(){
    document.querySelector("#loginSection").style.display = "flex";
    document.querySelector("#btnEntrar").style.display = "block";
    document.querySelector("#btnSalir").style.display = "none";
    document.querySelector("#mainContent").style.display = "none";
}

function logOut(){
    let confirmar =  confirm("¿Deseas cerrar sesión?");
    if(confirmar){
        usuarioActual = null;
        localStorage.removeItem("usuarioLogueado");
        mostrarLogin();
        document.querySelector("#form-login").reset();
    }
}

function registrarse (e){
    e.preventDefault();
    let nombre = document.querySelector("#inputNombre").value.trim();
    let email = document.querySelector("#inputEmail").value.trim();
    let usuario = document.querySelector("#inputUserReg").value.trim();
    let password = document.querySelector("#inputPasswordReg").value.trim();
    let confirmPassword = document.querySelector("#inputConfirmPassword").value.trim();

    //VALIDACIONES
    if (nombre && email && usuario && password && confirmPassword){
        //Para que no repitan los usuarios
        if(usuarios[usuario]){
            alert("El usuario ya existe.")
            return;
        }

        usuarios[usuario] = password; //agregar usuario a la lista

        //Guardan el LocalStorage
        let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {}
        usuariosRegistrados[usuario] = password;
        localStorage.setItem("usuariosRegistrados", JSON.stringify(usuariosRegistrados));

        //Creado con éxito
        alert("Usuario " +usuario+ " registrado con éxito.")

        //Limpiar formulario
        document.querySelector("#form-registrar").reset();
        document.querySelector("#login-tab").click();

        

    }else{
        alert("Todos los campos son obligatorios")
    }


    //Minimo contraseña
    if(usuario.lenght<5){
        alert("El usuario debe contener mínimo 6 carácteres.")
        return;
    }
    //Mínimo contraseña
    if(password.lenght<6){
        alert("La contraseña debe contener mínimo 5 carácteres")
        return;
    }
    //Contraseña y confirmación
    if(password !== confirmPassword){
        alert("Las contraseñas no coinciden.")
        return;
    }
}

//---------------------------------------------------------------------

//FUNCIONES PARA EL GRID DE PELICULAS
function cargarDatos(){
    let peliculasEjemplo = [
        {
            id: 1,
            titulo: "Avatar",
            genero: "Ciencia ficción",
            director: "James Cameron",
            fecha: 2009,
            calificacion: 8.1,
            descripcion: "Jake Sully viaja a la luna Pandora para participar en un programa científico que le permite controlar un cuerpo híbrido de los nativos azules llamados Na'vi, infiltrándose para robar un mineral valioso, pero termina enamorándose de una Na'vi y decide unirse a ellos para defender su hogar de la explotación humana. ",
            imagen: "https://static.wikia.nocookie.net/james-camerons-avatar/images/a/a7/Caratula_de_Avatar.png/revision/latest?cb=20150218032222&path-prefix=es"
          },

           {
            id: 2,
            titulo: "Forrest Gump",
            genero: "Comedia",
            director: "Robert Zemeckis",
            fecha: 1994,
            calificacion: 8.8,
            descripcion: "A temprana edad, se considera que Forrest tiene un coeficiente intelectual inferior al promedio, de 75. Tiene un carácter entrañable y muestra devoción por sus seres queridos y sus deberes, rasgos de carácter que lo llevan a muchas situaciones que cambian la vida. ",
            imagen: "https://public-website-assets.paramountpictures.com/paramount2025/s3fs-public/styles/poster_medium/public/forrestgump_2019update_en_800x1200.jpg?itok=wqyuMS2H"
          },

           {
            id: 3,
            titulo: "The Intouchables",
            genero: "Drama",
            director: "Olivier Nakache y Éric Toledano.",
            fecha: 2011,
            calificacion: 8.5,
            descripcion: "Narra la inesperada amistad entre Philippe, un aristócrata tetrapléjico, y Driss, un joven inmigrante recién salido de la cárcel contratado como su asistente. A pesar de provenir de mundos opuestos, forjan un vínculo sólido que transforma sus vidas, superando barreras sociales, prejuicios y la discapacidad física con humor y humanidad.  ",
            imagen: "https://fr.web.img4.acsta.net/c_310_420/img/bb/32/bb329562d3c57e325dcb4ba23425c3e3.jpg"
          }
    ]

    //Guardar en el local storage
    localStorage.setItem("peliculas", JSON.stringify(peliculasEjemplo))
}

//  Cargar peliculas de ejemplo
function cargarPeliculas(){
    let peliculas = localStorage.getItem("peliculas");
    peliculasGlobales = peliculas ? JSON.parse(peliculas) : [];

    //Mostrar las peliculas en el grid
    renderizarGrid(peliculasGlobales);
}

//Renderizar peliculas\
function renderizarGrid(pelis){
    let grid = document.querySelector("#gridPeliculas");
    let sinResultados = document.querySelector("#sinResultados");

    if(pelis.lenght === 0){
        grid.innerHTML = "";
        sinResultados.style.display = "block"
        return;
    }

    sinResultados.style.display = "none";
    grid.innerHTML = pelis.map(p => 
        `<div class="col-md-6 col-lg-4 col-xl-3">
            <div class="movie-card">
                <img src="${p.imagen}" class="movie-image" onerror="this.src='https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png'"> 
                <div class="movie-content"> 
                    <h5 class="movie-tittle">${p.titulo}</h5>
                    <span class="movie-genero">${p.genero}</span>
                    <div class="movie-meta">${p.fecha} - ${p.director}</div>
                    <div class="movie-rating">${p.calificacion}/10</div>
                    <div class="movie-descripcion">${p.descripcion}</div>
                    <div class="movie-actions">
                        <button class="btn btn-info" onclick="verDetalles(${p.id})">Ver detalles</button>
                        <button class="btn btn-warning" onclick="EditarPelicula(${p.id})">Editar</button>
                        <button class="btn btn-danger" onclick="eliminarPelicula(${p.id})">Eliminar</button>


                    </div>
                </div>
            </div>
        </div>    
        `
        ).join("")


}
