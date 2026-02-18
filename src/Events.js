export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';
    button.addEventListener('click', function () {
        button.remove();
    });
    document.body.appendChild(button);
}

export function createArrList(arr) {
    const ul = document.createElement('ul');
    arr.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        li.addEventListener('mouseover', function () {
            li.setAttribute('title', text);
        });
        ul.appendChild(li);
    });
    document.body.appendChild(ul);
}

export function createLink() {
    const a = document.createElement('a');
    a.href = 'https://tensor.ru/';
    a.textContent = 'tensor';

    let clicked = false;

    a.addEventListener('click', function (event) {
        if (!clicked) {
            event.preventDefault();
            a.textContent = a.textContent + ' ' + a.href;
            clicked = true;
        }
    });

    document.body.appendChild(a);
}

export function createList() {
    const ul = document.createElement('ul');
    const li = document.createElement('li');
    li.textContent = 'Пункт';

    li.addEventListener('click', function () {
        li.textContent = li.textContent + '!';
    });

    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    button.addEventListener('click', function () {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        newLi.addEventListener('click', function () {
            newLi.textContent = newLi.textContent + '!';
        });
        ul.appendChild(newLi);
    });

    ul.appendChild(li);
    document.body.appendChild(ul);
    document.body.appendChild(button);
}
