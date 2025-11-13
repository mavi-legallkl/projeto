const mysql = require("mysql2")

//criar uma variavel para conexao com o banco
const conn = mysql.createConnection({
host: "localhost",
port : "3306",
database: "supermercado",
user: "root",
password: "usbw"
})

// conecta ao banco de dados, ou tentar plo menos
conn.connect( (erro) => {
if(erro){
    console.log(erro)
}
else{
    console.log("conectando com sucesso");
}
})

module.exports = conn;