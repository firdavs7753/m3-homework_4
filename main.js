const choices = ['rock', 'scissors', 'paper'];

let playerScore = 0;
let computerScore = 0;
let rounds = 0;

function getName(choice) {
    if (choice === 'rock') {
        return 'Камень';
    } else if (choice === 'scissors') {
        return 'Ножницы';
    } else {
        return 'Бумага';
    }
}

function playGame(playerChoice) {

    if (playerScore === 5 || computerScore === 5) {
        return;
    }

    let randomIndex = Math.floor(Math.random() * choices.length);
    let computerChoice = choices[randomIndex];

    rounds++;

    document.getElementById('playerChoice').textContent =
        'Твой выбор: ' + getName(playerChoice);

    document.getElementById('computerChoice').textContent =
        'Выбор компьютера: ' + getName(computerChoice);

    let result = '';
    let resultClass = '';

    if (playerChoice === computerChoice) {
        result = 'Ничья!';
        resultClass = 'draw';

    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'scissors' && computerChoice === 'paper') ||
        (playerChoice === 'paper' && computerChoice === 'rock')
    ) {
        result = 'Ты победил!';
        resultClass = 'win';
        playerScore++;

    } else {
        result = 'Компьютер победил!';
        resultClass = 'lose';
        computerScore++;
    }

    let resultElement = document.getElementById('result');

    resultElement.textContent = result;
    resultElement.className = resultClass;

    document.getElementById('playerScore').textContent = playerScore;
    document.getElementById('computerScore').textContent = computerScore;
    document.getElementById('rounds').textContent = rounds;

    let li = document.createElement('li');

    li.textContent = 'Раунд ' + rounds + ': ' +
        getName(playerChoice) + ' против ' +
        getName(computerChoice) + ' — ' + result;

    document.getElementById('historyList').append(li);

    if (playerScore === 5) {
        resultElement.textContent = 'Ты выиграл игру!';
        resultElement.className = 'win';
        disableButtons();

    } else if (computerScore === 5) {
        resultElement.textContent = 'Компьютер выиграл игру!';
        resultElement.className = 'lose';
        disableButtons();
    }
}

function disableButtons() {
    let buttons = document.querySelectorAll('.game > button');

    buttons.forEach(function (button) {
        if (button.id !== 'reset') {
            button.disabled = true;
        }
    });
}

function resetGame() {

    playerScore = 0;
    computerScore = 0;
    rounds = 0;

    document.getElementById('playerScore').textContent = 0;
    document.getElementById('computerScore').textContent = 0;
    document.getElementById('rounds').textContent = 0;

    document.getElementById('playerChoice').textContent = 'Твой выбор: —';
    document.getElementById('computerChoice').textContent = 'Выбор компьютера: —';

    let resultElement = document.getElementById('result');
    resultElement.textContent = 'Начни игру!';
    resultElement.className = '';

    document.getElementById('historyList').innerHTML = '';

    let buttons = document.querySelectorAll('.game > button');

    buttons.forEach(function (button) {
        button.disabled = false;
    });
}