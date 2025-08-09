let vitorias = 70;
let derrotas = 55;
let saldoVitorias = 0;
let nivel = "";

function ranking(vitorias, derrotas) {
    return vitorias - derrotas;
}

saldoVitorias = ranking(vitorias, derrotas);

if (saldoVitorias <= 10) {
    nivel = "FERRO"
    console.log(`O Herói tem de saldo de ${saldoVitorias} vitórias e está no nível de ${nivel}`);
}
else if (saldoVitorias >= 11 && saldoVitorias <= 20) {
    nivel = "BRONZE"
    console.log(`O Herói tem de saldo de ${saldoVitorias} vitórias e está no nível de ${nivel}`);
}
else if (saldoVitorias >= 21 && saldoVitorias <= 50) {
    nivel = "PRATA"
    console.log(`O Herói tem de saldo de ${saldoVitorias} vitórias e está no nível de ${nivel}`);
}
else if (saldoVitorias >= 51 && saldoVitorias <= 80) {
    nivel = "OURO"
    console.log(`O Herói tem de saldo de ${saldoVitorias} vitórias e está no nível de ${nivel}`);
}
else if (saldoVitorias >= 81 && saldoVitorias <= 90) {
    nivel = "DIAMANTE"
    console.log(`O Herói tem de saldo de ${saldoVitorias} vitórias e está no nível de ${nivel}`);
}
else if (saldoVitorias >= 91 && saldoVitorias <= 100) {
    nivel = "LENDÁRIO"
    console.log(`O Herói tem de saldo de ${saldoVitorias} vitórias e está no nível de ${nivel}`);
}
else if (saldoVitorias >= 101) {
    nivel = "IMORTAL"
    console.log(`O Herói tem de saldo de ${saldoVitorias} vitórias e está no nível de ${nivel}`);
}