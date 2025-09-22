const contatos = [];

document.getElementById('cadastrar').addEventListener('click', function () {
    const nome = document.getElementById('nome').value.trim();
    const numero = document.getElementById('numero').value.trim();

    if (nome === '' || numero === '' ) {
        alert('Preencha ambos os campos!');
        return;
    }


    contatos.push({nome, numero});
    atualizarTabela();
    document.getElementById('nome').value = '';
    document.getElementById('numero').value = '';
    document.getElementById('nome').focus();
});


function atualizarTabela() {
    const tbody = document.getElementById('contatosTable').querySelector('tbody');
    tbody.innerHTML = '';
    contatos.forEach((contato, idx) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${idx + 1}</td>
            <td>${contato.nome}</td>
            <td>${contato.numero}</td>
        `;
        tbody.appendChild(row);
    });
}

document.getElementById('numero').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 0) {
        value = '(' + value;
    }

    if (value.length > 3) {
        value = value.slice(0, 3) + ')' + value.slice(3);
    }

    if (value.length > 10) {
        value = value.slice(0, 10) + '-' + value.slice(10);
    }
    e.target.value = value;
});