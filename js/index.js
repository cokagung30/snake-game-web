const board_border = 'black';
const board_background = "white";
const snake_col = 'lightblue';
const snake_border = 'darkblue';

const LEFT_KEY = 37;
const RIGHT_KEY = 39;
const UP_KEY = 38;
const DOWN_KEY = 40;

let snake = [{
        x: 200,
        y: 200
    },
    {
        x: 190,
        y: 200
    },
    {
        x: 180,
        y: 200
    },
    {
        x: 170,
        y: 200
    },
    {
        x: 160,
        y: 200
    }
];

let score = 0;
let changing_direction = false;
let food_x;
let food_y;
let dx = 10;
let dy = 0;

const snakeBoard = document.getElementById("snakeBoard");
const snakeBoard_ctx = snakeBoard.getContext("2d");

main();

gen_food();

document.addEventListener("keydown", change_direction);

$('#btn-up').on('click', function () {
    movingSnake(UP_KEY);
});

$('#btn-left').on('click', function () {
    movingSnake(LEFT_KEY);
});

$('#btn-right').on('click', function () {
    movingSnake(RIGHT_KEY);
});

$('#btn-down').on('click', function () {
    movingSnake(DOWN_KEY);
});

$('#btn-reload').on('click', function() {
    location.reload();
});

function main() {

    if (has_game_ended()) return;

    changing_direction = false;
    setTimeout(function onTick() {
        clearCanvas();
        drawFood();
        snakeMove();
        drawSnake();
        main();
    }, 100);
}

function clearCanvas() {
    snakeBoard_ctx.fillStyle = board_background;
    snakeBoard_ctx.strokeStyle = snake_border;
    snakeBoard_ctx.fillRect(0, 0, snakeBoard.width, snakeBoard.height);
    snakeBoard_ctx.strokeRect(0, 0, snakeBoard.width, snakeBoard.height);
}

function drawSnake() {
    snake.forEach(drawSnakePart);
}

function drawSnakePart(snakePart) {
    snakeBoard_ctx.fillStyle = snake_col;
    snakeBoard_ctx.strokeStyle = snake_border;

    snakeBoard_ctx.fillRect(snakePart.x, snakePart.y, 10, 10);
    snakeBoard_ctx.strokeRect(snakePart.x, snakePart.y, 10, 10);
}

function has_game_ended() {
    for (let i = 4; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
    }

    const hitLeftWall = snake[0].x < 0;
    const hitRightWall = snake[0].x > snakeBoard.width - 10;
    const hitTopWall = snake[0].y < 0;
    const hitBottomWall = snake[0].y > snakeBoard.height - 10;
    return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall;
}

function change_direction(event) {
    const keyPressed = event.keyCode;
    movingSnake(keyPressed);

}

function snakeMove() {
    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    snake.unshift(head);

    const has_eaten_food = snake[0].x === food_x && snake[0].y === food_y;

    if (has_eaten_food) {
        score += 10;
        document.getElementById('score').innerHTML = score;
        gen_food();
    } else {
        snake.pop();
    }
}

function random_food(min, max) {
    return Math.round((Math.random() * (max - min)) / 10) * 10;
}

function gen_food() {
    food_x = random_food(0, snakeBoard.width - 10);
    food_y = random_food(0, snakeBoard.height - 10);
    snake.forEach(function has_snake_eaten_food(part) {
        const has_eaten = part.x == food_x && part.y == food_y;

        if (has_eaten) gen_food();
    });
}

function drawFood() {
    snakeBoard_ctx.fillStyle = 'lightgreen';
    snakeBoard_ctx.strokeStyle = 'darkgreen';
    snakeBoard_ctx.fillRect(food_x, food_y, 10, 10);
    snakeBoard_ctx.strokeRect(food_x, food_y, 10, 10);
}

function movingSnake(keyPressed) {
    if (changing_direction) return;
    changing_direction = true;
    const goingUp = dy === -10;
    const goingDown = dy === 10;
    const goingRight = dx === 10;
    const goingLeft = dx === -10;

    if (keyPressed === LEFT_KEY && !goingRight) {
        dx = -10;
        dy = 0;
    }

    if (keyPressed === RIGHT_KEY && !goingLeft) {
        dx = 10;
        dy = 0;
    }

    if (keyPressed === UP_KEY && !goingDown) {
        dx = 0;
        dy = -10;
    }

    if (keyPressed === DOWN_KEY && !goingUp) {
        dx = 0;
        dy = 10;
    }
}