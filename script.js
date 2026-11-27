const modoTeste = true;
const velocidadeTempo = 5;
const horarioInicial = 15;
const minutoInicial = 50;
const inicioTeste = Date.now();

function obterHorario() {
    if (modoTeste) {
        let segundos = (Date.now() - inicioTeste) / 1000;
        let totalMinutos = horarioInicial * 60 +
                           minutoInicial +
                           segundos * velocidadeTempo;

        let hora = Math.floor(totalMinutos / 60) % 24;
        let minutos = Math.floor(totalMinutos) % 60;

        return { hora, minutos };
    }

    const agora = new Date();

    return {
        hora: agora.getHours(),
        minutos: agora.getMinutes()
    };
}

function atualizarCeu() { 
    const { hora, minutos } = obterHorario();
    const horaDecimal = hora + (minutos / 60);
    const cenario = document.querySelector(".cenario");
    const ceu = document.querySelector(".ceu");
    const estrelas = document.querySelector(".estrelas");
    const ceuTransicao = document.querySelector(".ceu-transicao");
    const sol = document.querySelector(".sol");
    const lua = document.querySelector(".lua");
    if (cenario && estrelas && (hora >= 18 || hora < 6)) {
    const estrela = document.createElement("div");
          estrela.classList.add("estrela");
         if (ceu) {
          estrela.style.left = ceu.offsetWidth * Math.random() + "px";
         }
         if (ceu) { 
         estrela.style.top = ceu.offsetHeight * Math.random() + "px";
         } 
             estrelas.appendChild(estrela);
         
    }

    if (ceu) {
        if (hora >= 6 && hora < 12) {
            ceu.style.background =
                "linear-gradient(#6dd5fa,#2980b9)";
        }
        else if (hora >= 12 && hora < 16) {
            ceu.style.background =
                "linear-gradient(#56ccf2,#2f80ed)";
        }
        else if (hora >= 18 && hora < 24) {
            ceu.style.background =
                "linear-gradient(#ff9966,#2c3e50)";
        }
        else {
            ceu.style.background =
                "linear-gradient(#000428,#004e92)";
        }
    }

    if (ceuTransicao) {
        if (hora >= 18 && hora < 24) {
            ceuTransicao.style.opacity = (horaDecimal - 18) / 6;
        }
        else {
            ceuTransicao.style.opacity = "0";
        }
    }
    if (sol) {
        /* sol aparece */
        if (hora >= 6 && hora < 18) {
            sol.style.left = ((horaDecimal - 6) * 8) + "%";
            sol.style.top = (150 - Math.sin((horaDecimal - 6) * Math.PI / 12) * 100) + "px";
            sol.style.opacity = "1";
        }
        else {
            sol.style.opacity = "0";
        }
    }
if (lua) {

    let horaLua;

    if (hora >= 18) {
        horaLua = horaDecimal - 18;
    }
    else {
        horaLua = horaDecimal + 6;
    }

    if (hora >= 18 || hora < 6) {
        lua.style.left = (horaLua * 8) + "%";
        lua.style.top = (150 - Math.sin(horaLua * Math.PI / 12) * 100) + "px";
        lua.style.opacity = "1"
    }
    else {
        lua.style.opacity = "0";
    }
    setTimeout(atualizarCeu, 1000);
}
    let horamanha;
    let horatarde;
    let horanoite;
    let horamadrugada;
    let opacity;
    let clareamento;
    let corceu;

    if (hora >= 6 && hora < 12) {
        horamanha = horaDecimal - 6;
        clareamento = (horaDecimal - 6) / 6;       
        if (ceuTransicao) {
            ceuTransicao.style.opacity = clareamento;
        }
        let red = 80 + (86 - 80) * clareamento;
        let green = 150 + (204 - 150) * clareamento;
        let blue = 190 + (242 - 190) * clareamento;
        corceu = `linear-gradient(to bottom, #56ccf2 0%, rgb(${red}, ${green}, ${blue}) -10%, #2f80ed 55%)`;
        if (ceu) {
            ceu.style.background = corceu;
        }
    }
if (horaDecimal >= 12 && horaDecimal < 18) {
    if (horaDecimal >= 12 && horaDecimal < 16) {
        horatarde = horaDecimal - 12;
        opacity = horaDecimal - 16;
        clareamento = Math.max(0, Math.min (1,(horaDecimal - 12) / 4));
        if (ceuTransicao) {
        ceuTransicao.style.opacity = opacity;
        }
        let red = 86 + (239 - 86) * clareamento;
        let green = 204 + (175 - 204) * clareamento;
        let blue = 242 + (130 - 242) * clareamento;
        corceu = `linear-gradient(to bottom, #56ccf2 0%, rgb(${red}, ${green}, ${blue}) 45%, #ffc27a 100%)`;
        if (ceu) {
            ceu.style.background = corceu;
        }
    }
    if (horaDecimal >= 16 && horaDecimal < 17) {
        clareamento = Math.pow(horaDecimal - 16,1.5);

        let red = 86 + (220 - 86) * clareamento;
        let green = 204 + (175 - 204) * clareamento;
        let blue = 242 + (150 - 242) * clareamento;
        corceu = `linear-gradient(to bottom, rgb(${red}, ${green}, ${blue})0% ,#f6b36b 45%, #f6b36b 100%)`;

        if (ceu) {ceu.style.background = corceu;}
    }
    if (horaDecimal >= 17 && horaDecimal < 18) {

        let progessoNoite = Math.max(0, Math.min(1, horaDecimal - 17 ));
        progessoNoite = Math.pow(progessoNoite, 1.5);

        let red = 239 + (38 - 239) * progessoNoite;
        let green = 163 + (100 - 163) * progessoNoite;
        let blue = 107 + (81 - 107) * progessoNoite;

        corceu = `linear-gradient(to bottom,rgb(${red}, ${green}, ${blue}) 0% , #d99b70 60%, #F6B36B 75%)`;
        
        if (ceu) {ceu.style.background = corceu;}
    }
}
    if (hora >= 18 && hora < 24) {
        horanoite = horaDecimal - 18;
        clareamento = (horaDecimal - 18) / 6;
        opacity = 1 - clareamento;
        if (ceuTransicao) {
            ceuTransicao.style.opacity = opacity;
        }
        let red = 0 * (1 - clareamento);
        let green = 4;
        let blue = 40;

        corceu = `linear-gradient(to bottom, #000428 -10%, #004e92 10%, rgb(${red}, ${green}, ${blue}) 55%)`;
        
        if (ceu) {
            ceu.style.background = corceu;
        }
    }
    if (hora >= 0 && hora < 6) {
        horamadrugada = horaDecimal ;
        clareamento = Math.max(0, Math.min(1, (horaDecimal - 4 )/ 2));
        opacity = 1 - clareamento;
    if (ceuTransicao) {  
    ceuTransicao.style.opacity = opacity;
    }
        let progressolaranja = Math.max(0, Math.min(1, (horaDecimal - 4)));
        let progressoamanha = Math.max(0, Math.min(1, horaDecimal - 5));

        let red = 0 + (255 - 0) * progressolaranja;
        let green = 4 + (153 - 4) * progressolaranja;
        let blue = 40 + (107 - 40) * progressolaranja;
        
        red = red + (86 - red) * progressoamanha;
        green = green + (204 - green) * progressoamanha;
        blue = blue + (242 - blue) * progressoamanha;

        corceu = `linear-gradient(to bottom, #000428 -10%, #004e92 10%, rgb(${red}, ${green}, ${blue}) 55%)`;
        console.log("Hora:", horaDecimal, "Laranja:", progressolaranja, "RGB:", red, green, blue);
        if (ceu) {
            ceu.style.background = corceu;
        }
    }
    else {
        horamadrugada = horaDecimal
    }

const botao = document.getElementById("entra");

if (botao) {
    botao.addEventListener("click", function () {
        window.location.href = "home.html";
    });
}
}
atualizarCeu();