// import {readlineSync} from "readline-sync"


function sum(num1, num2){
    return num1 + num2;
}

function prime(num){
    if(num <= 1){
        return false
    }
    for(let i = 2; i < Math.sqrt(num); i ++){
        if(num % i === 0){
            return false
        }
    }
    return true
}


async function getCryptoPrice(coin) {
    const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=usd`)
    const data = await response.json()
    console.log(data)
}

// (async function main() {
//     let data = await getCryptoPrice("bitcoin")
//     console.log(data)
// })()

// const userProblem = readlineSync.question("Ask me Anything --> ")
// console.log(userProblem)
getCryptoPrice("bitcoin")