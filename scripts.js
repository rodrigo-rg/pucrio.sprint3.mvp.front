/*
  --------------------------------------------------------------------------------------
  Obtém a lista de exercícios e suas anotações.
  --------------------------------------------------------------------------------------
*/
const getAnotacoes = async () => {
  let url = 'http://127.0.0.1:5000/anotacoes';
  fetch(url, {
    method: 'get',
  })
    .then((response) => response.json())
    .then((data) => {
      data.exercicios.forEach(e =>
        e.anotacoes.forEach(a =>
          insertList(
            a.anotacao_id,
            e.exercicio_nome,
            a.data_execucao,
            a.serie,
            a.repeticoes,
            a.carga,
            a.comentario)
        )
      )
    })
    .catch((error) => {
      console.error('Error:', error);
      alert("Falha ao carregar anotações. Tente novamente.");
    });
}


/*
  --------------------------------------------------------------------------------------
  Limpa o formulário de entrada de dados.
  --------------------------------------------------------------------------------------
*/
const clnForm = () => {
  document.getElementById("anotacaoId").value = "";
  document.getElementById("newExercicioNome").value = "";
  document.getElementById("newDataExecucao").value = "";
  document.getElementById("newSerie").value = "";
  document.getElementById("newRepeticoes").value = "";
  document.getElementById("newCarga").value = "";
  document.getElementById("newComentario").value = "";

  // Atualiza o título da operação
  document.querySelector(".tituloOperacao").innerText = "Nova Anotação";
  // Oculta o botão de salvar atualização
  document.querySelector(".updBtn").style.display = "none";
  // Mostra o botão de adicionar nova anotação
  document.querySelector(".addBtn").style.display = "inline-block";
  // Habilita o campo do nome do exercício
  document.getElementById("newExercicioNome").disabled = false;
}

/*
  --------------------------------------------------------------------------------------
  Função para carregar uma citação aleatória do Chuck Norris
  --------------------------------------------------------------------------------------
  */
const getChuckNorrisQuote = async () => {
  let url = 'https://api.chucknorris.io/jokes/random';
  fetch(url, {
    method: 'get',
  })
    .then((response) => response.json())
    .then((data) => {
      document.getElementById("chuckNorrisQuote").innerText = data.value;
    })
    .catch((error) => {
      console.error('Error:', error);
      document.getElementById("chuckNorrisQuote").innerText = "Não foi possível carregar a citação.";
    });
}


/*
  --------------------------------------------------------------------------------------
  Carregamento inicial dos dados
  --------------------------------------------------------------------------------------
*/
getAnotacoes()
clnForm()
getChuckNorrisQuote()


/*
  --------------------------------------------------------------------------------------
  Obtém da API os dados de uma Anotação específica.
  --------------------------------------------------------------------------------------
*/
const getAnotacao = async (id) => {
  let url = 'http://127.0.0.1:5000/anotacao?id=' + id;
  fetch(url, {
    method: 'get',
  })
  .then((response) => response.json())
  .then((data) => {
    const a = data;
    document.getElementById("anotacaoId").value = a.anotacao_id;
    document.getElementById("newExercicioNome").value = a.exercicio_nome;
    // Converte a data de aaaa-mm-dd para dd/mm/aaaa antes de exibir no input
    const [dia, mes, ano] = a.data_execucao.split('/');
    document.getElementById("newDataExecucao").value = `${ano}-${mes}-${dia}`;
    document.getElementById("newSerie").value = a.serie;
    document.getElementById("newRepeticoes").value = a.repeticoes;
    document.getElementById("newCarga").value = a.carga;
    document.getElementById("newComentario").value = a.comentario;

    // Atualiza o título da operação
    document.querySelector(".tituloOperacao").innerText = "Editar Anotação";
    // Mostra o botão de salvar atualização
    document.querySelector(".updBtn").style.display = "inline-block";
    // Oculta o botão de adicionar nova anotação
    document.querySelector(".addBtn").style.display = "none";
    // Desabilita o campo do nome do exercício
    document.getElementById("newExercicioNome").disabled = true;
  })
  .catch((error) => {
    console.error('Error:', error);
    alert("Falha ao carregar anotação. Tente novamente.");
  });
}


/*
  --------------------------------------------------------------------------------------
  Função para adicionar uma nova anotação via API
  --------------------------------------------------------------------------------------
*/
const postAnotacao = async (inputExercicioNome, inputDataExecucao, inputSerie, inputRepeticoes, inputCarga, inputComentario) => {
  const formData = new FormData();
  formData.append('exercicio_nome', inputExercicioNome);
  formData.append('data_execucao', inputDataExecucao);
  formData.append('serie', inputSerie);
  formData.append('repeticoes', inputRepeticoes);
  formData.append('carga', inputCarga);
  formData.append('comentario', inputComentario);

  let url = 'http://127.0.0.1:5000/anotacao';
    const response = await fetch(url, {
      method: 'post',
      body: formData
    })
    if (!response.ok) {
        throw new Error('Erro ao adicionar anotação. Verifique os dados e tente novamente.');
    }
    const data = await response.json();
    return data.anotacao_id;

}


/*
  --------------------------------------------------------------------------------------
  Função para adicionar uma nova anotação
  --------------------------------------------------------------------------------------
*/
const novaAnotacao = () => {
  let inputExercicioNome = document.getElementById("newExercicioNome").value;
    // Converte de aaaa-mm-dd para dd/mm/aaaa, que é o formato aceito pela API.
  let [ano, mes, dia] = document.getElementById("newDataExecucao").value.split("-");
  let inputDataExecucao = `${dia}/${mes}/${ano}`;
  let inputSerie = document.getElementById("newSerie").value;
  let inputRepeticoes = document.getElementById("newRepeticoes").value;
  let inputCarga = document.getElementById("newCarga").value;
  let inputComentario = document.getElementById("newComentario").value;
  
  if (inputExercicioNome === '' || inputDataExecucao === '' || inputSerie === '' ||
      inputRepeticoes === '' || inputCarga === '') {
    alert("Preencha todos os campos!");
  } else if (isNaN(inputSerie) || isNaN(inputRepeticoes) || isNaN(inputCarga)) {
    alert("Campos numéricos precisam ser números!");
  } else {
    postAnotacao(inputExercicioNome, inputDataExecucao, inputSerie, inputRepeticoes, inputCarga, inputComentario)
    .then(anotacaoId => {
      insertList(anotacaoId, inputExercicioNome, inputDataExecucao, inputSerie, inputRepeticoes, inputCarga, inputComentario);
      alert("Item adicionado!");
    })
    .catch(error => {
      console.error('Error:', error);
      alert('Erro ao adicionar anotação. Verifique os dados e tente novamente.');
    });
  }
}

/*
  --------------------------------------------------------------------------------------
  Função para inserir um item no grid de Anotações
  --------------------------------------------------------------------------------------
*/
const insertList = (anotacao_id,exercicio_nome,data_execucao,serie,repeticoes,carga,comentario) => {
  var item = [exercicio_nome,data_execucao,serie,repeticoes,carga,comentario];
  var table = document.getElementById('myTable');
  var row = table.insertRow();

  for (var i = 0; i < item.length; i++) {
    var cel = row.insertCell(i);
    cel.textContent = item[i];
  }
  // Adiciona na última coluna o botão de carregar a anotação.
  insertButton(row.insertCell(-1), "load");
  // Adiciona na última coluna o botão de excluir a anotação.
  insertButton(row.insertCell(-1), "del")

  row.setAttribute('anotacao_id', anotacao_id);
}


/*
  --------------------------------------------------------------------------------------
  Função para atualizar um item no grid de Anotações
  --------------------------------------------------------------------------------------
*/
const updateList = (anotacao_id,data_execucao,serie,repeticoes,carga,comentario) => {
  var item = [data_execucao,serie,repeticoes,carga,comentario];
  var table = document.getElementById('myTable');
  var rows = table.getElementsByTagName('tr');
  var row;

  // Encontra a linha correspondente ao anotacao_id
  for (var i = 1; i < rows.length; i++) { // Começa de 1 para pular o cabeçalho
    if (rows[i].getAttribute('anotacao_id') == anotacao_id) {
      row = rows[i];
      break;
    }
  }

  // Atualiza as células da linha
  for (var i = 0; i < item.length; i++) {
    var cel = row.cells[i+1]; // +1 para pular a coluna do nome do exercício
    cel.textContent = item[i];
  }
}


/*
  --------------------------------------------------------------------------------------
  Função para criar o botão load e del em um item no grid de Anotações
  --------------------------------------------------------------------------------------
*/
const insertButton = (parent, operacao) => {
  let span = document.createElement("span");
  let txt;
  if (operacao === "load") {
    txt = document.createTextNode("\u25cb");
    span.className = "loadBtn";
    span.onclick = handleLoadClick;
  } else if (operacao === "del") {
    txt = document.createTextNode("\u00d7");
    span.className = "delBtn";
    span.onclick = handleDelClick;
  }
  span.appendChild(txt);
  parent.appendChild(span);
}

function handleLoadClick(event) {
  let div = event.target.parentElement.parentElement;
  const anotacao_id = div.getAttribute('anotacao_id');
  getAnotacao(anotacao_id);
}

function handleDelClick(event) {
  let div = event.target.parentElement.parentElement;
  const anotacao_id = div.getAttribute('anotacao_id');
  if (confirm("Você tem certeza?")) {
    div.remove()
    deleteItem(anotacao_id)
    alert("Removido!")
  }
}


/*
  --------------------------------------------------------------------------------------
  Função para atualizar uma Anotação via API
  --------------------------------------------------------------------------------------
*/
const putAnotacao = async (anotacao_id, inputDataExecucao, inputSerie, inputRepeticoes, inputCarga, inputComentario) => {
  const formData = new FormData();
  formData.append('id', anotacao_id);
  formData.append('data_execucao', inputDataExecucao);
  formData.append('serie', inputSerie);
  formData.append('repeticoes', inputRepeticoes);
  formData.append('carga', inputCarga);
  formData.append('comentario', inputComentario);
  let url = 'http://127.0.0.1:5000/anotacao';
    const response = await fetch(url, {
      method: 'put',
      body: formData
    })
    if (!response.ok) {
        console.error('Error:', response.statusText);
        throw new Error('Erro ao atualizar anotação. Verifique os dados e tente novamente.');
    }
    const data = await response.json();
    return data.id;
  }


/*
  --------------------------------------------------------------------------------------
  Função para atualizar uma Anotação
  --------------------------------------------------------------------------------------
*/
const atualizaAnotacao = () => {
  let anotacao_id = document.getElementById("anotacaoId").value;
    // Converte de aaaa-mm-dd para dd/mm/aaaa, que é o formato aceito pela API.
  let [ano, mes, dia] = document.getElementById("newDataExecucao").value.split("-");
  let inputDataExecucao = `${dia}/${mes}/${ano}`;
  let inputSerie = document.getElementById("newSerie").value;
  let inputRepeticoes = document.getElementById("newRepeticoes").value;
  let inputCarga = document.getElementById("newCarga").value;
  let inputComentario = document.getElementById("newComentario").value;
  if (inputDataExecucao === '' || inputSerie === '' ||
      inputRepeticoes === '' || inputCarga === '') {
    alert("Preencha todos os campos!");
  } else if (isNaN(inputSerie) || isNaN(inputRepeticoes) || isNaN(inputCarga)) {
    alert("Campos numéricos precisam ser números!");
  } else {
    putAnotacao(anotacao_id, inputDataExecucao, inputSerie, inputRepeticoes, inputCarga, inputComentario)
    .then(anotacaoId => {
      updateList(anotacaoId, inputDataExecucao, inputSerie, inputRepeticoes, inputCarga, inputComentario);
      alert("Item atualizado!");
    })
    .catch(error => {
      console.error('Error:', error);
      alert('Erro ao atualizar anotação. Verifique os dados e tente novamente.');
    });
  }
}

/*
  --------------------------------------------------------------------------------------
  Função para deletar uma Anotação via API
  --------------------------------------------------------------------------------------
*/
const deleteItem = (anotacao_id) => {
  const formData = new FormData();
  formData.append('id', anotacao_id);
  let url = 'http://127.0.0.1:5000/anotacao?id=' + anotacao_id;
  fetch(url, {
    method: 'delete'
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error('Error:', error);
    });
}