/* Athy FX front-end interactions.
   Only learning progress is stored locally in this browser. No passwords,
   payment details or contact-form contents are collected or saved. */
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  };
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 701px)').matches) closeMenu();
  });
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const PROGRESS_KEY = 'athyfx-learning-progress-v1';
const readProgress = () => {
  try {
    const value = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch (_) { return []; }
};
const saveProgress = items => {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify([...new Set(items)])); return true; }
  catch (_) { return false; }
};
const lessons = {
  snr: { title: 'Support & Resistance', questions: [
    { q: 'What does a support area describe?', a: ['A guaranteed price floor', 'An area where a decline previously slowed or paused', 'A signal to buy'], correct: 1, explain: 'Support describes a historical area of interest. Price can still move through it.' },
    { q: 'How should learners treat a resistance area?', a: ['As an exact ceiling', 'As a guaranteed reversal point', 'As an area where a rise previously slowed or paused'], correct: 2, explain: 'Resistance is an area to study, not a promise that price will turn.' },
    { q: 'What is a retest?', a: ['A later return toward an area price moved beyond', 'A guaranteed continuation', 'A type of account'], correct: 0, explain: 'A retest is a return toward a previously crossed area. It may or may not hold.' }
  ]},
  snd: { title: 'Supply & Demand', questions: [
    { q: 'What does a demand zone represent in chart education?', a: ['A guaranteed buying opportunity', 'An area associated with previous stronger buying interest', 'A fixed price target'], correct: 1, explain: 'A demand zone is a way to describe a historical area of buying interest, not a forecast.' },
    { q: 'What should you consider when studying a zone?', a: ['Only its colour', 'That it must hold next time', 'Broader context and the price behaviour around it'], correct: 2, explain: 'Context matters, and even a clearly marked zone can fail.' },
    { q: 'Does a previous reaction guarantee another reaction?', a: ['No', 'Yes, always', 'Only on short timeframes'], correct: 0, explain: 'Historical patterns are uncertain and cannot guarantee future outcomes.' }
  ]}
};

// Learning library search and topic filter.
const topicGrid = document.querySelector('.topic-grid');
if (topicGrid) {
  const searchWrap = document.createElement('div');
  searchWrap.className = 'library-tools';
  searchWrap.innerHTML = '<label for="lesson-search">Find a learning topic</label><input id="lesson-search" type="search" placeholder="Search foundations, SNR, SND…" autocomplete="off"><span class="library-count" aria-live="polite"></span>';
  topicGrid.parentNode.insertBefore(searchWrap, topicGrid);
  const search = searchWrap.querySelector('input');
  const count = searchWrap.querySelector('.library-count');
  const cards = [...topicGrid.querySelectorAll('.topic-card')];
  const filter = () => {
    const term = search.value.trim().toLowerCase(); let shown = 0;
    cards.forEach(card => {
      const visible = card.textContent.toLowerCase().includes(term);
      card.hidden = !visible; if (visible) shown++;
    });
    count.textContent = `${shown} ${shown === 1 ? 'topic' : 'topics'} shown`;
  };
  search.addEventListener('input', filter); filter();
}

// Add a local progress control and a short knowledge check to the SNR/SND pages.
const pageKey = document.body.dataset.lesson;
if (pageKey && lessons[pageKey]) {
  const lesson = lessons[pageKey];
  const article = document.querySelector('.article-main');
  if (article) {
    const progress = document.createElement('section');
    progress.className = 'lesson-actions';
    progress.innerHTML = `<div><span class="section-kicker">YOUR STUDY NOTES</span><h2>Keep track of <em>your learning.</em></h2><p>Mark this topic complete on this device when you have finished reading.</p></div><button class="button lesson-complete" type="button">Mark lesson complete</button><p class="lesson-save-note" aria-live="polite">Progress is saved only in this browser.</p>`;
    article.appendChild(progress);
    const completeButton = progress.querySelector('button');
    const refreshComplete = () => {
      const done = readProgress().includes(pageKey);
      completeButton.textContent = done ? '✓ Lesson completed' : 'Mark lesson complete';
      completeButton.classList.toggle('is-complete', done);
    };
    completeButton.addEventListener('click', () => {
      const items = readProgress();
      const updated = items.includes(pageKey) ? items.filter(item => item !== pageKey) : [...items, pageKey];
      if (saveProgress(updated)) {
        refreshComplete();
        progress.querySelector('.lesson-save-note').textContent = updated.includes(pageKey) ? 'Saved on this device. You can change this status any time.' : 'Completion status removed from this device.';
      } else {
        progress.querySelector('.lesson-save-note').textContent = 'Your browser could not save progress. You can still use the lesson without saving.';
      }
    });
    refreshComplete();

    const quiz = document.createElement('section');
    quiz.className = 'knowledge-check';
    quiz.innerHTML = `<span class="section-kicker">A QUICK RECAP</span><h2>Check your <em>understanding.</em></h2><p class="quiz-intro">A short, ungraded knowledge check. It is for learning, not trading decisions.</p><div class="quiz-question" aria-live="polite"></div><div class="quiz-controls"><button class="button quiz-next" type="button" disabled>Check answer</button><span class="quiz-progress"></span></div><p class="quiz-feedback" aria-live="polite"></p>`;
    article.appendChild(quiz);
    let index = 0, selected = null, checked = false, score = 0, completed = false;
    const questionBox = quiz.querySelector('.quiz-question');
    const nextButton = quiz.querySelector('.quiz-next');
    const feedback = quiz.querySelector('.quiz-feedback');
    const progressText = quiz.querySelector('.quiz-progress');
    const renderQuestion = () => {
      const item = lesson.questions[index]; selected = null; checked = false;
      questionBox.innerHTML = `<h3>${index + 1}. ${item.q}</h3><div class="quiz-options">${item.a.map((answer, i) => `<button type="button" class="quiz-option" data-answer="${i}">${answer}</button>`).join('')}</div>`;
      questionBox.querySelectorAll('.quiz-option').forEach(button => button.addEventListener('click', () => {
        if (checked) return;
        selected = Number(button.dataset.answer);
        questionBox.querySelectorAll('.quiz-option').forEach(option => option.classList.toggle('chosen', option === button));
        nextButton.disabled = false; nextButton.textContent = 'Check answer';
      }));
      feedback.textContent = ''; progressText.textContent = `QUESTION ${index + 1} OF ${lesson.questions.length}`;
      nextButton.disabled = true; nextButton.textContent = 'Choose an answer';
    };
    nextButton.addEventListener('click', () => {
      if (completed) { index = 0; score = 0; completed = false; renderQuestion(); return; }
      if (!checked) {
        if (selected === null) return;
        checked = true;
        const item = lesson.questions[index], correct = selected === item.correct;
        if (correct) score++;
        questionBox.querySelectorAll('.quiz-option').forEach((option, i) => {
          option.disabled = true;
          if (i === item.correct) option.classList.add('correct');
          if (i === selected && !correct) option.classList.add('incorrect');
        });
        feedback.textContent = `${correct ? 'Correct. ' : 'Not quite. '}${item.explain}`;
        nextButton.textContent = index === lesson.questions.length - 1 ? 'See my result' : 'Next question';
      } else if (index < lesson.questions.length - 1) {
        index++; renderQuestion();
      } else {
        questionBox.innerHTML = `<h3>Knowledge check complete</h3><p>You answered ${score} out of ${lesson.questions.length} correctly.</p><p>${score === lesson.questions.length ? 'Excellent recall. Keep the idea of uncertainty in view.' : 'Review the explanations above in the lesson, then try again when you are ready.'}</p>`;
        feedback.textContent = 'This is a learning recap, not an assessment or trading qualification.';
        completed = true;
        nextButton.textContent = 'Try again'; nextButton.disabled = false;
        progressText.textContent = 'COMPLETE';
      }
    });
    renderQuestion();
  }
}

// Dashboard reads only the two lesson-completion flags stored by this site.
const dashboard = document.querySelector('.dashboard-content');
if (dashboard) {
  const progress = readProgress();
  const completed = ['snr', 'snd'].filter(key => progress.includes(key)).length;
  const panel = document.createElement('div');
  panel.className = 'dashboard-panel live-progress-panel';
  panel.innerHTML = `<div class="panel-heading"><h3>Your local learning progress</h3><span>THIS DEVICE ONLY</span></div><p>${completed} of 2 topic lessons marked complete</p><div class="dashboard-progress"><i style="width:${completed * 50}%"></i></div><div class="progress-labels"><span>SNR ${progress.includes('snr') ? '✓' : 'Not yet complete'}</span><span>SND ${progress.includes('snd') ? '✓' : 'Not yet complete'}</span></div><a class="text-link gold-link" href="learn.html">Continue learning →</a>`;
  dashboard.insertBefore(panel, dashboard.querySelector('.dashboard-panel'));
}

// Demo forms validate in the browser but never transmit or retain submitted fields.
document.querySelectorAll('[data-demo-form]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const message = form.querySelector('.form-message');
    if (message) message.textContent = 'Demo only: nothing was sent or saved. Secure account and message services must be connected before launch.';
  });
});

// Stage 15: Learning Academy progress summary. This reads only local completion flags.
const academy = document.querySelector('[data-academy]');
if (academy) {
  const completedTopics = ['snr', 'snd'].filter(key => readProgress().includes(key));
  const count = completedTopics.length;
  const countNode = document.getElementById('academy-progress-count');
  const fill = document.getElementById('academy-progress-fill');
  const note = document.getElementById('academy-progress-note');
  if (countNode) countNode.textContent = `${count} of 2 tracked lessons`;
  if (fill) fill.style.width = `${(count / 2) * 100}%`;
  if (note) note.textContent = count ? 'SNR and SND completion is read from this browser.' : 'Complete SNR or SND lessons to see your local progress here.';
  document.querySelectorAll('[data-course-status]').forEach(node => {
    const key = node.dataset.courseStatus;
    if (completedTopics.includes(key)) {
      node.textContent = 'COMPLETED';
      node.classList.add('is-complete');
    }
  });
}
