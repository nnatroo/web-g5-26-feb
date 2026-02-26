document.getElementById("fetchBtn").addEventListener("click", async () => {
    const url = "https://jsonplaceholder.typicode.com/posts"

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        console.log(result);

        const postsContainer = document.getElementById('postsContainer');

        result.forEach(post => {
            const card = document.createElement('div');
            card.className = 'post-card';

            const title = document.createElement('div');
            title.className = 'post-title';
            title.innerHTML = post.title;

            const description = document.createElement('div');
            description.className = 'post-body'
            description.innerHTML = post.body;

            card.appendChild(title);
            card.appendChild(description);
            postsContainer.appendChild(card);
        })
    } catch (error) {
        console.error(error.message);
    }
});
