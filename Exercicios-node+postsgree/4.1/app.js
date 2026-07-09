import pg from 'pg';
const { Client } = pg;

const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'root',
    database: 'escola_db'
});

async function main() {
    try {
        await client.connect();

        const total = await client.query('SELECT COUNT(*) FROM alunos');
        console.log(`Total de alunos: ${total.rows[0].count}`);

        const media = await client.query('SELECT AVG(nota) FROM alunos');
        console.log(`Média geral da turma: ${Number(media.rows[0].avg).toFixed(2)}`);

        const maiorNota = await client.query('SELECT nome, nota FROM alunos ORDER BY nota DESC LIMIT 1');
        console.log(`Maior nota: ${Number(maiorNota.rows[0].nota)}`)

        const menorNota = await client.query('SELECT nome, nota FROM alunos ORDER BY nota ASC  LIMIT 1;');
        console.log(`Menor nota: ${Number(menorNota.rows[0].nota)}`)

    } catch (erro) {
        console.log('❌ Erro:', erro.message);
    } finally {
        await client.end();
    }
}

main();