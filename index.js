class jogador{
    constructor(nome, idade, classe){
        this.nome = nome;
        this.idade = idade;
        this.classe = classe;
    }
    tipoAtaque(classe) {
        if (classe === "guerreiro") {
            return `o tipo ${classe} usou espada!`;}
        if (classe === "mago") {
            return `o tipo ${classe} usou magia!`;  
        } 
        if (classe === "ninja") {
            return `o tipo ${classe} usou shuriken!`;
        } else {
            return `Classe ${classe} não reconhecida.`;
        }
    }
}

let jogador1 = new jogador("Aragorn", 87, "ninja");
console.log(jogador1.tipoAtaque(jogador1.classe));