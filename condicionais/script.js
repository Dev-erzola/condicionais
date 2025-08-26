function verificabtn(nome, idade){
    if(idade >= 18){
        return `Olá, ${nome}. Você é maior de idade!`;
    }else{
        return `Olá, ${nome}. Você é menor de idade!`;
    }

    function passadeano(){
        var val1 = document.getElementById("valor1").value;
        var val2 = document.getElementById("valor2").value;
        var val3 = document.getElementById("valor3").value;

        result = 3 / (val1+val2+val3)

        if(result >=5){
            return `Ta Aprovado`
        } else if(result >=4) {
            return `Recuperação`
        } else {
            return `Reprovação`
        }
    }
}