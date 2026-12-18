// IMPORTANT: Add your WhatsApp number below before publishing.
// Use country code + number only, without +, spaces or dashes.
// Example format for India: 91XXXXXXXXXX
const WHATSAPP_NUMBER = "919518443449";
const PUBLIC_EMAIL = "your-email@example.com";

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
const menuToggle = $('#menuToggle');
const nav = $('#nav');

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
$$('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Update these placeholders after adding your real contact details.
$('#emailLink').textContent = PUBLIC_EMAIL;
$('#emailLink').href = `mailto:${PUBLIC_EMAIL}`;
const directWhatsApp = $('#whatsappDirect');
if (/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
  directWhatsApp.textContent = `+${WHATSAPP_NUMBER}`;
  directWhatsApp.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  directWhatsApp.target = '_blank';
  directWhatsApp.rel = 'noopener';
} else {
  directWhatsApp.textContent = 'Add your WhatsApp number in script.js';
  directWhatsApp.href = '#contact';
}

$('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    showToast('Please add your WhatsApp number in script.js first.');
    $('#formHint').textContent = 'Setup needed: replace 91YOURNUMBER in script.js with your WhatsApp number including country code.';
    return;
  }

  const data = new FormData(form);
  const message = [
    'Hello Vishal,',
    '',
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Subject: ${data.get('subject')}`,
    '',
    'Message:',
    data.get('message')
  ].join('\n');

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  $('#formHint').textContent = 'WhatsApp opened in a new tab. Please review the message and press Send.';
});

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

$$('.nav a').forEach(link => {
  const section = $(link.getAttribute('href'));
  if (!section || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('.nav a').forEach(a => a.classList.toggle('active', a === link));
      }
    });
  }, {rootMargin: '-35% 0px -60% 0px'});
  observer.observe(section);
});

$('#year').textContent = new Date().getFullYear();


// Mini project: calculator (uses a restricted arithmetic parser; no eval).
(() => {
  const display = document.getElementById('calcDisplay');
  if (!display) return;
  let expression = '';
  const render = () => { display.textContent = expression || '0'; };
  const calculate = (source) => {
    const tokens = source.match(/(?:\d+\.?\d*|\.\d+|[+\-*/%])/g);
    if (!tokens || tokens.join('') !== source || tokens.length % 2 === 0) throw new Error('Invalid expression');
    let values = [], ops = [];
    const precedence = op => (op === '*' || op === '/' || op === '%') ? 2 : 1;
    const apply = () => {
      const b = values.pop(), a = values.pop(), op = ops.pop();
      if (op === '+') values.push(a+b);
      if (op === '-') values.push(a-b);
      if (op === '*') values.push(a*b);
      if (op === '/') { if (b === 0) throw new Error('Cannot divide by zero'); values.push(a/b); }
      if (op === '%') { if (b === 0) throw new Error('Cannot divide by zero'); values.push(a%b); }
    };
    tokens.forEach((t,i) => {
      if (i%2===0) values.push(Number(t));
      else { while(ops.length && precedence(ops.at(-1)) >= precedence(t)) apply(); ops.push(t); }
    });
    while(ops.length) apply();
    if (!Number.isFinite(values[0])) throw new Error('Invalid result');
    return String(Number(values[0].toPrecision(10)));
  };
  document.querySelector('.calc-keys').addEventListener('click', e => {
    const btn = e.target.closest('button[data-calc]');
    if (!btn) return;
    const type = btn.dataset.calc, value = btn.dataset.value || '';
    if (type === 'clear') expression = '';
    else if (type === 'delete') expression = expression.slice(0,-1);
    else if (type === 'digit') expression += value;
    else if (type === 'decimal') {
      const current = expression.split(/[+\-*/%]/).pop();
      if (!current.includes('.')) expression += current ? '.' : '0.';
    } else if (type === 'operator') {
      if (!expression && value === '-') expression = '-';
      else if (expression && !/[+\-*/%.]$/.test(expression)) expression += value;
    } else if (type === 'equals' && expression) {
      try { expression = calculate(expression); }
      catch(err) { expression = ''; display.textContent = err.message; return; }
    }
    render();
  });
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select, [contenteditable="true"]')) return;
    const key = e.key;
    if (/^[0-9]$/.test(key)) { expression += key; render(); }
    else if (key === '.') {
      const current = expression.split(/[+*/%-]/).pop();
      if (!current.includes('.')) expression += current ? '.' : '0.';
      render();
    } else if (['+', '-', '*', '/', '%'].includes(key)) {
      if (!expression && key === '-') expression = '-';
      else if (expression && !/[+*/%.-]$/.test(expression)) expression += key;
      render();
    } else if (key === 'Backspace') { expression = expression.slice(0, -1); render(); }
    else if (key === 'Escape') { expression = ''; render(); }
    else if (key === 'Enter' || key === '=') {
      if (expression) {
        try { expression = calculate(expression); render(); }
        catch (err) { expression = ''; display.textContent = err.message; }
      }
    }
  });
})();

// Mini project: to-do list (kept in this page session).
(() => {
  const form = document.getElementById('todoForm');
  if (!form) return;
  const input = document.getElementById('todoInput'), list = document.getElementById('todoList');
  const count = document.getElementById('todoCount');
  let tasks = [];
  try {
    const saved = JSON.parse(localStorage.getItem('vishalTodoTasks') || '[]');
    if (Array.isArray(saved)) tasks = saved.filter(t => t && typeof t.text === 'string')
      .map(t => ({text: t.text.slice(0, 90), done: Boolean(t.done)}));
  } catch (_) { tasks = []; }
  const save = () => {
    try { localStorage.setItem('vishalTodoTasks', JSON.stringify(tasks)); } catch (_) {}
  };
  const paint = () => {
    list.innerHTML = '';
    if (!tasks.length) list.innerHTML = '<li class="todo-empty">Your tasks will appear here.</li>';
    tasks.forEach((task,index) => {
      const li = document.createElement('li'); li.className = `todo-item${task.done?' done':''}`;
      const check = document.createElement('input'); check.type='checkbox'; check.checked=task.done; check.setAttribute('aria-label','Mark task complete');
      check.addEventListener('change',()=>{tasks[index].done=check.checked;save();paint();});
      const label = document.createElement('span'); label.textContent=task.text;
      const del = document.createElement('button'); del.type='button'; del.className='todo-delete'; del.textContent='×'; del.setAttribute('aria-label','Delete task');
      del.addEventListener('click',()=>{tasks.splice(index,1);save();paint();});
      li.append(check,label,del); list.append(li);
    });
    const remaining = tasks.filter(t=>!t.done).length;
    count.textContent = `${remaining} remaining · ${tasks.length} total`;
  };
  form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text)return;tasks.push({text,done:false});save();input.value='';paint();input.focus();});
  document.getElementById('clearCompleted').addEventListener('click',()=>{tasks=tasks.filter(t=>!t.done);save();paint();});
  paint();
})();

// Mini project: five-question web fundamentals quiz.
(() => {
  const box = document.getElementById('quizBox');
  if (!box) return;
  const questions = [
    {q:'Which language structures the content of a web page?',a:['HTML','CSS','JavaScript','SQL'],correct:'HTML',why:'HTML provides the structure and content of a web page.'},
    {q:'Which language is mainly used to style a web page?',a:['Python','CSS','SQL','Java'],correct:'CSS',why:'CSS controls presentation such as colors, spacing and layout.'},
    {q:'Which HTML element creates a hyperlink?',a:['<p>','<img>','<a>','<h1>'],correct:'<a>',why:'The anchor element, written as <a>, creates a hyperlink.'},
    {q:'Which JavaScript keyword declares a block-scoped variable that can be reassigned?',a:['const','let','static','define'],correct:'let',why:'let declares a block-scoped variable that can be reassigned.'},
    {q:'Which method selects an element by its CSS selector?',a:['querySelector()','writeFile()','toString()','push()'],correct:'querySelector()',why:'document.querySelector() returns the first element matching a CSS selector.'}
  ];
  let index=0,score=0,answered=false,finished=false;
  const question=document.getElementById('quizQuestion'), options=document.getElementById('quizOptions');
  const progress=document.getElementById('quizProgress'), scoreEl=document.getElementById('quizScore');
  const feedback=document.getElementById('quizFeedback'), next=document.getElementById('quizNext');
  const show=()=>{
    const item=questions[index];answered=false;finished=false;
    progress.textContent=`QUESTION ${index+1} / ${questions.length}`;scoreEl.textContent=`Score: ${score}`;
    question.textContent=item.q;feedback.textContent='Choose one answer to continue.';feedback.className='quiz-feedback';
    next.disabled=true;next.textContent=index===questions.length-1?'See result':'Next question';
    options.innerHTML='';
    item.a.forEach(answer=>{
      const button=document.createElement('button');button.type='button';button.className='quiz-option';button.textContent=answer;
      button.addEventListener('click',()=>{
        if(answered)return;answered=true;
        const correct=answer===item.correct;if(correct)score++;
        [...options.children].forEach(b=>{b.disabled=true;if(b.textContent===item.correct)b.classList.add('correct');else if(b===button)b.classList.add('wrong');});
        feedback.textContent=(correct?'That’s right! ':'Not quite. ')+item.why;
        feedback.classList.add(correct?'good':'bad');scoreEl.textContent=`Score: ${score}`;next.disabled=false;
      });
      options.append(button);
    });
  };
  next.addEventListener('click',()=>{
    if(finished){index=0;score=0;show();return;}
    if(!answered)return;
    if(index===questions.length-1){
      finished=true;question.textContent=`Quiz complete — you scored ${score} out of ${questions.length}!`;
      options.innerHTML='';feedback.textContent='Nice work. Press Restart to try again.';feedback.className='quiz-feedback good';
      next.textContent='Restart';next.disabled=false;
    } else {index++;show();}
  });
  show();
})();

// Mini project: live local digital clock.
(() => {
  const time = document.getElementById('clockTime'), date = document.getElementById('clockDate');
  if (!time || !date) return;
  const tick=()=>{
    const now=new Date();
    time.textContent=now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'});
    date.textContent=now.toLocaleDateString([], {weekday:'long',year:'numeric',month:'long',day:'numeric'});
  };
  tick();setInterval(tick,1000);
})();
