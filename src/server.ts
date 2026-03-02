import express, { Express, Request, Response } from 'express';
import fileUpload from 'express-fileupload';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Routes

// Serve the main practice page
app.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// API endpoint to handle form submission
app.post('/api/form/submit', (req: Request, res: Response) => {
  try {
    const { yearsOfExperience, automationTools } = req.body;
    
    if (!yearsOfExperience || !automationTools) {
      return res.status(400).json({ 
        success: false, 
        message: 'yearsOfExperience and automationTools are required' 
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Form submitted successfully',
      data: {
        yearsOfExperience,
        automationTools: Array.isArray(automationTools) ? automationTools : [automationTools],
        submittedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// API endpoint to handle file upload
app.post('/api/file/upload', (req: Request, res: Response) => {
  try {
    if (!req.files || Object.keys(req.files).length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No file uploaded' 
      });
    }

    const uploadedFile = req.files.file as fileUpload.UploadedFile;
    
    return res.status(200).json({
      success: true,
      message: 'File uploaded successfully',
      data: {
        fileName: uploadedFile.name,
        fileSize: uploadedFile.size,
        mimeType: uploadedFile.mimetype,
        uploadedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: 'File upload error' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
