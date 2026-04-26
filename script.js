document.querySelector('.searchBar').addEventListener('submit', async (e) => {
    e.preventDefault();

    const url = document.querySelector('input[name="q"]').value;
    const response = await fetch(`http://localhost:3000/proxy?url=${encodeURIComponent(url)}`);
    const html = await response.text();

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    const article = doc.querySelector('article, main, [role="main"]') || doc.body;

    // Show on page
    document.body.innerHTML = article.innerHTML;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'newStyles.css';
    document.head.appendChild(link);    
});