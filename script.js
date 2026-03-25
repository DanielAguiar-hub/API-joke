// ============================================
// 🏋️ EXERCÍCIO: Promises e Async/Await
// Daniel, preencha cada desafio abaixo.
// Abra o index.html no navegador e veja o console (F12).
// ============================================

/* =============================================
   🟢 DESAFIO 1 — Sua primeira Promise
   ============================================= */
/*
function pedirLancheV1(){
    return new Promise((resolve, reject) => {
        console.log('👨‍🍳 Cozinheiro começou a fazer o lanche...')
        setTimeout(function(){
            resolve('🍔 Lanche pronto!')
        }, 2000)
    })
}

pedirLancheV1().then(function(mensagem){
    console.log("Desafio 1 Concluído:", mensagem)
})
*/

/* =============================================
   🟢 DESAFIO 2 — Reescrevendo com async/await
   ============================================= */
/*
function pedirLancheV2(){
    return new Promise((resolve, reject) => {
        console.log('👨‍🍳 Cozinheiro começou a fazer o lanche...')
        setTimeout(function(){
            resolve('🍔 Lanche pronto!')
        }, 2000)
    })
}

async function executarDesafio2() {
    const resultado = await pedirLancheV2()
    console.log("Desafio 2 Concluído:", resultado)
}

// executarDesafio2()
*/

/* =============================================
   🟡 DESAFIO 3 — Tratando ERRO (reject)
   ============================================= */
/*
function pedirLancheArriscado(){
    return new Promise((resolve, reject) => {
        console.log('👨‍🍳 Preparando lanche arriscado...')
        setTimeout(function(){
            const sorte = Math.random()
            if (sorte > 0.5){
                resolve('🍔 Lanche pronto, venha retirar')
            }else{
                reject('🔥 Lanche deu errado, queimou')
            }
        }, 3000)
    })
}

async function executarDesafio3(){
    try{
        const resultado = await pedirLancheArriscado()
        console.log("Desafio 3 Concluído (Sucesso):", resultado)
    }catch (erro){
        console.log('Desafio 3 Concluído (Erro tratado):', erro)
    }
}

// executarDesafio3()
*/

/* =============================================
   🟡 DESAFIO 4 — fetch de verdade! (API real)
   ============================================= */

// A função tem o "async" (então o console sabe que tem "await" lá dentro)
async function buscarPiada() {
    // Adicionamos o try/catch pra cobrir TUDO que pode dar errado
    try {
        console.log("Buscando piada no Desafio 4...");

        // O fetch JÁ É a promise! É só colocar o await na frente dele.
        const resposta = await fetch('https://v2.jokeapi.dev/joke/Programming?type=single');

        // .json() também devolve uma promise! (Demora pra traduzir o texto)
        const dados = await resposta.json();

        // E pronto! Os dados já chegaram mastigados pra gente.
        console.log("😂 Piada:", dados.joke);
    } catch (erro) {
        // Se a internet cair, o fetch "grita" um erro sozinho, e cai aqui:
        console.log("❌ Deu erro ao buscar a piada:", erro);
    }
}

// Só chamar a função!
buscarPiada();
