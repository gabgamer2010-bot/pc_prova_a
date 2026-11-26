
// Função responsável pelo login do usuário
async function initializeLogin() {

    // Recebe o email e a senha digitados
    var email = document.getElementById('emailLogin').value
    var senha = document.getElementById('senhaLogin').value

    try {

        // Busca os usuários cadastrados no JSON
        const response = await fetch('./engine/users.json')
        const users = await response.json()

        // Confere se o email e a senha estão corretos
        const userValided = users.find(u =>
            u.email === email
            &&
            u.senha === senha)

        if (userValided) {

            // Armazena os dados do usuário conectado
            localStorage.setItem("usuarioAtual", JSON.stringify(userValided))

            // Redireciona para o dashboard
            window.location.href = './dashboard.html'

        } else {

            // Mensagem caso os dados estejam incorretos
            alert('Email ou senha incorretos.')
        }

    } catch (e) {

        // Mostra possíveis erros no console
        console.error(e)
        alert('Erro ao carregar os dados dos usuarios.')
    }
}


// Função responsável por exibir os dados do usuário
async function storageUsersInfo() {

    // Recupera os dados armazenados no login
    const userLoged = JSON.parse(localStorage.getItem('usuarioAtual'))

    // Verifica se existe um usuário conectado
    if (userLoged === null) {

        window.location.href = './index.html'

    } else {

        // Verifica se o usuário possui uma foto de perfil
        if (userLoged.photoUrl != "") {

            document.getElementById("login-img").innerHTML =
                `<img src="${userLoged.photoUrl}" class="img-fluid rounded-start" alt="${userLoged.email}" width="100%">`

        } else {

            // Utiliza a logo caso não exista uma foto
            document.getElementById("login-img").innerHTML =
                `<img src="./assets/logo_claro.png" class="img-fluid rounded-start" alt="Logo" width="100%">`
        }

        // Exibe o nome e o email do usuário
        document.getElementById("login-name").innerText = userLoged.name
        document.getElementById("login-email").innerText = userLoged.email

        // Exibe a data atual
        document.getElementById("login-date").innerText =
            new Date().toLocaleDateString('pt-BR')


        // Criação do extrato de compras
        let extrato = `<ol class="list-group list-group-numbered">`


        // Primeira transação do JSON
        extrato += `<li class="list-group-item d-flex justify-content-between align-items-start">`
        extrato += `<div class="ms-2 me-auto">`
        extrato += `<div class="fw-bold">${userLoged.extrato[0].descricao}</div>`
        extrato += `${userLoged.extrato[0].data}`
        extrato += `</div>`
        extrato += `<span class="badge text-bg-primary rounded-pill">R$ ${userLoged.extrato[0].valor}</span>`
        extrato += `</li>`


        // Segunda transação do JSON
        extrato += `<li class="list-group-item d-flex justify-content-between align-items-start">`
        extrato += `<div class="ms-2 me-auto">`
        extrato += `<div class="fw-bold">${userLoged.extrato[1].descricao}</div>`
        extrato += `${userLoged.extrato[1].data}`
        extrato += `</div>`
        extrato += `<span class="badge text-bg-primary rounded-pill">R$ ${userLoged.extrato[1].valor}</span>`
        extrato += `</li>`


        // Terceira transação do JSON
        extrato += `<li class="list-group-item d-flex justify-content-between align-items-start">`
        extrato += `<div class="ms-2 me-auto">`
        extrato += `<div class="fw-bold">${userLoged.extrato[2].descricao}</div>`
        extrato += `${userLoged.extrato[2].data}`
        extrato += `</div>`
        extrato += `<span class="badge text-bg-primary rounded-pill">R$ ${userLoged.extrato[2].valor}</span>`
        extrato += `</li>`

        extrato += `</ol>`

        // Exibe o extrato no dashboard
        document.getElementById("login-extrato").innerHTML = extrato

        // Mostra o extrato no console
        console.log(extrato)
    }
}
