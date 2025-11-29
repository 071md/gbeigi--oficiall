// essa porra vai fazer as folhas cairem
const leavesContainer = document.getElementById('leaves');
const leafTypes = ['leaf--v1', 'leaf--v2', 'leaf--v3', 'leaf--v4'];
const totalLeaves = 15;


for (let i = 0; i < totalLeaves; i++) {
  const leafWrap = document.createElement('div');
  leafWrap.classList.add('leaf-wrap', 'leaf-fall');
  leafWrap.style.setProperty('--sway', `${Math.random() * 100 - 50}px`);
  leafWrap.style.setProperty('--fallDur', `${6 + Math.random() * 8}s`);
  leafWrap.style.setProperty('--spinDur', `${4 + Math.random() * 10}s`);
  leafWrap.style.top = `${Math.random() * -20}vh`;
  leafWrap.style.left = `${Math.random() * 100}vw`;


  const leaf = document.createElement('div');
  leaf.classList.add('leaf', leafTypes[Math.floor(Math.random() * leafTypes.length)]);
  leaf.style.setProperty('--size', `${20 + Math.random() * 30}px`);


  leafWrap.appendChild(leaf);
  leavesContainer.appendChild(leafWrap);
}

const tabs = document.querySelectorAll('.tab');
const sections = document.querySelectorAll('main section');


tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    sections.forEach(sec => sec.classList.remove('active'));
    const target = document.getElementById(tab.dataset.target);
    if(target) target.classList.add('active');


    tabs.forEach(t => t.removeAttribute('aria-current'));
    tab.setAttribute('aria-current','page');
  });
});


// essa porra vai compartilhar o site, não se esqueça sua burra
const shareBtn = document.getElementById('shareBtn');
shareBtn.addEventListener('click', async () => {
  if(navigator.share){
    try{
      await navigator.share({
        title:'Gbe Igi',
        text:'Confira o site Gbe Igi sobre educação ambiental!',
        url: window.location.href
      });
    } catch(err){
      alert('Não foi possível compartilhar.');
    }
  } else {
    alert('Seu navegador não suporta compartilhamento.');
  }
});


const quizBox = document.getElementById('quizBox');
const userNameInput = document.getElementById('userName');
let currentUser = null;


const questions = [
  {
    q: "Qual ação contribui para reduzir o lixo plástico no ambiente?",
    options: [
      "Usar garrafas reutilizáveis",
      "Utilizar produtos descartáveis diariamente",
      "Jogar plásticos no lixo comum sem separar"
    ],
    answer: 0
  },
  {
    q: "O que significa reciclar?",
    options: [
      "Transformar materiais usados em novos produtos",
      "Acumular lixo em casa",
      "Enterrar resíduos no solo"
    ],
    answer: 0
  },
  {
    q: "Qual é uma fonte de energia renovável?",
    options: [
      "Energia eólica",
      "Carvão mineral",
      "Gás natural"
    ],
    answer: 0
  },
  {
    q: "O que a coleta seletiva faz?",
    options: [
      "Separa resíduos para tratamento adequado",
      "Mistura todos os tipos de lixo",
      "Queima materiais para reduzir volume"
    ],
    answer: 0
  },
  {
    q: "Por que preservar florestas é importante?",
    options: [
      "Mantêm o equilíbrio do clima",
      "Aumentam a produção de lixo",
      "Diminuem a quantidade de oxigênio"
    ],
    answer: 0
  },
  {
    q: "O que é poluição do ar?",
    options: [
      "Presença de substâncias tóxicas na atmosfera",
      "Apenas fumaça saindo de carros",
      "Ar frio entrando em cidades"
    ],
    answer: 0
  },
  {
    q: "Qual atitude ajuda a economizar água?",
    options: [
      "Fechar a torneira enquanto escova os dentes",
      "Deixar a mangueira ligada continuamente",
      "Tomar banhos muito longos"
    ],
    answer: 0
  },
  {
    q: "O que é biodiversidade?",
    options: [
      "Variedade de espécies presentes em um ambiente",
      "Quantidade de lixo produzido em uma cidade",
      "Número de árvores em uma rua"
    ],
    answer: 0
  },
  {
    q: "Por que jogar óleo no ralo é ruim?",
    options: [
      "Contamina a água e entope encanamentos",
      "Ajuda a limpar o cano",
      "Aumenta a pressão da água"
    ],
    answer: 0
  },
  {
    q: "Qual atitude ajuda no cuidado com o planeta?",
    options: [
      "Plantar árvores",
      "Jogar lixo na rua",
      "Deixar luzes acesas o dia inteiro"
    ],
    answer: 0
  },
  {
    q: "Qual é o impacto do desmatamento na biodiversidade?",
    options: [
      "Reduz a variedade de espécies",
      "Aumenta a biodiversidade",
      "Não tem efeito"
    ],
    answer: 0
  },
  {
    q: "O que é consumo consciente?",
    options: [
      "Comprar somente o necessário",
      "Comprar sem limites",
      "Evitar produtos recicláveis"
    ],
    answer: 0
  },
  {
    q: "Qual prática ajuda a reduzir a poluição do ar?",
    options: [
      "Usar transporte público ou bicicleta",
      "Usar carro sozinho todos os dias",
      "Queimar lixo em casa"
    ],
    answer: 0
  },
  {
    q: "O que significa energia limpa?",
    options: [
      "Energia que não polui o ambiente",
      "Energia de combustíveis fósseis",
      "Energia que custa pouco"
    ],
    answer: 0
  },
  {
    q: "Como podemos reduzir o desperdício de alimentos?",
    options: [
      "Planejando as refeições e armazenando corretamente",
      "Comprando mais do que precisamos",
      "Jogando sobras no lixo"
    ],
    answer: 0
  },
  {
    q: "Por que conservar rios e lagos é importante?",
    options: [
      "Mantém a água potável e a vida aquática",
      "Serve apenas para lazer",
      "Não faz diferença"
    ],
    answer: 0
  },
  {
    q: "Qual atitude ajuda a diminuir a emissão de gases do efeito estufa?",
    options: [
      "Plantar árvores e economizar energia",
      "Aumentar o uso de carros particulares",
      "Queimar combustível em excesso"
    ],
    answer: 0
  },
  {
    q: "O que é compostagem?",
    options: [
      "Transformar restos de comida em adubo",
      "Queimar lixo orgânico",
      "Jogar restos de comida no rio"
    ],
    answer: 0
  },
  {
    q: "Qual material é reciclável?",
    options: [
      "Vidro, papel e alumínio",
      "Restos de comida",
      "Lixo hospitalar"
    ],
    answer: 0
  },
  {
    q: "Por que economizar energia elétrica é importante?",
    options: [
      "Reduz o impacto ambiental e o consumo de recursos",
      "Aumenta a conta de luz",
      "Não faz diferença"
    ],
    answer: 0
  }
];



let currentQuestion = 0;

const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizProgress = document.querySelector('.quiz-progress > div');
const quizResult = document.getElementById('quizResult');


const startQuizBtn = document.getElementById('startQuizBtn');
startQuizBtn.addEventListener('click', () => {
  const name = userNameInput.value.trim();
  if (!name) {
    alert("Por favor, insira seu nome para participar do quiz.");
    return;
  }
  currentUser = { name, points: 0 };
  document.getElementById('quizStartBox').style.display = 'none';
  quizBox.style.display = 'block';
  currentQuestion = 0;
  showQuestion();
});

function showQuestion(){
  if(currentQuestion >= questions.length){
    finishQuiz();
    return;
  }
  const q = questions[currentQuestion];
  quizQuestion.textContent = q.q;
  quizOptions.innerHTML = '';
  q.options.forEach((opt,i)=>{
    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectOption(i));
    quizOptions.appendChild(btn);
  });
  quizProgress.style.width = `${(currentQuestion / questions.length)*100}%`;
}


function selectOption(i){
  if(i === questions[currentQuestion].answer){
    currentUser.points += 1;
  }
  currentQuestion++;
  showQuestion();
}


const rankingBody = document.getElementById('rankingBody');
const API_URL = 'http://localhost:3000';


async function finishQuiz(){
  quizQuestion.textContent = "Quiz finalizado!";
  quizOptions.innerHTML = '';
  quizProgress.style.width = '100%';
  quizResult.textContent = `${currentUser.name}, você fez ${currentUser.points} ponto(s)!`;


  try {
    // Salva a merda da pontuação no servidor
    await fetch(`${API_URL}/save-score`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: currentUser.name, points: currentUser.points })
    });

    const res = await fetch(`${API_URL}/get-ranking`);
    const ranking = await res.json();
    rankingBody.innerHTML = '';
    ranking.forEach((u,i)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${i+1}</td><td>${u.name}</td><td>${u.points}</td>`;
      rankingBody.appendChild(tr);
    });
  } catch(err){
    console.error('Erro ao salvar/atualizar ranking:', err);
  }
}


// essa porra vai carregar o rankin, não se esqueça sua burra do caralho🤬
updateRankingOnLoad();
async function updateRankingOnLoad(){
  try{
    const res = await fetch(`${API_URL}/get-ranking`);
    const ranking = await res.json();
    rankingBody.innerHTML = '';
    ranking.forEach((u,i)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${i+1}</td><td>${u.name}</td><td>${u.points}</td>`;
      rankingBody.appendChild(tr);
    });
  } catch(err){
    console.error('Erro ao carregar ranking:', err);
  }
}


const feedbackForm = document.getElementById('feedbackForm');
const fbMsg = document.getElementById('fbMsg');


feedbackForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('fbName').value.trim();
  const email = document.getElementById('fbEmail').value.trim();
  const message = document.getElementById('fbMessage').value.trim();


  try{
    const res = await fetch(`${API_URL}/send-feedback`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({name,email,message})
    });
    const data = await res.json();
    if(data.success){
      fbMsg.textContent = 'Feedback enviado!';
      feedbackForm.reset();
    } else {
      fbMsg.textContent = 'Erro ao enviar feedback.';
    }
  } catch(err){
    fbMsg.textContent = 'Erro de conexão.';
  }
});


