# LGU Pulse HR - Local Setup Guide

This is a human resource management system built for Local Government Units, featuring automated attendance tracking, leave management, and AI-powered policy guidance.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **AI**: Genkit with Google Gemini 2.5 Flash
- **Icons**: Lucide React
- **Components**: Radix UI (via ShadCN)

## Local Prerequisites
- **Node.js**: Version 18.x or higher
- **npm**: Included with Node.js

## Getting Started Locally

1. **Install Dependencies**:
   Once you have the project files locally, run:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   Create a `.env` file in the root directory and add your Gemini API Key:
   ```env
   GOOGLE_GENAI_API_KEY=your_api_key_here
   ```

3. **Development Server**:
   Start the app on port 9002 (matching the Studio configuration):
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:9002` to view the application.

4. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

## Project Structure
- `src/ai/`: Genkit flow definitions and AI configuration.
- `src/app/`: Next.js routes and page layouts.
- `src/components/ui/`: Reusable ShadCN UI components.
- `src/lib/`: Mock data, utility functions, and type definitions.
