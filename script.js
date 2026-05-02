'use strict';

let secret = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = Number(document.querySelector('.highscore').textContent);
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(typeof guess);
  if (score >= 1) {
    if (!guess) document.querySelector('.message').textContent = 'No number!';
    else {
      if (guess < 1 || guess > 20)
        document.querySelector('.message').textContent =
          'enter a number between 1 and 20';
      else {
        if (guess === secret) {
          document.querySelector('.message').textContent = 'Congratulations';
          if (score > highScore)
            document.querySelector('.highscore').textContent = score;
          document.querySelector('body').style.backgroundColor = '#60b347';
          document.querySelector('.number').style.width = '30rem';
          document.querySelector('.number').textContent = secret;
        } else {
          if (guess > secret && guess - secret > 10)
            document.querySelector('.message').textContent = 'too high';
          else {
            if (guess > secret && guess - secret <= 10)
              document.querySelector('.message').textContent = 'high';
            else {
              if (guess < secret && secret - guess > 10)
                document.querySelector('.message').textContent = 'too low';
              else document.querySelector('.message').textContent = 'low';
            }
          }
          score = score - 1;
          document.querySelector('.score').textContent = '' + score;
        }
      }
    }
  } else {
    document.querySelector('.message').textContent = 'You lost';
    document.querySelector('body').style.backgroundColor = '#c25e59';
  }
});
document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.score').textContent = '20';
  document.querySelector('.guess').value = '';
  secret = Math.trunc(Math.random() * 20) + 1;
});
