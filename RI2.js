function Cliente(nome, telefoneCelular, email, endereco) {
  this._nome = nome;
  this._telefoneCelular = telefoneCelular;
  this._email = email;
  this._endereco = endereco;

  /// ---------------------------------------------------- ///
  
  this.getNome = function () { return this._nome; };
  this.setNome = function (nome) { this._nome = nome; };

  this.getTelefoneCelular = function () { return this._telefoneCelular; };
  this.setTelefoneCelular = function (telefone) { this._telefoneCelular = telefone; };

  this.getEmail = function () { return this._email; };
  this.setEmail = function (email) { this._email = email; };

  this.getEndereco = function () { return this._endereco; };
  this.setEndereco = function (endereco) { this._endereco = endereco; };

  this.getNomeUpper = function () { return this._nome.toUpperCase(); };
  this.getNomeLower = function () { return this._nome.toLowerCase(); };

  this.getEmailUpper = function () { return this._email.toUpperCase(); };
  this.getEmailLower = function () { return this._email.toLowerCase(); };

  /// ---------------------------------------------------- ///

  this.descricao = function () {
    return (
      '---------------\n' + 'Informações do Cliente:\n' + '---------------\n' + 'Nome: ' + 
      this._nome + '\n' + '---------------\n' + 'Telefone:\n' + 'DDD: ' + this._telefoneCelular.getDDD() + 
      '\n' + 'Número: ' + this._telefoneCelular.getNumero() + '\n' + '---------------\n' + 'Email: ' + 
      this._email + '\n' + '---------------\n' + 'Endereço:\n' + this._endereco.getRua() + ', ' +
      this._endereco.getNumeroE() + '\n' + this._endereco.getCidade() + ' - ' + this._endereco.getUF() + 
      '\n' + '---------------'
    );
  };
}

/// ---------------------------------------------------- ///

function Telefonecelular(ddd, numero) {
  this._ddd = ddd;
  this._numero = numero;

  this.getDDD = function () { return this._ddd; };
  this.setDDD = function (ddd) { this._ddd = ddd; };

  this.getNumero = function () { return this._numero; };
  this.setNumero = function (numero) { this._numero = numero; };

  this.getDDDUpper = function () { return this._ddd.toUpperCase(); };
  this.getDDDLower = function () { return this._ddd.toLowerCase(); };
}

/// ---------------------------------------------------- ///

function Endereco(UF, Cidade, Rua, NumeroE) {
  this._UF = UF;
  this._Cidade = Cidade;
  this._Rua = Rua;
  this._NumeroE = NumeroE;

  this.getUF = function () { return this._UF; };
  this.setUF = function (UF) { this._UF = UF; };

  this.getCidade = function () { return this._Cidade; };
  this.setCidade = function (Cidade) { this._Cidade = Cidade; };

  this.getRua = function () { return this._Rua; };
  this.setRua = function (Rua) { this._Rua = Rua; };

  this.getNumeroE = function () { return this._NumeroE; };
  this.setNumeroE = function (NumeroE) { this._NumeroE = NumeroE; };

  this.getCidadeUpper = function () { return this._Cidade.toUpperCase(); };
  this.getCidadeLower = function () { return this._Cidade.toLowerCase(); };
}

/// ---------------------------------------------------- ///

let telefone1 = new Telefonecelular('11', '9999999');
let endereco1 = new Endereco('SP', 'Sao Paulo', 'Av. Paulista', '987');
let cliente1 = new Cliente('Carlos', telefone1, 'carlos.conrado@app.com', endereco1);

// --- //

let telefone2 = new Telefonecelular('21', '988888888');
let endereco2 = new Endereco('RJ', 'Rio de Janeiro', 'Av. Atlântica', '321');
let cliente2 = new Cliente('Zana', telefone2, 'zana.conrado@app.com', endereco2);

// --- //

let telefone3 = new Telefonecelular('31', '977777777');
let endereco3 = new Endereco('MG', 'Belo Horizonte', 'Av. Afonso Pena', '456');
let cliente3 = new Cliente('Ana', telefone3, 'ana.conrado@app.com', endereco3);

// --- //

let telefone4 = new Telefonecelular('41', '966666666');
let endereco4 = new Endereco('PR', 'Curitiba', 'Rua XV de Novembro', '654');
let cliente4 = new Cliente('Beto', telefone4, 'beto.conrado@app.com', endereco4);

// --- //

let clientes = [cliente1, cliente2, cliente3, cliente4];

/// ---------------------------------------------------- ///

function ordenarClientes(lista) {
  return lista.sort((a, b) => a.getNome().localeCompare(b.getNome()));
}

/// ---------------------------------------------------- ///

console.log("Desordenado: ");
clientes.forEach(c => console.log(c.descricao()));

console.log("\nOrdenado: ");
ordenarClientes(clientes).forEach(c => console.log(c.descricao()));
