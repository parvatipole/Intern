# VisioMind Frontend

React application with modern UI for image upload, analysis display, and interactive chat.

## Features

- **Image Upload**: Drag-and-drop interface with preview
- **Results Display**: Organized panels for OCR, classification, and analysis
- **Interactive Chat**: Real-time conversation about analysis results
- **Responsive Design**: Mobile-friendly with Tailwind CSS

## Installation

```bash
npm install
```

## Running

```bash
# Development
npm run dev

# Build for production
npm run build
```

## Components

### Home
- Landing page with feature overview
- Navigation to upload functionality

### ImageUploader
- File selection with drag-and-drop
- Image preview and validation
- Optional query input for analysis

### ResultsPanel
- Displays original image
- Shows OCR extracted text
- Presents classification results
- Displays AI analysis and recommendations

### ChatBox
- Interactive conversation interface
- Context-aware responses
- Message history with timestamps

## Styling

Built with Tailwind CSS for consistent, responsive design. Key design principles:

- Clean, modern interface
- Intuitive user flows
- Accessible color schemes
- Mobile-first responsive layout
