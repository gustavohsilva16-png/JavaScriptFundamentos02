for(let i =1; i <= 5; i++)
{
     console.log(i)
}

for(let i = 10; i >= 1; i--)
{
console.log(i)
}


for(let i = 1; i < 20; i++)
{console.log(`5 X ${i} = ${5 * i}`)}



for(let Hora = 0; Hora <= 23; Hora ++){

    for(let minuto = 0; minuto <= 59; minuto ++)

console.log(`Hora: ${Hora } : ${ minuto}`)
}

for(let i = 1; i <= 10; i ++)
{
    if(i == 5){
        continue;
    }
    console.log(i)

}


for(let i = 1; i <= 10; i ++)
{
    if(i == 6){
        break;
    }
    console.log(i)

}

let soma = 0;

for(let i = 1; i <=10; i++)
{soma += i}

console.log(`Soma fina e: ${soma}`)

let numero = 1;

while(numero <= 10){
    console.log(numero);
    numero++;
}