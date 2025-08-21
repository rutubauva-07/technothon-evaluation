const express = require('express');
const { google } = require('googleapis');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const auth = new google.auth.GoogleAuth({
  keyFile: './technothon-evaluation.json', // Update if file name differs
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });

app.post('/append', async (req, res) => {
  try {
    const { spreadsheetId, range, values } = req.body;
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      resource: { values },
    });
    res.status(200).json({ message: 'Row appended successfully' });
  } catch (error) {
    console.error('Append error:', error);
    res.status(error.code || 500).json({ message: error.message || 'Failed to append row' });
  }
});

app.post('/update', async (req, res) => {
  try {
    const { spreadsheetId, range, values } = req.body;
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range,
      valueInputOption: 'RAW',
      resource: { values },
    });
    res.status(200).json({ message: 'Cell updated successfully' });
  } catch (error) {
    console.error('Update error:', error);
    res.status(error.code || 500).json({ message: error.message || 'Failed to update cell' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});