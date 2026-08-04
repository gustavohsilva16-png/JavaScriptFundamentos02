let Alunas = ["Arthur", "Felipe", "Sandra", "João"];

console.log(Alunas[0]);

let frutas = [
"Maçã",
"Banana",
"Uva",
"Morango"
]

console.log("Quantidade de frutas: ", frutas.length);

for(let i = 0; i < frutas.length; i++)
{console.log(frutas[i])


}

console.log(frutas);
frutas.push("kiwi");
console.log(frutas);

frutas.pop();
console.log(frutas);

frutas.unshift("melancia");
console.log(frutas); ['Melancia', 'Maça', 'Banana', 'Uva', 'Morango']