# App

Gympass Style App.

## RFs (Requisitos funcionais)

- [ x ] Deve ser possivel se cadastrar;
- [ x ] Deve ser possivel se autenticar;
- [ x ] Deve ser possivel obter o perfil de um usuario logado;
- [ x ] Deve ser possivel obter o numero de check-ins realizados pelo usuario logado;
- [ x ] Deve ser possivel o usuario obter seu historico de check-ins;
- [ x ] Deve ser possivel o usuario buscar academias proximas (até 10 km);
- [ x ] Deve ser possivel o usuario buscar academias pelo nome;
- [ x ] Deve ser possivel o usuario realizar check-in em uma academia;
- [ x ] Deve ser possivel validar o check-in de um usuario;
- [ x ] Deve ser possivel cadastrar uma academia;


## RN (Regras de Negocio)

- [ x ] O usuario nao deve poder se cadastrar com um email duplicado;
- [ x ] O usuario nao pode fazer 2 check-ins no mesmo dia;
- [ x ] O usuario nao pode fazer check-in se nao estiver perto (100m) da academia;
- [ ] O check-in so pode ser validado ate 20 minutos apos criado;
- [ ] O check-in so pode ser validado por administradores;
- [ ] Academias so pode ser cadastrada por administradores;

## RNFs (Requisitos nao funcionais)

- [ x ] A senha do usuario precisa estar cadastrada;
- [ x ] Os dados da aplicacao precisam estar persistidos em um banco PostgreSQL;
- [ x ] Todas as listas de dados precisam estar paginadas com 20 itens por pagina;
- [ ] Usuario deve ser identificado por um JWT (JSON Web Token);