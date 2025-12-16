 const TOTAL = 50;
    let questions = [];

    function rand(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function makeQuestion() {
      let a, b, c, op, left;

      // ensure sum is not greater than 12
      if (Math.random() < 0.5) {
        op = '+';
        a = rand(1, 100);
        b = rand(1, 100 - a);
        left = a + b;
      } else {
        op = '-';
        a = rand(1, 100);
        b = rand(1, a);
        left = a - b;
      }

      c = rand(1, 100);

      let correct = '=';
      if (left > c) correct = '>';
      if (left < c) correct = '<';

      return { text: `${a} ${op} ${b} ? ${c}`, correct, chosen: null };
    }

    function generateQuiz() {
      const quiz = document.getElementById('quiz');
      quiz.innerHTML = '';
      questions = [];

      for (let i = 0; i < TOTAL; i++) {
        const q = makeQuestion();
        questions.push(q);

        const div = document.createElement('div');
        div.className = 'question';

        div.innerHTML = `
          <div class="expr">${q.text}</div>
          <div class="btns">
            <button onclick="choose(${i}, '>')">&gt;</button>
            <button onclick="choose(${i}, '<')">&lt;</button>
            <button onclick="choose(${i}, '=')">=</button>
          </div>
          <div class="result" id="res${i}"></div>
        `;

        quiz.appendChild(div);
      }
    }

    function choose(i, symbol) {
      questions[i].chosen = symbol;
      document.getElementById(`res${i}`).textContent = symbol;
    }

    function revealAll() {
      questions.forEach((q, i) => {
        const res = document.getElementById(`res${i}`);
        if (!q.chosen) {
          res.textContent = '❌';
          return;
        }
        res.textContent = q.chosen === q.correct ? '✔' : '❌';
      });
    }

    generateQuiz();