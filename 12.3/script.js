function formatCurrentTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
}

setTimeout(() => {
    console.log("Привет, мир!");
}, 2000);

/*
setInterval(() => {
    console.log(formatCurrentTime());
}, 1000);
*/

let count = 0;
const intervalId = setInterval(() => {
    console.log(formatCurrentTime());
    count++;

    if (count === 5) {
        clearInterval(intervalId);
    }
}, 1000);

function fetchData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Данные получены!");
        }, 3000);
    });
}

fetchData().then((result) => {
    console.log(result);
});

function fetchDataWithError() {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject("Ошибка загрузки!");
        }, 2000);
    });
}

fetchDataWithError().catch((error) => {
    console.error(error);
});

async function fetchDataAsync() {
    const result = await fetchData();
    console.log(result);
}

fetchDataAsync();

async function fetchDataWithErrorAsync() {
    try {
        const result = await fetchDataWithError();
        console.log(result);
    } catch (error) {
        console.error(error);
    }
}

fetchDataWithErrorAsync();

async function task1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Задача 1 выполнена");
        }, 1000);
    });
}

async function task2() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Задача 2 выполнена");
        }, 2000);
    });
}

async function runTasks() {
    const result1 = await task1();
    console.log(result1);
    const result2 = await task2();
    console.log(result2);
}

runTasks();

async function taskA() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Задача A выполнена");
        }, 2000);
    });
}

async function taskB() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Задача B выполнена");
        }, 3000);
    });
}

async function runParallelTasks() {
    const results = await Promise.all([taskA(), taskB()]);
    console.log(results[0]);
    console.log(results[1]);
}

runParallelTasks();

function sleep(delay) {
    return new Promise((resolve) => {
        setTimeout(resolve, delay);
    });
}

async function delayedMessage(message, delay) {
    await sleep(delay);
    console.log(message);
}

delayedMessage("Это сообщение с задержкой!", 2500);