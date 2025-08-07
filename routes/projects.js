let projectsRoute = require('./routes/projects')
app.use('/api/projects',projectsRoute)

// routes/projects.js
router.get('/', (req, res) => {
res.send('Welcome to the Projects Room');
});