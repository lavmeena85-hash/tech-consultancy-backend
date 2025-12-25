const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(bodyParser.json());
app.use(cors());

// Developer form endpoint
app.post('/api/developer', (req, res) => {
    const { name, email, experience, skills, message } = req.body;
    console.log('Developer Submission:', req.body);
    res.json({ success: true, message: 'Developer application received!' });
});

// Project form endpoint
app.post('/api/project', (req, res) => {
    const { name, email, title, type, description } = req.body;
    console.log('Project Submission:', req.body);
    res.json({ success: true, message: 'Project submission received!' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
