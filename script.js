const modoTeste = true;
const velocidadeTempo = 5;
const horarioInicial = 23;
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

        if (hora >= 0 && hora < 6) {
        horamadrugada = horaDecimal ;
        let progressoamanha = Math.max(0, Math.min(1, (horaDecimal - 5) / 1));
        clareamento = progressoamanha;
        opacity = 1 - clareamento;

        if (ceuTransicao) {
            ceuTransicao.style.opacity = opacity;
        }
        let red = 0 + (86 - 0) * progressoamanha;
        let green = 4 + (204 - 4) * progressoamanha;
        let blue = 40 + (242 - 40) * progressoamanha;

        let redBaixo = 0 + (86 - 0) * progressoamanha;
        let greenBaixo = 20 + (204 - 20) * progressoamanha;
        let blueBaixo = 60 + (242 - 60) * progressoamanha;

        let redMeio = 0 + (86 - 0) * progressoamanha;
        let greenMeio = 30 + (190 - 30) * progressoamanha;
        let blueMeio = 70 + (220 - 70) * progressoamanha;

        let redHorizonte = 0 + (245 - 0) * progressoamanha;
        let greenHorizonte = 4 + (180 - 4) * progressoamanha;
        let blueHorizonte = 40 + (155 - 40) * progressoamanha;

        corceu = `linear-gradient(to bottom, 
        rgb(${red}, ${green}, ${blue}) 0%,
        rgb(${redBaixo}, ${greenBaixo}, ${blueBaixo}) 45%,
        rgb(${redMeio}, ${greenMeio}, ${blueMeio}) 60%,
        rgb(${redHorizonte}, ${greenHorizonte}, ${blueHorizonte}) 75%)`;
        
        console.log("Hora:", horaDecimal, "Laranja:", progressoamanha, "RGB:", red, green, blue);
        if (ceu) {
            ceu.style.background = corceu;
        }
    }
    else {
        horamadrugada = horaDecimal
    }

    if (hora >= 6 && hora < 12) {
        horamanha = horaDecimal - 6;
        clareamento = (horaDecimal - 6) / 6;       
        if (ceuTransicao) {
            ceuTransicao.style.opacity = clareamento;
        }
        let red = 86 + (80 - 86) * clareamento;
        let green = 204 + (250 - 204) * clareamento;
        let blue = 242 + (190 - 242) * clareamento;

        let redbaixo = 245;
        let greenbaixo = 205;
        let bluebaixo = 195;

        let redMeio = 255;
        let greenMeio = 205;
        let blueMeio = 185;

        let redHorizonte = 255;
        let greenHorizonte = 205;
        let blueHorizonte = 185;

        corceu = `linear-gradient(to bottom, rgb(${red}, ${green}, ${blue}) -10%, #56ccf2 0%, #2f80ed 55%)`;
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
        clareamento = horaDecimal - 16;
        
        
        let red = 86 + (47 - 86) * clareamento;
        let green = 204 + (128 - 204) * clareamento;
        let blue = 242 + (237 - 242) * clareamento;

        let redMeio = 239;
        let greenMeio = 175 + (163 - 175) * clareamento
        let blueMeio = 130 + (107 - 130) * clareamento

        let redBaixo = 255 + (217 - 255) * clareamento
        let greenBaixo = 194 + (155 - 194) * clareamento
        let blueBaixo = 122 + (112 - 122) * clareamento

        let redHorizonte = 255 + (246 - 255) * clareamento
        let greenHorizonte = 194 + (179 - 194) * clareamento
        let blueHorizonte = 122 + (107 - 122) * clareamento

        corceu = `linear-gradient(to bottom, 
        rgb(${red}, ${green}, ${blue}) 0%,
        rgb(${redBaixo}, ${greenBaixo}, ${blueBaixo}) 45%, 
        rgb(${redMeio}, ${greenMeio}, ${blueMeio}) 60%,
        rgb(${redHorizonte}, ${greenHorizonte}, ${blueHorizonte}) 75%)`;

        if (ceu) {ceu.style.background = corceu;}
    }
    if (horaDecimal >= 17 && horaDecimal < 18) {

        let progessoNoite = Math.max(0, Math.min(1, horaDecimal - 17 ));
        progessoNoite = Math.pow(progessoNoite, 1.5);

        let red = 47 + (20 - 47) * progessoNoite;
        let green = 128 + (55 - 128) * progessoNoite;
        let blue = 237 + (110 - 237) * progessoNoite;

        let redMeio = 239 + (110 - 239) * progessoNoite;
        let greenMeio = 163 + (65 - 163) * progessoNoite;
        let blueMeio = 107 + (100 - 107) * progessoNoite;

        let redBaixo = 217 +(90 - 217) * progessoNoite;
        let greenBaixo = 155 +(65 - 155) * progessoNoite;
        let blueBaixo = 112 +(100 - 112) * progessoNoite;

        let redHorizonte = 246 + (130 - 246) * progessoNoite;
        let greenHorizonte = 179 + (85 - 179) * progessoNoite;
        let blueHorizonte = 107 + (100 - 107) * progessoNoite;

        corceu = `linear-gradient(to bottom,
         rgb(${red}, ${green}, ${blue}) 0%, 
         rgb(${redBaixo}, ${greenBaixo}, ${blueBaixo}) 45%,
         rgb(${redMeio}, ${greenMeio}, ${blueMeio}) 60%,
         rgb(${redHorizonte}, ${greenHorizonte}, ${blueHorizonte}) 75%)`;
        
        if (ceu) {ceu.style.background = corceu;}
    }
}
        if (horaDecimal >= 18 && horaDecimal < 18.5) {
        
        let progressoCrepusculo = (horaDecimal - 18) / 0.5;
        progressoCrepusculo = Math.max(0, Math.min(1, progressoCrepusculo));
        progressoCrepusculo = Math.pow(progressoCrepusculo, 1.5)

        let red = 20 + (0 - 20) * progressoCrepusculo;
        let green = 55 + (4 - 55) * progressoCrepusculo;
        let blue = 110 + (40 - 110) * progressoCrepusculo;

        let redMeio = 110 + (0 - 110) * progressoCrepusculo;
        let greenMeio = 65 + (4 - 65) * progressoCrepusculo;
        let blueMeio = 100 + (40 - 100) * progressoCrepusculo;

        let redBaixo = 90 + (0 - 90) * progressoCrepusculo;
        let greenBaixo = 65 + (4 - 65) * progressoCrepusculo;
        let blueBaixo = 100 + (40 - 100) * progressoCrepusculo;

        let redHorizonte = 130 + (15 - 130) * progressoCrepusculo;
        let greenHorizonte = 85 + (20 - 85) * progressoCrepusculo;
        let blueHorizonte = 100 + (45 - 100) * progressoCrepusculo;

        corceu = `linear-gradient(to bottom,
        rgb(${red}, ${green}, ${blue}) 0%,
        rgb(${redBaixo}, ${greenBaixo}, ${blueBaixo}) 45%,
        rgb(${redMeio}, ${greenMeio}, ${blueMeio}) 60%,
        rgb(${redHorizonte}, ${greenHorizonte}, ${blueHorizonte}) 75%)`;
        
        if(ceu)
            ceu.style.background = corceu
        }

        if (horaDecimal >= 18.5 && horaDecimal < 24) {
        horanoite = horaDecimal - 18.5;
        clareamento = (horaDecimal - 18.5) / 6;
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

const botao = document.getElementById("entra");

if (botao) {
    botao.addEventListener("click", function () {
        window.location.href = "home.html";
    });
}
}
atualizarCeu();