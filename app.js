const express = require('express')
const app = express()

app.use(express.static('images')) /* this is to use the background image */

const matches = [] // Array to store match data in memory

// needed to parse form data sent from POST requests
app.use(express.urlencoded({extended: true}))
app.set('view engine', 'ejs')

app.get('/', (req,res) =>{
    let wins = 0
    let losses = 0
    for (let i = 0; i < matches.length; i++){
        if (matches[i].myscore > matches[i].oppScore){
            wins += 1 
        } else {
            losses += 1
        }
    }
    res.render('index', {wins, losses, matches}) // Render index page and pass the wins, losses, and matches variables to the index.ejs
})

app.get('/add', (req, res) =>{
    res.render('add', {}) // Render the form to add a new match
})

let id_assinger = 0 // Global counter to assign unique IDs to matches
app.post('/add', (req, res) => {
    const { opponent, myscore, oppScore, date, notes } = req.body // Extract data from form body
    id_assinger ++ ; // Increment the ID counter
    const newMatch = {
        id: id_assinger + 1, // Assign a unique ID
        opponent: opponent,
        myscore: parseInt(myscore), // Convert string input from form to integer
        oppScore: parseInt(oppScore), // Convert opponent score to integer
        date: date,
        notes: notes
    };
    
    matches.push(newMatch); // Add the new match object to the matches array
    res.redirect('/matches'); // Redirect user to the matches list page
});

app.get('/matches', (req,res)=>{
    res.render('matches', {matches}) // Render the matches page, passing the matches array to the matches.ejs
})

// Route with a parameter (:id) to identify a specific match for editing
app.get('/edit/:id', (req,res)=> {
    const matchid = parseInt(req.params.id) // Get the match ID from the URL parameter

    for (let i = 0; i < matches.length; i ++){
        if (matchid === matches[i].id){
            const match = matches[i] // assign it to the new variable so that we can only pass in the correct match
            res.render('edit', {match}) // Render the edit page with the match data assinged above
            break
        }
    }
})


app.post('/edit', (req,res)=> {
    const { opponent, myscore, oppScore, date, notes } = req.body // Extract updated data from form
    const id = parseInt(req.body.id) // Get the ID of the match being edited
    for (let i = 0; i < matches.length; i++){
        if (id === matches[i].id){
            matches[i].opponent = opponent // Update opponent name
            matches[i].myscore = parseInt(myscore) // Update my score
            matches[i].oppScore = parseInt(oppScore) // Update opponent score
            matches[i].date = date // Update date
            matches[i].notes = notes // Update notes
            break
        }
    }
    res.redirect('/matches') // Redirect back to the matches list

})

app.get('/delete/:id', (req,res)=> {
    const id = parseInt(req.params.id) // Get the ID of the match to delete from URL
    for (let i = 0; i < matches.length; i ++) {
        if (// Remove 1 element at index i from the matches array
            id === matches[i].id){
            matches.splice(i, 1) // Remove the match from the array
            break
        }
    }
    res.redirect('/matches') // Redirect back to the matches list

})

const PORT = process.env.PORT || 3000 // Define the port number
app.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}/`)
})