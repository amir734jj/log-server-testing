const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 5000;
const logFilePath = path.join(__dirname, 'logs.txt');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (!fs.existsSync(logFilePath)) {
  fs.writeFileSync(logFilePath, '');
}

app.post('/log', (req, res) => {
  const logEntry = `${JSON.stringify(req.body)}\n`;
  console.log(logEntry);
  fs.appendFile(logFilePath, logEntry, (err) => {
    if (err) {
      console.error('Error writing to log file:', err);
      return res.status(500).send('Failed to log data');
    }
    res.send('Body logged to file');
  });
});

app.get('/log', (req, res) => {
  fs.readFile(logFilePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading log file:', err);
      return res.status(500).send('Failed to read log file');
    }
    res.send(data);
  });
});

app.get('/', (req, res) => {
  res.send('Log Server is running');
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running at http://0.0.0.0:${port}`);
});
