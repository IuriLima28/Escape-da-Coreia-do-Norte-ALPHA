const telainicio = document.getElementById("inicio")
const telajogo = document.getElementById("jogo")
const telaatributos = document.getElementById("atributos")
const telamorte = document.getElementById("telamorte")
const telavitoria = document.getElementById("telavitoria")

const fome = document.getElementById("fome")
const dinheiro = document.getElementById("dinheiro")
const fama = document.getElementById("fama")
const creditos = document.getElementById("creditos")

var amizadeJackieChan = false
var amizadeGeneral = false
var inimigoDoEstado = false
var amizadeMendingo = false

let valorFome = 0
let valorDinheiro = 0
let valorFama = 0
let valorCreditos = 0

function Começar(){
    telainicio.style.display = 'none'
    telajogo.style.display = 'block'
    telaatributos.style.display = 'block'
    alert("Se sua fome chegar a 100 você morre. Para escapar, qualquer um dos outros atributos deve chegar a 100. Boa sorte!")
    atualizarAtributos();
}

function atualizarAtributos() {
    fome.innerText = "Fome: " + valorFome;
    dinheiro.innerText = "Dinheiro: " + valorDinheiro + "₩";
    fama.innerText = "Fama: " + valorFama;
    creditos.innerText = "Creditos Sociais: " + valorCreditos;
    if(valorFome == 100){
        Morrer()
    }
}

function Morrer(){
    telajogo.style.display = 'none'
    telaatributos.style.display = 'none'
    telamorte.style.display = 'block'

fecharOutras()
}

function Vencer(){
    alert("Você fugiu da Coreia do Norte!")
    telajogo.style.display = 'none'
    telaatributos.style.display = 'none'
    telavitoria.style.display = 'block'
    fecharOutras()

}

function fecharOutras(){
    padaria.style.display = 'none'
    rioFedido.style.display = 'none'
    lugarEstatua.style.display = 'none'
    becodomendingo.style.display = 'none'
    suacasa.style.display = 'none'
    palacio.style.display = 'none'


}


// ------------------------------ Lugares: Padoca ---------------------
const padaria = document.getElementById("padaria")
var botaoComprar = document.getElementById("pão")
var botaoAssaltar = document.getElementById("assaltar")
var botaoDançar = document.getElementById("dançar")
var botaoChines = document.getElementById("chines")
var botaoQuadro = document.getElementById("quadro")
var botaoPadaria = document.getElementById("botaoPadaria")


function Padoca() {
    fecharOutras()
    padaria.style.display = 'block'
    valorFome += 5;      
    atualizarAtributos();
    var ditadorMatador = Math.floor(Math.random() * 100) + 1;
    console.log("O numero do ditador é"+ditadorMatador)
    if(ditadorMatador == 1){
        alert("O supremo lider entrou e não foi com sua cara. Você morreu.")
        Morrer()
    }
}

function ComerPao(){
    var paoMofadao = Math.floor(Math.random() * 100) + 1;
    console.log("Pão mofado é"+paoMofadao)
    if (paoMofadao < 10){
        alert("Você pegou uma doença terminal ao comer o pão. Você morreu.")
        Morrer()
    }
    else{
        alert("Você comeu o pão e matou totalmente sua fome!")
        valorFome = 0
    }    atualizarAtributos();
}
    

function Comprar(){
    if (valorDinheiro < 5){
        alert("Você é pobre demais pra comprar um pão, o padeiro riu da sua cara.")
        alert("VAI TRABALHAR!")
    }
    else{
        alert("Você comprou um pão todo mofado, o unico que tem na coreia do norte.")
        ComerPao()

    }
    atualizarAtributos();
}

function Assaltar(){
    var assaltoNoAlto = Math.floor(Math.random() * 100) + 1;
    console.log("O sucesso do assalto é"+assaltoNoAlto)
    if(assaltoNoAlto <= 20){
        alert("Você foi assaltar mas o padeiro estava armado e revidou. Você morreu.")
        Morrer()

    }
    else if(assaltoNoAlto >= 21 && assaltoNoAlto <= 40){
        alert("O padeiro te reconheceu com faciliade e te expulsou.")
        alert("Você foi banido da padaria.")
        padaria.style.display = 'none'
        botaoPadaria.style.display = 'none'
    }
    else if(assaltoNoAlto >= 41 && assaltoNoAlto <= 50){
        alert("Você pegou uma faquinha de pão na rua e exigiu dinheiro pro padeiro!")
        alert("Ele riu da sua cara e te deu uns trocados por dó.")
        valorDinheiro = valorDinheiro + 10
    }
    else if(assaltoNoAlto >= 51 && assaltoNoAlto <= 75){
        alert("Você pegou uma faquinha de pão na rua e exigiu dinheiro pro padeiro!")
        alert("A padaria estava num dia parado, você não conseguiu tanto dinheiro.")
        valorDinheiro = valorDinheiro + 30
    }
    else if(assaltoNoAlto >= 76 && assaltoNoAlto <= 90){
        alert("Você achou uma incrivel katana de samurai na rua e exigiu dinheiro pro padeiro!")
        alert("A padaria estava num dia movimentado, você conseguiu bastante dinheiro!")
        valorDinheiro = valorDinheiro + 50}
    else{
        alert("Antes mesmo de entrar, o supremo lider te viu e achou sua cara engraçada.")
        alert("Ele te deu uns trocados.")
        valorDinheiro = valorDinheiro = 70
    }

    atualizarAtributos();
  
}

function Dançar(){
    var dançarAmar = Math.floor(Math.random() * 100) + 1;
    if(dançarAmar < 10){
        alert("Você dançou com tanta emoção que teve um ataque cardiaco.")
        Morrer()
    }
    else if(dançarAmar >= 11 && dançarAmar <= 55){
        alert("Você dançou muito mal e não chamou atenção. Ainda ficou com fome.")
        valorFome = valorFome + 5
    }
    else if(dançarAmar >= 56 && dançarAmar <= 70){
        alert("Você dançou até que bem, o padeiro te deu um pão por dó.")
        ComerPao()
    }
    else if(dançarAmar >= 71 && dançarAmar <= 85){
        alert("Você dançou de modo talentoso!")
        alert("Gravaram você e postaram no tiktok norte-coreano, você ganhou uma pequena quantidade de fama.")
        alert("Te deram uns trocados pela sua dança.")
        valorFama = valorFama + 5
        valorDinheiro = valorDinheiro + 5
        valorFome = valorFome + 5

    }
    else if(dançarAmar >= 86 && dançarAmar <= 95){
        alert("Você dançou de modo excepcional! Até te deram alguns trocados")
        alert("Gravaram você e postaram no tiktok norte-coreano, o video teve uma boa tração.")
        valorFama = valorFama + 10
        valorDinheiro = valorDinheiro + 5
        valorFome = valorFome + 5

    }
    else{
        alert("Você meteu um breakdance muito louco de modo que a nação nunca viu antes!")
        alert("Gravaram você e postaram no tiktok, o ditador republicou e te fez uma humilde doação.")
        valorFama = valorFama + 20
        valorDinheiro = valorDinheiro + 10
        valorFome = valorFome + 5

    
    }

    atualizarAtributos();

}


function Chines(){
    var chinesBurgues = Math.floor(Math.random() * 100) + 1;
    if(chinesBurgues < 20){
        alert("Você falou pro Jackie Chan que os filmes dele eram horriveis.")
        alert("Ele te deu uma voadora e você morreu.")
        Morrer()
    }
    else if(chinesBurgues >= 20 && chinesBurgues <= 50){
        alert("Você fez uma piada de chines horrivel pro Jackie Chan.")
        alert("Qual o nome do chines que sofreu um corte no dedo?")
        alert("Xai Xangue.")
        alert("Ele te deu um chute nozovo e roubou todo seu dinheiro.")
        valorDinheiro = 0
    }
    else if(chinesBurgues >= 51 && chinesBurgues <= 70){
        alert("Você falou mal do Jaden Smith com ele")
        alert("Ele riu muito e te deu uns trocados")
        valorDinheiro = valorDinheiro + 30
        alert("Você ficou famoso por fazer o Jackie Chan rir!")
        valorFama = valorFama + 10
    }

    else if(chinesBurgues >= 71 && chinesBurgues <= 98){
        alert("Você fez amizade com o Jackie Chan")
        alert("Ele ofertou te ajudar a sair da Coreia do Norte se você ficar famoso.")
        alert("Encontre-se com ele no Rio quando estiver com 100 de fama.")
        amizadeJackieChan = true
        valorDinheiro = valorDinheiro + 50
        botaoChines.style.display = 'none'
        golpeEstado()
    }
    else{
        alert("Você virou melhor amigo dele! Ele decidiu te levar com ele embora da Coreia do Norte.")
        Final()
    }
    atualizarAtributos();


}

function Quadro(){
    var ditadorRisador = Math.floor(Math.random() * 100) + 1;
    if(ditadorRisador < 20){
        alert("Você derrubou o quadro sem querer e foi denunciado para o governo norte-coreano.")
        Morrer()
    }
    else if(ditadorRisador >= 21 && ditadorRisador <= 40){
        alert("Você pendurou o quadro, mas o ditador não viu.")
        alert("O quadro era pesado, você ficou com fome.")
        valorFome = valorFome + 5
    }
    else if(ditadorRisador >= 41 && ditadorRisador <= 60){
        alert("O padeiro não deixou você pendurar o quadro.")
        alert("Ele te chamou de vagabundo e tacou um pão mofado em você.")
        ComerPao()
    }
    else if(ditadorRisador >= 61 && ditadorRisador <= 90){
        alert("Você pendurou o quadro do ditador errado na parede.")
        alert("O supremo lider viu o quadro.")
        alert("Ele ficou feliz pois o Xin Jinping era amigo dele!")
        alert("Você ganhou credito social por apoiar a ditadura.")
        valorCreditos = valorCreditos + 20
    }
    else{
        alert("Você entrou na padaria confiante e pendurou o quadro mais bonito do Kim Jong Un todo pimposo na parede.")
        alert("O ditador viu e ficou muito feliz por ter sua imagem espalhada!")
        valorCreditos = valorCreditos + 40
        // quando tirar isso vai ficar uma imagem do Kim Jong Un do lado direito da tela.

    }
    atualizarAtributos();


    
}

function Bico(){
    var padeiroBizeiro = Math.floor(Math.random() * 100) + 1;
    if(padeiroBizeiro < 10){
        alert("Você caiu dentro do forno e virou pão.")
        alert("O padeiro te vendeu e ganhou muitos dinheiros!")
        Morrer()
    }
    else if(padeiroBizeiro >= 11 && padeiroBizeiro <= 30){
        alert("Você confundiu o veneno de rato com a farinha.")
        alert("O padeiro nunca mais quer te ver la dentro.")
        alert("Você foi expulso da padaria.")
        padaria.style.display = 'none'
        botaoPadaria.style.display = 'none'
        valorFome = valorFome + 5
    }
    else if(padeiroBizeiro >= 31 && padeiroBizeiro <= 50){
        alert("Você queimou o pão.")
        alert("Você foi demitido da padaria.")
        valorFome = valorFome + 5

    }
    else if(padeiroBizeiro >= 51 && padeiroBizeiro <= 75){
        alert("Você trabalhou o dia inteiro e se esforçou muito.")
        alert("Você ganhou o incrivel salario minimo da coreia do norte!")
        alert("20 pila. Mas ganhou um pão de brinde.")
        valorFome = 0
        valorDinheiro = valorDinheiro + 20

    }
    else if(padeiroBizeiro <= 76 && padeiroBizeiro <= 90){
        alert("Você trabalhou muito bem!")
        alert("O Xin Jinping estava visitando a coreia do norte e viu seu esforço.")
        alert("Você ganhou uma humilde gorjeta e credito social.")
        valorDinheiro = valorDinheiro + 40
        valorCreditos = valorCreditos + 25
    }
    else{
        alert("O proprio Kim Jong Un foi na sua padaria.")
        alert("Ele disse que foi o melhor pão que já provou!")
        alert("Lembrou suas memorias de infancia batendo em pobres.")
        alert("Você ganhou muito dinheiro e credito social!")
        valorDinheiro = valorDinheiro + 50
        valorCreditos = valorCreditos + 40

    }
    atualizarAtributos();

}


// ------------------------------ Lugares: Rio fedido ---------------------
const rioFedido = document.getElementById("rio")
const jackieBotao = document.getElementById("jackie")

function Tiete() {
    fecharOutras()
    rioFedido.style.display = 'block'
    valorFome += 5;      
    atualizarAtributos();
    if(amizadeJackieChan == true){
        jackieBotao.style.display = 'block'
    }
    else{
        jackieBotao.style.display = 'none'
    }}

function Pescar(){
    var pescadorPecador = Math.floor(Math.random() * 100) + 1;

    if(pescadorPecador < 10){
        alert("Algo fisgou a linha!")
        alert("Você pescou o unico exemplar de jacaré norte-coreano, uma espécie extremamente rara.")
        alert("Ele era o jacaré de estimação do supremo lider, nomeado Jan Kan Ré.")
        alert("Você foi executado por machucar o xodó do supremo lider.")
        Morrer()
    }
    else if(pescadorPecador >= 11 && pescadorPecador <= 20){
        alert("Algo fisgou a linha!")
        alert("Você pescou a famosa tainha norte-coreana.")
        alert("Ela ficou extremamente ofendida e te espancou, também roubou seu dinheiro e roupa.")
        alert("Você virou motivo de chacota por apanhar de um peixe.")
        valorDinheiro = 0
        valorFama = valorFama - 50
        atualizarAtributos()
    }
    else if(pescadorPecador >= 21 && pescadorPecador <= 30){
        alert("Algo fisgou a linha!")
        alert("Você pescou um caixão.")
        alert("Ao abrir, era um vampiro norte-coreano.")
        alert("Ele te atacou, chupou boa parte do seu sangue e roubou seu dinheiro.")
        valorDinheiro = 0
        valorFome = valorFome + 20
        atualizarAtributos()
    }
    else if(pescadorPecador >= 31 && pescadorPecador <= 50){
        alert("Nada fisgou a linha, você só perdeu tempo.")
        alert("Um mendingo tomando banho no rio riu da sua cara.")
        valorFome = valorFome + 5
        atualizarAtributos()
    }
    else if(pescadorPecador >= 51 && pescadorPecador <= 75){
        alert("Algo fisgou a linha!")
        alert("Você pegou um peixe feio e fedido.")
        alert("Para os padrões norte-coreanos é um otimo peixe!")
        alert("Você vendeu o peixe.")
        valorDinheiro = valorDinheiro + 10
        atualizarAtributos()
    }
    else if(pescadorPecador <= 76 && pescadorPecador >= 85){
        alert("Algo fisgou a linha!")
        alert("Você pegou uma carteira.")
        valorDinheiro = valorDinheiro + 25
        atualizarAtributos()
    }
    else if(pescadorPecador >= 86 && pescadorPecador <= 95){
        alert("Algo fisgou a linha!")
        alert("Um gordo e lindo peixe gordo.")
        alert("O peixe era mais pesado que você, você vendeu ele.")
        valorDinheiro = valorDinheiro + 30
        atualizarAtributos()
    }
    else{
        alert("Algo fisgou a linha!")
        alert("Era o famoso ator norte-coreano Adam Sandler!")
        alert("Ele agradeceu pela ajuda, te deu dinheiro e muita fama.")
        valorDinheiro = valorDinheiro + 50
        valorFama = valorFama + 50
        atualizarAtributos()

    }
    atualizarAtributos()




}

function Poluir(){
    var poluidorOuvidor = Math.floor(Math.random() * 100) + 1;
    if(poluidorOuvidor < 10){
        alert("Um general norte-coreano estava nadando no rio.")
        alert("Você tacou lixo em cima dele.")
        alert("Você foi executado.")
        Morrer()
    }
    else if(poluidorOuvidor >= 11 && poluidorOuvidor <= 30){
        alert("Você levantou o saco de lixo com toda força para tacar no rio!")
        alert("O saco rasgou e vazou tudo em você.")
        alert("Alguém gravou e postou no tiktok norte-coreano. O supremo lider republicou.")
        valorFama = valorFama - 30
        atualizarAtributos();

    }
    else if(poluidorOuvidor >= 31 && poluidorOuvidor <= 50){
        alert("Você tacou lixo no rio.")
        alert("O Lorax saiu do rio e partiu em cima de ti.")
        alert("Ele te espancou e roubou todo seu dinheiro.")
        alert("Lição de moral: não polua.")
        valorDinheiro = 0
        atualizarAtributos();

    }
    else if(poluidorOuvidor >= 51 && poluidorOuvidor <= 75){
        alert("Você jogou lixo no rio, deixando ele ainda mais fedido.")
        alert("Uma camera captou tudo. Você perdeu credito social por denegrir a imagem perfeita da coreia do norte.")
        valorCreditos = valorCreditos - 20
        atualizarAtributos();

    }
    else if(poluidorOuvidor >= 76 && poluidorOuvidor <= 95){
        alert("Você jogou um saco pesadasso de lixo no rio, poluindo ele todo!")
        alert("Entre o lixo estava uma bandeira da china.")
        alert("Você virou um inimigo do governo chinês.")
        inimigoDoEstado = true
        valorCreditos = valorCreditos - 50
        atualizarAtributos();

    }
    else{
        alert("Você jogou uma sacola de lixo diretamente em cima de um general do governo.")
        alert("Ele estava se afogando, e o lixo flutuante ajudou a salva-lo.")
        alert("Você virou melhor amigo de um general!")
        valorCreditos = valorCreditos + 50
        amizadeGeneral = true
        atualizarAtributos();
        golpeEstado()

    }
    atualizarAtributos()



}

function Nadar(){
    var nadadorMatador = Math.floor(Math.random() * 100) + 1;
    if(nadadorMatador < 10){
        alert("Assim que você pisou na água, sentiu algo proximo.")
        alert("Um tubarão norte-coreano.")
        alert("Ele te comeu.")
        Morrer()
    }
    else if(nadadorMatador >= 11 && nadadorMatador <= 30){
        alert("Você mergulhou pra dentro achando que seria tranquilo.")
        alert("Você começou a se afogar.")
        alert("O famoso nadador olimpico norte-coreano Michael Phelps mergulhou pra te salvar.")
        alert("Ele pegou todo seu dinheiro.")
        valorDinheiro = 0
        valorFome = valorFome + 10
    }
    else if(nadadorMatador >= 30 && nadadorMatador <= 50){
        alert("Você deu umas voltas no rio fedido.")
        alert("Agora você está cansado, fedido e com uma infecção feia.")
        valorFome = valorFome + 10
    }
    else if(nadadorMatador >= 51 && nadadorMatador <= 60){
        alert("Enquanto nadava algo mordeu sua mão.")
        alert("Um peixe gordo e lindo!")
        alert("Você capturou o peixe e o vendeu por uma boa grana.")
        valorDinheiro = valorDinheiro + 10

    }
    else if(nadadorMatador >= 61 && nadadorMatador <= 75){
        alert("Depois de alguns minutos nadando você notou algo.")
        alert("Na distancia tinha alguem se afogando.")
        alert("Você socorreu a pessoa, era o Jaden Smith.")
        alert("Ele te deu dinheiro, mas agora o Jackie Chan não gosta de você.")
        valorDinheiro = valorDinheiro + 25
        amizadeJackieChan = false
    }
    else if(nadadorMatador >= 76 && nadadorMatador <= 90){
        alert("Enquanto nadava você viu um objeto flutuando na água.")
        alert("Um incrivel quadro do ditador Kim Jong Un!")
        alert("Você tirou ele da água, salvando-o de se afogar.")
        alert("Pelos seus esforços ganhou creditos sociais e uma recompensa humilde.")
        valorDinheiro = valorDinheiro + 20
        valorCreditos = valorCreditos + 20
    }
    else{
        alert("Ao nadar, você sentiu algo cutucando seu pé.")
        alert("A versão coreana do Bob Esponja! O Bo Bi Epon Ja")
        alert("Você capturou e o vendeu para o governo norte-coreano.")
        alert("Você ganhou uma montanha de dinheiro!")
        valorDinheiro = valorDinheiro + 50
    }
    atualizarAtributos()



}

function Chan(){
    if(valorFama < 100){
        alert("Você não é famoso o bastante pra fugir!")
    }
    else{
        alert("Jackie Chan reconheceu sua fama, um helicoptero em formato de Jackie Chan desceu do céu.")
        alert("Você entrou no helicoptero e subiu para fora da gloriosa noção da Coreia do Norte.")
        alert("Já vai tarde!")
        Vencer()
    }
}


// ------------------------------ Lugares: Estatua ---------------------
var lugarEstatua = document.getElementById("estatua")

function Estatueta(){
    fecharOutras()
    lugarEstatua.style.display = 'block'
}

function Venerar(){
    var cultistaFretista = Math.floor(Math.random() * 100) + 1;

    if(cultistaFretista < 10){
        alert("Você recitou um poema sobre a estatua, mas falou o nome do ditador errado.")
        alert("Um raio caiu na sua cabeça.")
        Morrer()
    }
    else if(cultistaFretista >= 11 && cultistaFretista <= 30){
        alert("Você colheu flores e deu para a estatua.")
        alert("Flores são consideradas um insulto na coreia do norte.")
        alert("A estatua te puniu e roubou seu dinheiro.")
        valorCreditos = valorCreditos - 25
        valorFome = valorFome + 5
    }
    else if(cultistaFretista >= 31 & cultistaFretista <= 50){
        alert("Você cantou Evidencias para a estatua.")
        alert("Ela odeia Chitãozinho e Xororó.")
        alert("Você foi punido.")
        valorCreditos = valorCreditos - 10
    }
    else if(cultistaFretista >= 51 && cultistaFretista <= 70){
        alert("Você cantou o hino da coreia do norte pra estatua.")
        alert("Ela ficou muito feliz, te recompensou pelo seu patriotismo.")
        valorCreditos = valorCreditos + 20
    }
    else if(cultistaFretista >= 71 && cultistaFretista <= 90){
        alert("Você fez uma apresentação de breakdance norte-coreano para a estátua.")
        alert("Ela adorou a apresentação, te recompensou humildemente.")
        valorDinheiro = valorDinheiro + 10
        valorCreditos = valorCreditos + 35
    }
    else{
        alert("Você pegou uma TV e asssistiu Gente Grande 2, versão norte-coreana com a estatua.")
        alert("Ela adora Adam Sandler.")
        alert("Você foi recompensado humildemente.")
        valorDinheiro = valorDinheiro + 20
        valorCreditos = valorCreditos + 50
    }
    atualizarAtributos();



}

function Chutar(){
    var chuteSupremo = Math.floor(Math.random() * 100) + 1;
    console.log("Valor do chute na estátua: " + chuteSupremo);

    if (chuteSupremo < 5){
        alert("Você tentou dar um chute giratório na estátua.")
        alert("Ela virou o pescoço lentamente e sussurrou:")
        alert("Tás tolo tás?")
        alert("Um raio te atingiu e você virou churrasco norte-coreano.")
        Morrer()
    }
    else if(chuteSupremo >= 5 && chuteSupremo <= 20){
        alert("Você chutou a estátua com força.")
        alert("Quebrou o dedão do pé e chorou igual eu no chuveiro.")
        alert("Você perdeu fama e ainda ficou mais faminto.")
        valorFama = valorFama - 10
        valorFome = valorFome + 10
    }
    else if(chuteSupremo >= 21 && chuteSupremo <= 40){
        alert("Você chutou a estátua e a partiu no meio.")
        alert("Tinha um monge norte-coreano meditando dentro, você atrapalhou o sono dele.")
        alert("Ele te espancou e roubou seu dinheiro.")
        alert("Você perdeu crédito social por desrespeito ao glorioso líder.")
        valorCreditos = valorCreditos - 20
        valorDinheiro = 0
    }
    else if(chuteSupremo >= 41 && chuteSupremo <= 60){
        alert("Você chutou a estátua com elegância e saiu sambando.")
        alert("Um grupo de idosos aplaudiu sua coragem.")
        alert("Eles te deram pão e você saiu no jornal dos idosos por chutar a estátua.")
        valorFama = valorFama + 10
        ComerPao()
    }
    else if(chuteSupremo >= 61 && chuteSupremo <= 80){
        alert("Você chutou a estátua e acertou uma mosca no queixo dela.")
        alert("A estátua sorriu levemente.")
        alert("Você foi recompensado misteriosamente com dinheiro.")
        valorDinheiro = valorDinheiro + 25
    }
    else if(chuteSupremo >= 81 && chuteSupremo <= 95){
        alert("Você fez uma coreografia de taekwondo e finalizou com um chute na estátua.")
        alert("Ela te promoveu a artista marcial nacional da gloriosa nação da coreia do norte.")
        alert("Você ganhou fama e créditos sociais.")
        valorFama = valorFama + 20
        valorCreditos = valorCreditos + 25
    }
    else{
        alert("Você chutou a estátua com tanta força que ela girou 360° e caiu de lado.")
        alert("Dentro dela havia um monge preso meditando.")
        alert("Ele te agradeceu por libertá-lo e te deu uma bolada absurda de grana.")
        valorDinheiro = valorDinheiro + 100
        valorCreditos = valorCreditos + 50
        valorFama = valorFama + 30
    }

    atualizarAtributos();
}

function Tocar(){
    var tocaGatinho = Math.floor(Math.random() * 100) + 1;
    if(tocaGatinho < 10){
        alert("Você tocou Caetano Veloso em frente a estatua.")
        alert("Sua cantoria foi tão ruim que o proprio Caetano apareceu.")
        alert("Ele quebrou um violão na sua cabeça.")
        Morrer()
    }
    else if(tocaGatinho >= 11 && tocaGatinho <= 30){
        alert("Você tocou O Sol com seu violão.")
        alert("Ninguem gosta dessa musica.")
        alert("A estatua te puniu. Era melhor ter visto o filme do Pelé!")
        valorDinheiro = valorDinheiro - 10
        valorFome + 5
        valorCreditos = valorCreditos - 20
    }
    else if(tocaGatinho >= 31 && tocaGatinho <= 40){
        alert("Você começou a cantar a musica do seu grupo de KPOP norte-coreano favorito.")
        alert("Os Biti Esi.")
        alert("Suas habilidades de cantoria não impressionaram ninguem.")
        alert("Agora você tem fome.")
        valorFome = valorFome + 7
    }
    else if(tocaGatinho >= 41 && tocaGatinho <= 50){
        alert("Você tentou fazer fresstyle com as pessoas que estavam passando.")
        alert("Um desafiante apareceu! A versão Chinesa do Eminem.")
        alert("Uma batalha de rimas insana até a morte começou em frente a estatua.")
        alert("Você perdeu pateticamente e foi punido.")
        valorCreditos = valorCreditos - 5
        valorFome = valorFome + 5
        valorFama = valorFama - 5
    }
    else if(tocaGatinho >= 51 && tocaGatinho <= 60){
        alert("Você tocou Evidencias.")
        alert("Todo mundo gosta dessa música.")
        alert("Um grupo de idosos cantaram juntos, para recompensa-lo lhe deram pão e dinheiro.")
        valorDinheiro = valorDinheiro + 20
        ComerPao()
    }
    else if(tocaGatinho >= 61 && tocaGatinho <= 75){
        alert("Você fez uma música em homenagem ao irmão menos conhecido do ditador Kim Jong Un")
        alert("O Kim Jong Dois.")
        alert("A estatua amou a canção. Gloria ao supremo lider!")
        valorCreditos = valorCreditos + 10
        valorFama = valorFama + 20
        valorDinheiro = valorDinheiro + 10
    }
    else if(tocaGatinho >= 76 && tocaGatinho <= 85){
        alert("Você tocou Lana del Rey, enquanto falava o quanto odiava cólica.")
        alert("Rapidamente um grupo de fãs se juntou ao seu redor.")
        alert("Você ganhou certa fama entre as norte-coreanas.")
        valorFama = valorFama + 40
        valorDinheiro = valorDinheiro + 10
    }
    else if(tocaGatinho >= 86 && tocaGatinho <= 95){
        alert("Você tocou uma música tradicional com instrumentos improvisados.")
        alert("Um grupo de anciões te adotou como neto espiritual.")
        alert("Ganhou fama e comida.")
        valorFama = valorFama + 30
        ComerPao()

    }
    else{
        alert("Você achou um pen drive enterrado escrito Segredo do Estado.")
        alert("Ao tocar, era um freestyle inédito do ditador com feat do Jackie Chan.")
        alert("Virou viral instantâneo. Você agora é uma lenda viva.")
        valorFama = valorFama + 50
        valorCreditos = valorCreditos + 50
        valorDinheiro = valorDinheiro + 50
     }
     atualizarAtributos();



}

function Guarda() {
    var papoTorto = Math.floor(Math.random() * 100) + 1;
    console.log("Chance da conversa com o guarda: " + papoTorto);

    if(papoTorto < 5){
        alert("Você elogiou a farda do guarda, mas falou que ele ficaria melhor sem ela.")
        alert("Ele achou que você estava dando em cima dele.")
        alert("Você foi preso por desrespeito à autoridade.")
        Morrer();
    }
    else if(papoTorto >= 5 && papoTorto <= 15){
        alert("Você tentou puxar papo, mas confundiu o nome do ditador.")
        alert("O guarda ficou ofendido e te deu uma voadora no estômago.")
        valorFome += 10;
    }
    else if(papoTorto >= 16 && papoTorto <= 30){
        alert("Você tentou conversar com o guarda, mas ele só fala em códigos militares.")
        alert("Você fingiu entender e concordar com tudo.")
        alert("Ele te deu um pão de ração militar pela paciência.")
        valorFome = 0;
    }
    else if(papoTorto >= 31 && papoTorto <= 50){
        alert("Você contou uma piada de sogra pro guarda.")
        alert("Ele riu tanto que esqueceu de patrulhar.")
        alert("Você aproveitou para roubar o lanche dele.")
        valorFome = 0;
        valorDinheiro += 5;
    }
    else if(papoTorto >= 51 && papoTorto <= 70){
        alert("Você elogiou o corte de cabelo obrigatório dele.")
        alert("Ele ficou emocionado e te deu uns créditos sociais.")
        valorCreditos += 20;
    }
    else if(papoTorto >= 71 && papoTorto <= 85){
        alert("Você falou de futebol com o guarda.")
        alert("Ele torce para o Bar Sem Lona. Você também. Agora vocês são amigos.")
        alert("Ele te deu um pouco de dinheiro e fama por associar com a milícia.")
        valorDinheiro += 15;
        valorFama += 10;
        amizadeGeneral = true;
        golpeEstado()
    }
    else if(papoTorto >= 86 && papoTorto <= 95){
        alert("Você mencionou que conheceu o Jackie Chan.")
        if(amizadeJackieChan){
            alert("O guarda é fã dele! Ele te pediu autógrafo e virou seu fã também.")
            alert("Agora você tem um contato no governo.")
            amizadeGeneral = true;
            golpeEstado()
            valorCreditos += 25;
            valorDinheiro += 20;
        } else {
            alert("O guarda achou que você tava mentindo e te ignorou.")
            valorFome += 5;
        }
    }
    else {
        alert("Você fez uma dancinha e perguntou se o guarda queria entrar pra sua banda.")
        alert("Ele aceitou e te deu todos os pertences dele.")
        alert("Vocês formaram a primeira boyband militar da Coreia do Norte.")
        valorDinheiro += 50;
        valorFama += 30;
        valorCreditos += 40;
    }

    atualizarAtributos();
}


function Assustar() {
    var turistaIngenuo = Math.floor(Math.random() * 100) + 1;

    if (turistaIngenuo < 10) {
        alert("Você falou pros turistas que seu pai era o ditador e que ia pegar eles.");
        alert("O ditador estava logo atrás de você.");
        alert("Você foi executado sumariamente por espalhar fake news.");
        Morrer()
    }
    else if (turistaIngenuo >= 10 && turistaIngenuo <= 30) {
        alert("Você fingiu ser um militar e tentou confiscar os pertences dos turistas.");
        alert("Eles te entregaram tudo que tinham.");
        alert("Um guardinha estava logo atrás de você.");
        alert("Você ganhou uma massagem e perdeu credito social.")
        valorCreditos = valorCreditos - 40
    }
    else if (turistaIngenuo >= 31 && turistaIngenuo <= 50) {
        alert("Você abraçou um turista e falou que não ia soltar se ele não te desse dinheiro.");
        alert("Para seu azar o turista era na verdade o famoso heroi norte-coreano Bati man.");
        alert("Ele te espancou. Você perdeu seu dinheiro e pessoas que passavam riram de você.");
        valorFome += 10;
        valorFama -= 20;
        valorDinheiro = 0
    }
    else if (turistaIngenuo >= 51 && turistaIngenuo <= 70) {
        alert("Você fez macumba para os turistas.");
        alert("Pro seu azar, Exu é amigo do Kim Jong Un.");
        alert("Ele te denunciou pro governo norte-coreano e roubou sua alma.");
        Morrer();
    }
    else if (turistaIngenuo >= 71 && turistaIngenuo <= 90) {
        alert("Você fingiu ser um guia turístico norte-coreano e fez piadas sobre a calvicie do supremo-lider.");
        alert("Os turistas adoraram, mas os guardas não gostaram nem um pouco.");
        alert("Você agora é um inimigo do estado.");
        valorDinheiro += 20;
        valorFama += 15;
    }
    else {
        alert("Você convenceu os turistas que a Coreia do Norte é o país perfeito.");
        alert("Eles ficaram abismados e decidiram se mudar para a nação.");
        alert("O governo te recompensou por trazer novas pessoas para sofrer no país.");
        valorCreditos += 50;
        valorDinheiro = valorDinheiro + 20
        valorFama = valorFama + 30
    }

    atualizarAtributos();
}




// ------------------------------ Lugares: Mendingo ---------------------
var btnMendingo = document.getElementById("conversar")
var btnCavar = document.getElementById("cavar")
var becodomendingo = document.getElementById("mendingo")
function Beco(){
    fecharOutras()
    becodomendingo.style.display = 'block'
}

function Mendingo() {
    var mendingoAmigo = Math.floor(Math.random() * 100) + 1;

    if(mendingoAmigo < 10){
        alert("Você resolveu fazer uma piada pro mendingo.")
        alert("Por que o mendingo gosta de carro conversivel?")
        alert("Porque é sem teto.")
        alert("Ele jogou um carrinho de compras em você.")
        Morrer()
    }
    else if(mendingoAmigo >= 11 && mendingoAmigo <= 30){
        alert("A conversa ia bem até o final.")
        alert("Ele te pediu esmola e você mandou ele ir trabalhar.")
        alert("O mendingo te disse que pediu esmola, não conselhos.")
        alert("Ele te bateu e roubou seu dinheiro, alguém gravou e postou sua desumildade no tiktok norte-coreano.")
        valorDinheiro = 0
        valorFama = valorFama - 30
        valorFome = valorFome + 5
    }
    else if(mendingoAmigo >= 31 && mendingoAmigo <= 50){
        alert("Você disse pra ele que seu personagem favorito do Chaves Norte-Coreano era a Dona Fedinda.")
        alert("O favorito dele é o Seu Madroga.")
        alert("Vocês discutiram, ele te bateu. Alguém gravou e postou no tiktok.")
        valorDinheiro = 0
        valorFama = valorFama - 20
        
    }
    else if(mendingoAmigo >= 51 && mendingoAmigo <= 70){
        alert("Vocês bateram um bom papo, afinal os dois tinham muito em comum.")
        alert("Logo ficaram amigos, comeram pão mofado juntos.")
        ComerPao()
        amizadeMendingo = true
        golpeEstado()

    }
    else if(mendingoAmigo >= 71 && mendingoAmigo <= 90){
        alert("Vocês resolveram ir assustar turistas juntos.")
        alert("Um deles derrubou a carteira, vocês dividiram o dinheiro e compraram um bom rango.")
        alert("Vocês viraram bons amigos.")
        ComerPao()
        valorDinheiro = valorDinheiro + 10
        amizadeMendingo = true
        golpeEstado()
    }
    else{
        alert("Enquanto conversavam um influencer do tiktok apareceu e fez uma humilde doação.")
        alert("Logo após gravar ele tentou pegar de volta, mas vocês fugiram.")
        alert("Vocês dividiram os ganhos e ganharam fama.")
        valorFama = valorFama + 30
        valorDinheiro = valorDinheiro + 30
    }
    atualizarAtributos()
    if (amizadeMendingo == true){
        alert("O mendingo te avisou que se você pagar 100 wons para ele, ele vai te ajudar a escapar do país.")
        btnMendingo.style.display = 'none'
        btnCavar.style.display = 'block'
    }

    
}

function Latinha() {
    var sorteLatinha = Math.floor(Math.random() * 100) + 1;

    if (sorteLatinha < 10) {
        alert("Você encontrou uma latinha muito velha e enferrujada.");
        alert("Ao tentar pegar, ela se desfaz e você se corta.");
        alert("Você pegou tetano.");
        Morrer()
    }
    else if (sorteLatinha >= 10 && sorteLatinha <= 30) {
        alert("Você achou algumas latinhas, mas elas estavam amassadas e quase não valem nada.");
        alert("Mesmo assim, você conseguiu vender por um valor baixo.");
        valorDinheiro = valorDinheiro + 5;
        valorFama = valorFama - 5;
    }
    else if (sorteLatinha >= 31 && sorteLatinha <= 50) {
        alert("Você achou uma latinha brilhando no meio do lixo.");
        alert("Ao pegar, percebe que era uma latinha especial, estampada com a foto do ditador de lacinho, valiosa para colecionadores.");
        alert("Você vendeu por um bom preço e ganhou fama por achar a lata premiada.");
        valorDinheiro = valorDinheiro + 20;
        valorFama = valorFama + 15;
    }
    else if (sorteLatinha >= 51 && sorteLatinha <= 70) {
        alert("Você encontrou várias latinhas e decidiu reciclar para ajudar o meio ambiente.");
        alert("O Lorax te premiou, gravando e enviando pro tiktok além de te dar dinheiro.");
        valorFama = valorFama + 20;
        valorDinheiro = valorDinheiro + 10;
    }
    else if (sorteLatinha >= 71 && sorteLatinha <= 90) {
        alert("Enquanto catava latinhas um peixe terreste norte-coreano apareceu.");
        alert("Vocês fizeram amizade, ele te trouxe alguns trocados que achou no chão.");
        valorDinheiro = valorDinheiro + 20
    }
    else {
        alert("Você encontrou uma incrivel latinha super premium rara mega incrivel abençoda pelo proprio Mao Zedong!");
        alert("Ela te concedeu sorte para os próximos dias.");
        valorDinheiro = valorDinheiro + 50;
        valorFama = valorFama + 40;
        valorFome = valorFome - 10;
    }

    atualizarAtributos();
}

function Doar() {
    var sorteDoacao = Math.floor(Math.random() * 100) + 1;

    if(valorDinheiro = 0){
        alert("Você deu sua carteira inteira pra ele, seus olhos brilharam com felicidade.")
        alert("Quando ele abriu, estava vazia.")
        alert("Ele tacou um carrinho de compras em você.")
        Morrer()
    }

    else if (sorteDoacao < 10) {
        alert("Você tentou doar, mas o mendingo achou que era pegadinha.");
        alert("Ele te chamou de trouxa, deu uma risada maligna e foi embora.");
        valorFama = valorFama - 10;
        valorFome = valorFome + 5;
    }
    else if (sorteDoacao >= 10 && sorteDoacao <= 25) {
        alert("O mendingo aceitou sua doação, mas era tudo dinheiro falso.");
        alert("Ele percebeu, então deu um chute que aprendeu com o Jackie Chan em você.");
        Morrer()
    }
    else if (sorteDoacao >= 26 && sorteDoacao <= 45) {
        alert("Você deu uma moedinha para o mendingo.");
        alert("Ele te olhou sério, deu um tapa no seu ombro e falou que ia gastar tudo com bebidas");
        valorFama = valorFama + 10;
        valorFome = valorFome - 3;
    }
    else if (sorteDoacao >= 46 && sorteDoacao <= 65) {
        alert("O mendingo aceitou sua doação e te deu um pão mofado como agradecimento.");
        alert("Você comeu e matou um pouco a fome, apesar do gosto estranho.");
        ComerPao();
    }
    else if (sorteDoacao >= 66 && sorteDoacao <= 85) {
        alert("O mendingo ficou tão feliz que decidiu te ajudar a escapar do país.");
        amizadeMendingo = true;
        btnMendingo.style.display = 'none';
        btnCavar.style.display = 'block';
        valorFama = valorFama + 20;
        golpeEstado()
    }
    else if (sorteDoacao >= 86 && sorteDoacao <= 95) {
        alert("O mendingo ficou bêbado com a doação e começou a dançar breakdance.");
        alert("Ele derrubou um vaso, você levou a culpa e foi denunciado.");
        Morrer();
    }
    else {
        alert("O mendingo achou que você tava zoando e lançou uma latinha em você.");
        alert("Você ficou com uma dor de cabeça monstruosa.");
        valorFome = valorFome + 10;
        valorFama = valorFama - 15;
    }

    atualizarAtributos();
}

function Brigar() {
    var mendingoRaivoso = Math.floor(Math.random() * 100) + 1;
    console.log("Resultado da briga com o mendingo: " + mendingoRaivoso);

    if (mendingoRaivoso < 10) {
        alert("Você tentou dar um soco no mendingo.");
        alert("Ele desviou, te deu uma rasteira e te nocauteou com uma baguete mofada.");
        alert("Você morreu com o gosto do fracasso.");
        Morrer();
    }
    else if (mendingoRaivoso >= 10 && mendingoRaivoso <= 25) {
        alert("Você xingou o mendingo de 'sem teto'.");
        alert("Ele ficou ofendido, mesmo sendo verdade.");
        alert("Em seguida, ele te meteu a porrada.");
        valorFama = valorFama - 20;
        valorFome = valorFome + 5;
        valorDinheiro = 0
    }
    else if (mendingoRaivoso >= 26 && mendingoRaivoso <= 40) {
        alert("Você empurrou o mendingo.");
        alert("Ele te jogou um carrinho de supermercado com nitro.");
        alert("Você acordou três dias depois num beco, sem seu rim.");
        valorFama = valorFama - 25;
        valorFome = valorFome + 10;
        valorDinheiro = 0

    }
    else if (mendingoRaivoso >= 41 && mendingoRaivoso <= 60) {
        alert("Você tentou intimidar o mendingo com uma faca de plástico.");
        alert("Ele sacou uma banana velha e te derrotou com artes marciais do lixão.");
        alert("Alguém gravou e postou no TikTok norte-coreano.");
        valorFama = valorFama - 30;
        valorFome = valorFome + 5;
        valorDinheiro = 0

    }
    else if (mendingoRaivoso >= 61 && mendingoRaivoso <= 75) {
        alert("Você tentou dar um tapa no mendingo.");
        alert("Ele invocou o espírito do Bruce Lee, mas norte-coreano e fedido.");
        alert("Você levou 14 tapas simultâneos e desmaiou.");
        valorFome = valorFome + 15;
        valorFama = valorFama - 15;
    }
    else if (mendingoRaivoso >= 76 && mendingoRaivoso <= 90) {
        alert("Você tentou fazer um ataque surpresa.");
        alert("O mendingo previu seu movimento com seu instito-superior de mendingo.");
        alert("Ele te derrotou com uma sacola plástica e roubou seu dinheiro.");
        valorFama = valorFama - 25;
        valorFome = valorFome + 10;
        valorDinheiro = 0
    }
    else {
        alert("Você olhou torto pro mendingo.");
        alert("Ele te deu uma piscadinha e falou: 'Vai arrumar o que fazer, playboy.'");
        alert("Sua autoestima evaporou e você entrou em crise existencial.");
        valorFama = valorFama - 10;
        valorFome = valorFome + 5;
    }

    atualizarAtributos();
}

function Cavar(){
    if(valorDinheiro < 100){
        alert("Ele riu da sua cara. Nem ferrando que ele vai se arriscar por tão pouco dinheiro!")
    }
    else{
        alert("Ele pegou o dinheiro, contou e concordou com a cabeça.")
        alert("Vocês dois cavaram a noite toda, eventualmente chegando no outro lado do mundo, no Havaí.")
        Vencer()
    }
}


// ------------------------------ Lugares: Casa ---------------------
suacasa = document.getElementById("casinha")

function Casa(){
    fecharOutras()
    suacasa.style.display = 'block'
}





function Comer(){
    alert("Não tem nada na sua geladeira.")
    alert("Pobre.")
}
function Beber(){
    alert("Você não tem água potável.")
    alert("Miseravel.")
}
function Banho(){
    alert("Não tem chuveiro na coreia do norte.")
    alert("Fedido.")
}
function TV(){
    alert("Você assiste o Bob Esponja norte-coreano.")
    alert("Não tem tanta graça, é so propraganda politica.")
}
function Espelho(){
    alert("Você se olha no espelho.")
    alert("Você é feio.")
}

function Video(){
    var dancinhaMaligna = Math.floor(Math.random() * 100) + 1;

    if(dancinhaMaligna < 10){
        alert("Você fez uma dancinha ridicularizando o ditador, rebolando em uma foto dele.")
        alert("Você foi denunciado para o governo norte-coreano.")
        Morrer()
    }
    else if(dancinhaMaligna >= 11 && dancinhaMaligna <= 30){
        alert("Você dançou de forma ridicula pedindo pra entrar na mansão stronda.")
        alert("Virou meme e perdeu pontos por não apreciar a mansão stronda norte-coreana o bastante.")
        valorFama = valorFama - 20
        valorCreditos = valorCreditos - 30
    }
    else if(dancinhaMaligna >= 31 && dancinhaMaligna <= 50){
        alert("Você dançou fazendo o passinho do ditador.")
        alert("Poucas visualizações, mas ganhou uns trocados por obedecer ao algoritmo.")
        valorFama += 10
        valorDinheiro += 10
    }
    else if(dancinhaMaligna >= 51 && dancinhaMaligna <= 70){
        alert("Você fez a coreografia oficial do hino nacional enquanto equilibrava um pão mofado na cabeça.")
        alert("O vídeo viralizou entre os padeiros e revolucionários.")
        valorFama += 25
        valorDinheiro += 20
    }
    else if(dancinhaMaligna >= 71 && dancinhaMaligna <= 90){
        alert("Você gravou um video tocando flauta com o nariz enquanto rebolava.")
        alert("Ganhou fama e o respeito da classe artística norte-coreana.")
        valorFama += 50
        valorCreditos += 10
    }
    else {
        alert("Você fez o famoso 'moonwalk patriótico' com uma foto do ditador estampada na testa.")
        alert("O próprio Kim Jong Un comentou no seu vídeo: '🔥🔥🔥'.")
        alert("Você virou o maior influencer do TikTok norte-coreano.")
        valorFama += 40
        valorCreditos += 30
        valorDinheiro += 50
    }

    valorFome += 5
    atualizarAtributos();
}


// ------------------------------ Lugares: Palacio ---------------------
palacio = document.getElementById("palacio")

function Palacio(){
    fecharOutras()
    palacio.style.display = 'block'

}

function Banheiro(){
    var usarBanheiro = Math.floor(Math.random() * 100) + 1;

    if(usarBanheiro < 10){
        alert("Você entupiu a privada do banheiro real.")
        alert("O fedor era tanto que decidiram te executar, você era muito perigoso.")
        Morrer()
    }
    else if(usarBanheiro >= 11 && usarBanheiro <= 30){
        alert("Você, em um ato de burrice, achou engraçado jogar papel higienico na privada.")
        alert("Após apertar a descarga 3 vezes tentando fazer descer, uma sala secreta foi aberta.")
        alert("Um guarda te pegou, te executaram por descobrir a sala secreta do lider.")
        Morrer()
    }
    else if(usarBanheiro >= 31 && usarBanheiro <= 50){
        alert("Você tropeçou dentro do banheiro e caiu de cabeça no vaso.")
        alert("Sua cabeça ficou presa.")
        alert("Você tentou sair pateticamente até um guarda te salvar.")
        alert("As filmagens foram postadas no tiktok.")
        valorFama = valorFama - 50
    }
    else if(usarBanheiro >= 51 && usarBanheiro <= 70){
        alert("Você encontrou propina escondida atrás do vaso.")
        alert("Para não arriscar, pegou só uma parte e saiu discretamente.")
        alert("Algum vereador aleatorio foi executado naquele dia.")
        valorDinheiro = valorDinheiro + 50
    }
    else if(usarBanheiro >= 71 && usarBanheiro <= 90){
        alert("Você puxou um papo com o cara na cabine ao lado enquanto mijava.")
        alert("Acabaram ficando amigos, ambos adoravam o Adam Sandler.")
        alert("Era o ditador disfarçado, ele te recompensou pelo seu bom gosto em filmes.")
        valorCreditos = valorCreditos + 30
        valorDinheiro = valorDinheiro + 30
    }
    else{
        alert("O vaso te sugou enquanto você fazia suas necessidades.")
        alert("Você parou em um tunel subterraneo, que te levava pra Coreia do Sul.")
        alert("Sem exitar, você entrou no tunel.")
        Vencer()
    }
    atualizarAtributos()
}

function Pedinte(){
    var pedirDinheiro = Math.floor(Math.random() * 100) + 1;
    if(pedirDinheiro < 20){
        alert("Ele riu da sua cara.")
        alert("Você não é o unico que passa fome nesse país, mas foi o unico burro o bastante para pedir dinheiro pro ditador.")
        alert("Ele mandou te executar pela ousadia.")
        Morrer()
    }
    else if(pedirDinheiro >= 21 && pedirDinheiro <= 40){
        alert("Ele riu da sua cara.")
        alert("Ele disse que se você desse 10 pulinhos, ele te dava o dinheiro.")
        alert("No terceiro pulo ele te deu um tiro no pé.")
        Morrer()

    }
    else if(pedirDinheiro <= 41 && pedirDinheiro >= 60){
        alert("Ele riu da sua cara.")
        alert("Te deu uma chance, se você saisse da sala antes que ele te contasse até 3 ele pouparia sua vida.")
        alert("Ele contou de trás pra frente.")
        Morrer()
    }
    else if(pedirDinheiro >= 61 && pedirDinheiro <= 80){
        alert("Ele riu da sua cara.")
        alert("Disse para você fechar os olhos.")
        alert("Você nem teve chance de os abrir novamente.")
        Morrer()
    }
    else{
        alert("Ele riu da sua cara.")
        alert("Para sua sorte ele estava de bom humor.")
        alert("Ele te deu alguns trocados.")
        valorDinheiro = valorDinheiro + 100
    }
    atualizarAtributos()

    
}


function Jong(){
    var kimJongDois = Math.floor(Math.random() * 100) + 1;
    if(kimJongDois < 10){
        alert("Você falou que ele parecia o ursinho po.")
        Morrer()
    }
    else if(kimJongDois >= 11 && kimJongDois <= 20){
        alert("Você perguntou se ele e o Xin Jinping eram namorados.")
        Morrer()

    }
    else if(kimJongDois >= 21 && kimJongDois <= 30){
        alert("Você puxou um papo sobre o quão gata era a irmã dele, mesmo ele sendo feio.")
        Morrer()
    }
    else if(kimJongDois >= 31 && kimJongDois <= 50){
        alert("Você fez uma piada autodepreciativa sobre como passava fome.")
        alert("Ele perguntou se você achava o governo dele ruim.")
        alert("Antes que pudesse responder, te expulsaram do palácio.")
        valorCreditos = valorCreditos - 30
    }
    else if(kimJongDois >= 51 && kimJongDois <= 70){
        alert("Você puxou papo sobre misseis com ele.")
        alert("Ele falou como planejava construir um novo.")
        alert("Pela conversa legal, ele te recompensou.")
        valorCreditos = valorCreditos + 20
        valorDinheiro = valorDinheiro + 40
        valorFama = valorFama + 30
    }
    else if(kimJongDois >= 71 && kimJongDois <= 80){
        alert("Você convidou ele para gravar uma trend do tiktok contigo.")
        alert("Surpreendentemente, ele aceitou!")
        alert("Você usou um filtro para ele parecer mais magro no video.")
        valorCreditos = valorCreditos + 30
        valorFama = valorFama + 40
    }
    else if(kimJongDois <= 81 && kimJongDois >= 95){
        alert("Você contou piadas sobre o quão feio era o presidente dos Estados Unidos.")
        alert("Ele riu muito, decidiu te recompensar pelo seu bom humor.")
        valorCreditos = valorCreditos + 50
        valorFama = valorFama + 50
    }
    else{
        alert("Você conversou horas com ele sobre diversos assuntos.")
        alert("Ele te contou que nunca teve um amigo de verdade como você.")
        alert("Decidiu te tornar um general da Coreia do Norte, te permitindo sair em viagens.")
        alert("Você saiu em uma, e nunca mais voltou.")
        Vencer()
    }

}

function Apresentar(){
    var apresentacao = Math.floor(Math.random() * 100) + 1;

    if(apresentacao < 10){
        alert("Você entrou tropeçando na frente de toda a elite militar.")
        alert("Ao cair, rasgou o tapete vermelho com o seu dente.")
        alert("Kim Jong Un te olhou nos olhos e disse: 'Palhaços não merecem perdão'.")
        Morrer()
    }
    else if(apresentacao >= 11 && apresentacao <= 25){
        alert("Você gritou 'GLÓRIA À MANSÃO STRONDA!' achando que era um bordão oficial.")
        alert("Infelizmente, era um bordão banido desde 2003.")
        Morrer()
    }
    else if(apresentacao >= 26 && apresentacao <= 40){
        alert("Você tentou se ajoelhar em reverência, mas teve cãibra e caiu de cara no chão.")
        alert("Um general tirou uma selfie com você caído.")
        alert("Virou meme no TikTok norte-coreano. Kim não gostou.")
        valorFama -= 30
        valorCreditos = valorCreditos - 30
    }
    else if(apresentacao >= 41 && apresentacao <= 60){
        alert("Você fez um discurso elogiando o cabelo de Kim Jong Un por 5 minutos.")
        alert("Ele pareceu gostar, mas ninguém sabe ao certo.")
        alert("Recebeu 1 bombom e um certificado de participação.")
        valorCreditos += 30
        valorFama += 30
    }
    else if(apresentacao >= 61 && apresentacao <= 80){
        alert("Você performou um número musical misturando K-pop com hino da Coreia.")
        alert("A plateia ficou em choque. Kim chorou (ninguém sabe se foi emoção ou ódio).")
        alert("Mesmo assim, te deu uma medalha.")
        valorCreditos += 40
        valorFama += 50
    }
    else if(apresentacao >= 81 && apresentacao <= 95){
        alert("Você fez uma reverência perfeita e recitou um poema sobre o regime.")
        alert("O ditador sorriu pela primeira vez em 4 anos.")
        alert("Você ganhou uma mansão com 3 banheiros funcionais.")
        valorDinheiro += 100
        valorCreditos += 50
        valorFama += 40
    }
    else {
        alert("Você se apresentou com tanta graça, humildade e estilo que o ditador te achou digno.")
        alert("Te nomeou ministro da dança e da cultura.")
        alert("Você usou o cargo pra fugir numa missão diplomática e foi viver em paz em Palhoça SC.")
        Vencer()
    }

    atualizarAtributos()
}

function Flertar(){
    var charme = Math.floor(Math.random() * 100) + 1;

    if(charme < 50){
        alert("Você disse que ela era mo tchutchuquinha.")
        alert("Ela te encarou com desgosto, não demorou para guardas se amontoarem para cima de você.")
        Morrer()
    }
    else if(charme >= 51 && charme <= 70){
        alert("Você disse que podia ser comunista, mas queria ser propriedade privada dela.")
        alert("Ela te encarou com desgosto.")
        alert("Você conseguiu fugir antes dos guardas te pegarem, mas virou um inimigo do estado.")
        valorFama = valorFama - 20
        valorCreditos = valorCreditos - 50
    }
    else if(charme >= 71 && charme <= 90){
        alert("Você disse que não entendia como ela e o irmaõ eram da mesma mãe.")
        alert("Por fazer ela rir, você foi recompensado com credito social e fama.")
        valorFama = valorFama + 50
        valorCreditos = valorCreditos + 50
    }
    else{
        alert("Você fez uma serenata cantada para a irmã do Kim Jong Un.")
        alert("Suas palavras foram tão doces que ela se apaixonou na hora.")
        alert("Você se casou com a irmã do supremo lider, posteriormente viajando pro Brejaru com ela.")
        Vencer()
    }

    
}

function Sair(){
    if(valorCreditos < 100){
        alert("Nem deu tempo de completar sua palavra, o ditador riu da sua cara.")
        alert("Você foi mandado para as minas de carvão.")
        Morrer()
    }
    else{
        alert("Pelo seu credito social e pelo bom humor do ditador, ele permitiu.")
        alert("Te deu uma passagem para a Mongolia, onde você continuaria sua vida com outro nome, como um pastor de cabras e agricultor de beterrabas.")
        Vencer()
    }
}


function golpeEstado(){
if(amizadeJackieChan == true && amizadeGeneral == true && amizadeMendingo == true){
    botaogolpe.style.display = 'block'}
    
}


function GolpeFinal(){
    alert("Você reuniu seus colegas: o mendingo, o Jackie Chan e o soldado e juntos invadiram o palacio do Kim Jong Un.")
    alert("A batalha foi ardua, o caminho até o quarto do ditador demorou. O soldado e o mendingo não resistiram, mas Jackie foi até o final com você.")
    alert("Ao chegar no quarto do supremo lider, algo te esperava.")
    alert("Ele deu um tiro em você, mas...")
    alert("... Jackie pulou na frente da bala para te defender.")
    alert("Suas ultimas palavras foram simples:")
    alert(" 'Xing xong.' ")
    alert("E ele morreu em seus braços.")
    alert("Você correu para cima do Kim Jong Un e lhe deu um chute digno do seu amigo que acabou de falecer.")
    alert("Ele morreu instantaneamente.")
    alert("Você libertou o país da ditadura, afinal ele não tinha filhos.")
    alert("Mas no fim, o verdadeiro Fuja da Coreia do Norte...")
    alert("Foram os amigos que fizemos pelo caminho.")
    Vencer()
}
