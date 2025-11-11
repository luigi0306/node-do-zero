import 'dotenv/config'
// process.env -> todas as variaveis declaradas no .env ficam salvam nesse process.env do node

//import postgres from "postgres"

//require("dotenv").config();

//const http = require("http");
//const { neon } = require("@neondatabase/serverless");

//const sql = neon(process.env.DATABASE_URL);

//////////////////////// OPCAO 2

// db.js (CORRIGIDO com ES Modules)

// Importa e carrega as variáveis de ambiente (.env)
// A biblioteca 'dotenv/config' faz o trabalho de 'require("dotenv").config()'
import 'dotenv/config' 

import { neon } from "@neondatabase/serverless";

// O pacote 'postgres' (que você importou acima) é para outro tipo de conexão.
// Vamos usar o 'neon' que você está instanciando.
// A função neon() retorna o objeto de conexão, que você está nomeando 'sql'.

// **CRUCIAL: Adicionar 'export'** para que o outro arquivo possa importar { sql }
export const sql = neon(process.env.DATABASE_URL); 

// Linhas removidas:
// import postgres from "postgres"
// require("dotenv").config();
// const http = require("http");
