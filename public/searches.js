document.getElementById('searchButton').addEventListener('click', async function(){
    console.log('Search button clicked');

    const searchTerm = document.getElementById('searchBar').value;
    
    if (!searchTerm.trim()) {
        Swal.fire({
            icon: 'warning',
            title: 'Empty Search',
            text: 'Please enter a topic before searching!'
        });
        return;
    }
    
    createSearch();

    const englishResults = await searchWikipedia(searchTerm, 'en');
    const persianResults = await searchWikipedia(searchTerm, 'fa');

    displayResults(englishResults, 'englishWikiResults', 'en');
    displayResults(persianResults, 'persianWikiResults', 'fa');
});

async function createSearch(){
    const searchTerm = document.getElementById('searchBar').value;

    await fetch(`/searches`,{
        method: 'POST',
        body: JSON.stringify({
            searchTerm: searchTerm,
            englishQuery: searchTerm,
            persianQuery: searchTerm,
        }),
        headers: {
            'content-type': 'application/json',
        },
    }).then((result) => result.json());

    getSearches();

}

async function getSearches() {
    const response = await fetch('/searches');
    const data = await response.json();
    const previousSearches = document.getElementById('previousSearches');

    previousSearches.innerHTML = '';

    data.slice(0, 10).forEach((search) =>{
        const searchItem = document.createElement('p');

        searchItem.textContent = search.search_term;

        previousSearches.appendChild(searchItem);
    });
}

getSearches();


// connect search term to english and persian wiki pages using wiki api documentation
async function searchWikipedia(topic, language){
    if (language === 'fa') {
        topic = persianJs(topic).arabicChar().toString();
    }
    const response = await fetch(`/api/search?topic=${encodeURIComponent(topic)}&language=${language}`);
    const data = await response.json();
    
    return data;
}

// displays search results on webpage
function displayResults(results, elementID, language){
    const resultsDiv = document.getElementById(elementID);
    resultsDiv.innerHTML = '';

    results.query.search.forEach((result) => {
        const resultItem = document.createElement('p');
        
        const articleLink = document.createElement('a');
        articleLink.textContent = result.title;
        articleLink.href = `https://${language}.wikipedia.org/?curid=${result.pageid}`;
        articleLink.target = '_blank';

        resultItem.appendChild(articleLink);
        resultItem.innerHTML += `<br>${result.snippet}`;
        
        resultsDiv.appendChild(resultItem);
    })
}