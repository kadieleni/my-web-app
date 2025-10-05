const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const { format } = require('date-fns');

const app = express();
const upload = multer();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Upload and parse activities CSV
app.post('/api/upload-activities', upload.single('file'), (req, res) => {
  try {
    const content = req.file.buffer.toString('utf-8');
    const rows = parse(content, { skip_empty_lines: true });
    const dataRows = rows.slice(1); // Skip header

    const activities = dataRows.map((row) => ({
      id: Number(row[0]),
      startDate: parse(row[1], 'dd/MM/yyyy', new Date()),
      endDate:  parse(row[2], 'dd/MM/yyyy', new Date()),
    }));

    res.json({ data: activities });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to parse activities CSV' });
  }
});

// Upload and parse task links CSV
app.post('/api/upload-links', upload.single('file'), (req, res) => {
  try {
    const content = req.file.buffer.toString('utf-8');
    const rows = parse(content, { skip_empty_lines: true });
    const matrix = rows.map((row) => row.map(Number));
    const links = [];

    for (let from = 0; from < matrix.length; from++) {
      for (let to = 0; to < matrix[from].length; to++) {
        if (matrix[from][to] === 1) {
          links.push({ fromTaskId: from, toTaskId: to });
        }
      }
    }

    res.json({ data: links });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to parse matrix CSV' });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))