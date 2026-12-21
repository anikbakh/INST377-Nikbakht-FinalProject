const express = require('express');
const bodyParser = require('body-parser')
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;

dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));
app.use('/libs', express.static(__dirname + '/node_modules'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) =>{
    res.sendFile('public/homePage.html', { root: __dirname});
})

// Retrieve all pages
app.get('/searches', async (req, res) =>{
    console.log('Attempting to get all pages')

    const{ data, error} = await supabase.from('searches').select();

    if(error) {
        console.log(`Error: ${JSON.stringify(error)}`);
        res.statusCode = 500;
        res.json({message: 'An error occurred when attempting to retrieve your data',
        });
    } else{
        console.log(`Recieved Data: ${JSON.stringify(data)}`);
        res.json(data);
    }
});

app.post('/searches', async (req,res) => {
    console.log('Attempting to add search');

    console.log(`Request: ${JSON.stringify(req.body)}`);

    const searchTerm = req.body.searchTerm;
    const englishQuery = req.body.englishQuery;
    const persianQuery = req.body.persianQuery;

    const { data, error } = await supabase.from('searches').insert([
        {
            search_term: searchTerm,
            english_query: englishQuery,
            persian_query: persianQuery,
        },
    ])
    
    .select();

        if(error) {
        console.log(`Error: ${JSON.stringify(error)}`);
        res.statusCode = 500;
        res.json({message: 'An error occurred when attempting to save your data',
        });
    } else{
        console.log(`Saved Data: ${JSON.stringify(data)}`);
        res.json(data);
    }

});

app.get('/home', (req,res) =>{
    res.sendFile('public/homePage.html', {root: __dirname});
});

app.get('/about', (req,res) =>{
    res.sendFile('public/about.html', {root: __dirname});
});


// creating wikipedia endpoint and retrieving language
app.get('/api/search', async (req, res) =>{    
    const topic = req.query.topic;
    const language = req.query.language;

    if (!topic || (language !== 'en' && language !== 'fa')) {
        res.status(400).json({ message: 'Invalid topic or language' });
        return;
    }
    

    let wikiURL;
    if (language === 'en'){
        wikiURL = 'https://en.wikipedia.org/w/api.php';
    } else{
        wikiURL = 'https://fa.wikipedia.org/w/api.php';
    }

    //parameters for wiki search
    const params = new URLSearchParams({
        action: 'query',
        list: 'search',
        srsearch: topic,
        format: 'json'
    });

//adding parameters to url
    const apiURL = `${wikiURL}?${params}`;

    console.log(apiURL);

    //adding user-agent for wiki api to work
    const response = await fetch(apiURL,{
        headers:{
            'User-Agent': 'PersianEnglishWikiComparison/1.0 (student project)'
        }
    });

    const data = await response.text();

    console.log(data);

    res.send(data);
});

app.use((req, res) => {
    res.status(404).sendFile('public/404.html', {root: __dirname});
});

app.listen(port, () =>{
    console.log(`Express app listening on port: ${port}`);  
});
