let frases = [
    "Luke, eu sou seu Pai. - Star Wars",
    "Vingadores, Avante. - Vingadores Ultimato",
    "Apenas por que não funciona não quer dizer que ela não possa ser aprimorada. - Pantera Negra",
    "A felicidade pode ser encontrada mesmo nas horas mais difíceis, se você lembrar de acender a luz. - Harry Potter",
    "As pessoas que são loucas o suficiente para pensar que podem mudar. - Jobs ", 
    "Por que eu não te conheci um dia antes do acidente, em? - Como Se Fosse a Primeira Vez",
    "As vezes, são as pessoas que ninguém imagina nada que fazem as coisas que ninguém pode imaginar. - O jogo da Imitação"
];
let cliques = 0; //variavel que conta numeros de cliques

function geraFrases(){
    //sorteia um número entre 0 e a qtd de frases
    let indice = Math.floor(Math.random() * frases.length);
    
    //pega a frase escolhida
    let fraseEscolhida = frases[indice];

    //acrescenta um contador
    cliques = cliques + 1;

    //mostra a frase nova
    document.getElementById("frase").innerText = fraseEscolhida;

    //mostra o contador atuaizado
    document.getElementById("contador").innerText = "Frases Geradas: " + cliques;
}