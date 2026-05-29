history.scrollRestoration = "manual";

function getKey(key){
  return `album_copa_2026_${key}`;
}

const bandeiras = {

  "África do Sul":"🇿🇦",
  "Alemanha":"🇩🇪",
  "Argélia":"🇩🇿",
  "Arábia Saudita":"🇸🇦",
  "Argentina":"🇦🇷",
  "Austrália":"🇦🇺",
  "Áustria":"🇦🇹",
  "Bélgica":"🇧🇪",
  "Bósnia e Herzegovina":"🇧🇦",
  "Brasil":"🇧🇷",
  "Cabo Verde":"🇨🇻",
  "Canadá":"🇨🇦",
  "Catar":"🇶🇦",
  "Colômbia":"🇨🇴",
  "Costa do Marfim":"🇨🇮",
  "Croácia":"🇭🇷",
  "Curaçau":"🇨🇼",
  "Egito":"🇪🇬",
  "Equador":"🇪🇨",
  "Escócia":"🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  "Espanha":"🇪🇸",
  "Estados Unidos":"🇺🇸",
  "França":"🇫🇷",
  "Gana":"🇬🇭",
  "Haiti":"🇭🇹",
  "Holanda":"🇳🇱",
  "Inglaterra":"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  "Iraque":"🇮🇶",
  "Japão":"🇯🇵",
  "Jordânia":"🇯🇴",
  "Marrocos":"🇲🇦",
  "México":"🇲🇽",
  "Noruega":"🇳🇴",
  "Nova Zelândia":"🇳🇿",
  "Panamá":"🇵🇦",
  "Paraguai":"🇵🇾",
  "Portugal":"🇵🇹",
  "RD do Congo":"🇨🇩",
  "República da Coreia":"🇰🇷",
  "RI do Irã":"🇮🇷",
  "Senegal":"🇸🇳",
  "Suécia":"🇸🇪",
  "Suíça":"🇨🇭",
  "Tchéquia":"🇨🇿",
  "Tunísia":"🇹🇳",
  "Turquia":"🇹🇷",
  "Uruguai":"🇺🇾",
  "Uzbequistão":"🇺🇿"

};

const siglas = {

  "África do Sul":"SOU",
  "Alemanha":"GER",
  "Argélia":"ALG",
  "Arábia Saudita":"KSA",
  "Argentina":"ARG",
  "Austrália":"AUS",
  "Áustria":"AUT",
  "Bélgica":"BEL",
  "Bósnia e Herzegovina":"BIH",
  "Brasil":"BRA",
  "Cabo Verde":"CPV",
  "Canadá":"CAN",
  "Catar":"QAT",
  "Colômbia":"COL",
  "Costa do Marfim":"CIV",
  "Croácia":"CRO",
  "Curaçau":"CUW",
  "Egito":"EGY",
  "Equador":"ECU",
  "Escócia":"SCO",
  "Espanha":"ESP",
  "Estados Unidos":"USA",
  "França":"FRA",
  "Gana":"GHA",
  "Haiti":"HAI",
  "Holanda":"NED",
  "Inglaterra":"ENG",
  "Iraque":"IRQ",
  "Japão":"JPN",
  "Jordânia":"JOR",
  "Marrocos":"MAR",
  "México":"MEX",
  "Noruega":"NOR",
  "Nova Zelândia":"NZL",
  "Panamá":"PAN",
  "Paraguai":"PAR",
  "Portugal":"POR",
  "RD do Congo":"COD",
  "República da Coreia":"KOR",
  "RI do Irã":"IRN",
  "Senegal":"SEN",
  "Suécia":"SWE",
  "Suíça":"SUI",
  "Tchéquia":"CZE",
  "Tunísia":"TUN",
  "Turquia":"TUR",
  "Uruguai":"URU",
  "Uzbequistão":"UZB"

};

const selecoes = Object.keys(siglas)
.sort((a,b)=>a.localeCompare(b));

const FCW = [
  "FWC 00",
  ...Array.from(
    {length:18},
    (_,i)=>`FWC ${String(i+1).padStart(2,'0')}`
  )
];

const COCA = Array.from(
  {length:14},
  (_,i)=>`COCA ${i+1}`
);

let atual = "";

const menu =
  document.getElementById("menu");

function gerar(sigla){

  return Array.from(
    {length:20},
    (_,i)=>`${sigla} ${i+1}`
  );

}

function totalCards(){

  return (
    selecoes.length * 20
    + FCW.length
    + COCA.length
  );

}

function totalMarcados(){

  let total = 0;

  selecoes.forEach(sel=>{

    gerar(siglas[sel]).forEach(card=>{

      const key =
        getKey(sel+"-"+card);

      if(
        localStorage.getItem(key)==="true"
      ){
        total++;
      }

    });

  });

  FCW.forEach(card=>{

    const key =
      getKey("FCW-"+card);

    if(
      localStorage.getItem(key)==="true"
    ){
      total++;
    }

  });

  COCA.forEach(card=>{

    const key =
      getKey("COCA-"+card);

    if(
      localStorage.getItem(key)==="true"
    ){
      total++;
    }

  });

  return total;

}

function atualizarBarraGlobal(){

  const total =
    totalCards();

  const marcados =
    totalMarcados();

  const porcentagem =
    (marcados / total) * 100;

  document.getElementById("globalBar")
  .style.width = porcentagem + "%";

  document.getElementById("globalText")
  .innerText =
    `${marcados} / ${total}`;

}

function atualizarBarraSelecao(
  total,
  marcados
){

  const porcentagem =
    (marcados / total) * 100;

  document.getElementById("teamBar")
  .style.width =
    porcentagem + "%";

  document.getElementById("teamText")
  .innerText =
    `${marcados} / ${total}`;

}

function init(){

  selecoes.forEach(sel=>{

    const b =
      document.createElement("button");

    b.className = "btn";

    b.innerText =
      bandeiras[sel]
      + " "
      + sel;

    b.onclick = ()=>abrir(sel);

    menu.appendChild(b);

  });

  atualizarBarraGlobal();

}

init();

function abrir(nome){

  atual = nome;

  history.pushState(
    {pagina:"album"},
    ""
  );

  document.getElementById("menuPage")
  .classList.remove("active");

  document.getElementById("albumPage")
  .classList.add("active");

  document.getElementById("titulo")
  .innerText =

    nome==="FCW"
    ? "⭐ FWC Special"

    : nome==="COCA"
    ? "🥤 Coca Cola Pack"

    : bandeiras[nome]
      + " "
      + nome;

  window.scrollTo(0,0);

  render();

}

window.onpopstate = ()=>{

  if(
    document.getElementById("albumPage")
    .classList.contains("active")
  ){

    voltar();

  }

};

function voltar(){

  document.getElementById("menuPage")
  .classList.add("active");

  document.getElementById("albumPage")
  .classList.remove("active");

  window.scrollTo(0,0);

}

function render(){

  let dados;

  if(atual==="FCW"){

    dados = FCW;

  }else if(atual==="COCA"){

    dados = COCA;

  }else{

    dados = gerar(siglas[atual]);

  }

  const tbody =
    document.getElementById("tabela");

  tbody.innerHTML = "";

  let marcados = 0;

  dados.forEach(item=>{

    const tr =
      document.createElement("tr");

    const td1 =
      document.createElement("td");

    let label = item;

    if(
      atual!=="FCW"
      &&
      atual!=="COCA"
    ){

      label =
        siglas[atual]
        + " "
        + item.split(" ")[1];

    }

    td1.innerText = label;

    const td2 =
      document.createElement("td");

    const cb =
      document.createElement("input");

    cb.type = "checkbox";

    const key =
      getKey(atual+"-"+item);

    cb.checked =
      localStorage.getItem(key)==="true";

    if(cb.checked){

      tr.classList.add("checked");
      marcados++;

    }

    function marcar(){

      cb.checked = true;

      localStorage.setItem(
        key,
        true
      );

      tr.classList.add("checked");

    }

    function desmarcar(){

      const confirmar = confirm(
        "Tem certeza que quer desmarcar essa figurinha?"
      );

      if(!confirmar){
        return;
      }

      cb.checked = false;

      localStorage.setItem(
        key,
        false
      );

      tr.classList.remove("checked");

    }

    td2.onclick = ()=>{

      if(cb.checked){

        desmarcar();

      }else{

        marcar();

      }

      atualizarBarraGlobal();
      render();

    };

    cb.onclick = (e)=>{

      e.stopPropagation();

      if(cb.checked){

        marcar();

      }else{

        desmarcar();

      }

      atualizarBarraGlobal();
      render();

    };

    td2.appendChild(cb);

    tr.appendChild(td1);
    tr.appendChild(td2);

    tbody.appendChild(tr);

  });

  atualizarBarraSelecao(
    dados.length,
    marcados
  );

}