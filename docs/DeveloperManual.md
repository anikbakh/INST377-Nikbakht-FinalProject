# WikiCompare Developer Manual

## 1. Project Overview
#### WikiCompare is a tool designed to help users explore and compare information across English and Persian versions of Wikipedia. Wikipedia is a collaboratively edited online encyclopedia, meaning that contributors can create and edit articles. Although articles in different language editions may cover the same topic, their content, organization, and perspectives can differ.

## Application Structure
### The project is organized into the following main components:

- index.js: Main server file. Configures the Express application, connects to Supabase, and defines the API endpoints.
- public/: Contains the frontend files served by Express.
- public/homePage.html: Home page.
- public/searches.html: Main search and comparison page.
- public/about.html: About page.
- public/searches.js: Handles search requests, retrieves previous searches, and displays Wikipedia results.
- public/finalProject.css: Contains the application's styling.
- .env: Stores environment variables used to connect to Supabase.
- package.json: Lists project dependencies and application scripts.
- vercel.json: Contains configuration for deployment through Vercel.

## 2. How to install WikiCompare
#### Developers should have the following installed:
- Node.js
- npm (Node Package Manager)
- Git
- A code editor, such as Visual Studio Code

### Downloading and Installing the Project
Clone the project's GitHub repo:
https://github.com/anikbakh/INST377-Nikbakht-FinalProject.git

Navigate to the project's directory:
cd INST377-Nikbakht-FinalProject

Install the project dependencies:
npm install

### WikiCompare uses the following dependencies:
- **Express:** Creates the backend server and handles API requests.
- **Supabase:** Connects the application to the database to store and retrieve previous searches.
- **Body-parser:** Parses incoming JSON request bodies.
- **dotenv:** Loads environment variables from the `.env` file.
- **Nodemon:** Automatically restarts the server when changes are made during development.
- **Persian.js:** Normalizes Persian characters in search queries.
- **SweetAlert2:** Displays popup messages, including warnings when users submit an empty search.

### Environment Variables
To maintain safety, the application requires Supabase credentials specific to your device to connect to the database.

Create a '.env' file in the main project directory and add:
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key

- Make sure to replace the example values with the credentials from your Supabase project.



## 3. How to run WikiCompare on a server
#### After installing the dependencies and configuring the .env file, start the application from the main project terminal:
##### npm start
##### The Express server runs locally on port 3000.

##### Open the following address in a browser to access the application:

http://localhost:3000

##### To stop the local server, press Control + C in the terminal.



## 4. APIs for WikiCompare
The Express server includes three API endpoints:

### GET /searches

Retrieves previously saved searches from the Supabase database.

- **Method:** GET
- **Endpoint:** `/searches`
- **Parameters:** None
- **Request body:** None
- **Response:** Returns a JSON array containing saved search records.

Each record includes the search ID, creation date, search term, English query, and Persian query.

### POST /searches

Saves a new search to the Supabase database.

- **Method:** POST
- **Endpoint:** `/searches`
- **Request body:** JSON object containing the following fields:

```json
{
  "searchTerm": "Persian Literature",
  "englishQuery": "Persian Literature",
  "persianQuery": "Persian Literature"
}
```

- **Response:** Returns the newly inserted database record as JSON when the request succeeds.

### GET /api/search

Retrieves search results from Wikipedia using the external Wikipedia API.

- **Method:** GET
- **Endpoint:** `/api/search`
- **Query parameters:**
  - `topic`: The topic entered by the user.
  - `language`: The Wikipedia language edition. Accepts `en` for English or `fa` for Persian.



## 5. Database Information

WikiCompare uses Supabase as its database service. The application stores previous search terms so users can view searches that were made previously.

The project uses a table named `searches` with the following columns:

| Column | Description |
|---|---|
| `id` | Unique identifier for each search record. |
| `created_at` | Timestamp indicating when the record was created. |
| `search_term` | Topic entered by the user. |
| `english_query` | Search query sent to English Wikipedia. |
| `persian_query` | Search query sent to Persian Wikipedia. |

The `POST /searches` endpoint inserts new records into this table. The `GET /searches` endpoint retrieves the saved records for display on the search page.

Supabase connection credentials are loaded through environment variables in the `.env` file.



## 6. Testing

WikiCompare currently relies on manual testing. The following steps can be used to verify that the main application features are working:

1. Start the application using `npm start` in INST377-Nikbakht-FinalProject's integrated terminal.
2. Open `http://localhost:3000` in a browser.
3. Navigate to the Search page.
4. Enter an English or Persian search term and select the search button.
5. Verify that English and Persian Wikipedia search results appear in their respective sections.
6. Select a result to confirm that its corresponding Wikipedia article opens.
7. Check the previous searches section to confirm that the search was saved.
8. Refresh the page and verify that previously saved searches remain available.
9. Navigate between the Home, Search, and About pages to check that navigation works.



## 7. Known Bugs and Limitations
- Wikipedia API requests may occasionally fail or be rate-limited, which can prevent search results from loading.
- The English and Persian queries currently use the same entered search term. The application does not automatically translate search terms between languages.
- Search results depend on the availability and content of the Wikipedia APIs.
- The application currently displays search results side by side but does not automatically analyze or explain differences between articles.
- The application has not been documented as having a separate automated testing suite.

8. Future Development Roadmap
Potential improvements for future developers include:
- Adding automatic translation or separate input fields for English and Persian search terms.
- Allowing users to compare the full content and organization of corresponding Wikipedia articles.
- Developing features that highlight differences in article content, terminology, and perspectives.
- Improving error handling when Wikipedia API requests fail or become rate-limited.
- Improving the mobile layout and testing additional screen sizes and browsers.
- Adding automated tests for backend endpoints and frontend functionality.
These improvements would expand WikiCompare's comparison capabilities and make it more useful for exploring how information is presented across different language editions of Wikipedia.