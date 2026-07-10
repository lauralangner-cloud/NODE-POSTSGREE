import pg from 'pg';
const { Client } = pg;

const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'root',
    database: 'escola_db'
});

const client = require('./db');

async function alunosAcimaMedia() {
  try {
    // 1. Buscar média
    const mediaResult = await client.query(
      'SELECT AVG(nota) AS media FROM alunos'
    );

    const media = parseFloat(mediaResult.rows[0].media);

    console.log(`Média da turma: ${media.toFixed(2)}\n`);

    // 2. Buscar alunos acima da média
    const alunosResult = await client.query(
      'SELECT nome, nota FROM alunos WHERE nota > $1',
      [media]
    );

    // 3. Mostrar alunos
    alunosResult.rows.forEach(aluno => {
      console.log(`${aluno.nome} - ${aluno.nota}`);
    });

    // 4. Total
    console.log(`\n${alunosResult.rows.length} alunos acima da média`);

  } catch (err) {
    console.error('Erro:', err);
  } finally {
    client.end();
  }
}

alunosAcimaMedia();