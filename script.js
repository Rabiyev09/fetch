// task 1
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(data => {
        console.log("Title:", data.title);
        console.log("Body:", data.body);
    });

// task 2
fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        title: "Новый пост",
        body: "Содержимое поста",
        userId: 1
    })
})
    .then(response => response.json())
    .then(data => console.log("POST response:", data));

//task 3
fetch('https://jsonplaceholder.typicode.com/nonexistent')
    .then(response => {
        if (!response.ok) {
            throw new Error("Ошибка запроса!");
        }
        return response.json();
    })
    .then(data => console.log(data))
    .catch(error => console.log("Catch:", error.message));


// task 4
fetch('https://jsonplaceholder.typicode.com/posts/1', {
    method: 'PUT',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        id: 1,
        title: "Обновленный заголовок",
        body: "Новый текст",
        userId: 1
    })
})
    .then(res => res.json())
    .then(data => console.log("PUT:", data));

// delete task 4
fetch('https://jsonplaceholder.typicode.com/posts/1', {
    method: 'DELETE'
})
    .then(res => {
        if (!res.ok) throw new Error("DELETE failed");
        console.log("DELETE success");
    })
    .catch(console.log);

// task 5
async function getPost() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

        if (!response.ok) {
            throw new Error("Ошибка!");
        }

        const data = await response.json();
        console.log("Async/Await:", data);
    } catch (error) {
        console.log("Ошибка:", error.message);
    }
}

getPost();


// task 6
fetch('https://jsonplaceholder.typicode.com/comments', {
    headers: {
        'Authorization': 'Bearer fake-token',
        'User-Agent': 'MyApp'
    }
})
    .then(res => res.json())
    .then(data => console.log("Comments:", data.slice(0, 3)));