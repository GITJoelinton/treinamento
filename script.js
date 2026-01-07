const form = document.getElementById('form');
const lista = document.getElementById('lista');

const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const telefoneInput = document.getElementById('telefone');

let clientes = [];

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const cliente = {
        nome: nomeInput.value.trim(),
        email: emailInput.value.trim(),
        telefone: telefoneInput.value.trim()
    };

    if (cliente.nome !== '') {
        clientes.push(cliente);
        mostrarClientes();
        form.reset();
    }
});

function mostrarClientes() {
    lista.innerHTML = '';

    clientes.forEach(function (cliente) {
        const li = document.createElement('li');
        li.textContent = `${cliente.nome} | ${cliente.email} | ${cliente.telefone}`;
        lista.appendChild(li);
    });
}
