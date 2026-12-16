const express = require('express');
const bodyParser = require('body-parser')
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;

dotenv.config();

app.use(bodyParser.json());

// Initialize Supabase Client
const supabaseUrl = 'process.env.SUPABASE_URL';
const supabaseKey = 'process.env.SUPABASE.KEY';
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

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
            searchTerm: searchTerm,
            englishQuery: englishQuery,
            persianQuery: persianQuery,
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

app.use(express.static(__dirname + '/public'))

app.get('/hello', (req, res) => {
    const output = {
        phrase: 'Hello World!'
    };

    console.log('User attempted to call Hello API')

    res.json(output);
});

app.get('/home', (req,res) =>{
    res.sendFile('public/homePage.html', {root: __dirname});
});

app.get('/help', (req,res) =>{
    res.sendFile('public/helpPage.html', {root: __dirname});
});

app.use((req, res) => {
    res.status(404).sendFile('public/404.html', {root: __dirname});
});




app.listen(port, () =>{
    console.log(`Express app listening on port: ${port}`);  
});