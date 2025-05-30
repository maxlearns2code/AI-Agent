// This file contains the API endpoint for server-side speech-to-text processing
// Place this in your Next.js API routes folder (e.g., /pages/api/speech-to-text.ts or /app/api/speech-to-text/route.ts)

import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { v4 as uuidv4 } from 'uuid';

// For Next.js App Router
export async function POST(req: NextRequest) {
  try {
    // Get the form data from the request
    const formData = await req.formData();
    const audioFile = formData.get('audio') as File;
    
    if (!audioFile) {
      return NextResponse.json({ error: 'No audio file provided' }, { status: 400 });
    }
    
    // Save the audio file temporarily
    const tempDir = os.tmpdir();
    const fileName = `${uuidv4()}.webm`;
    const filePath = path.join(tempDir, fileName);
    
    // Convert the file to a buffer and save it
    const buffer = Buffer.from(await audioFile.arrayBuffer());
    fs.writeFileSync(filePath, buffer);
    
    // In a real implementation, you would send this file to a speech-to-text service
    // For example, using Google Cloud Speech-to-Text, Azure Speech Service, etc.
    
    // For this example, we'll simulate a successful transcription
    const transcription = "This is a simulated transcription of the audio.";
    
    // Clean up the temporary file
    fs.unlinkSync(filePath);
    
    return NextResponse.json({ text: transcription });
  } catch (error) {
    console.error('Error processing speech to text:', error);
    return NextResponse.json({ error: 'Failed to process audio' }, { status: 500 });
  }
}

// For Next.js Pages Router
/*
import type { NextApiRequest, NextApiResponse } from 'next';
import formidable from 'formidable';
import fs from 'fs';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const form = new formidable.IncomingForm();
    
    form.parse(req, async (err, fields, files) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to parse form data' });
      }
      
      const audioFile = files.audio;
      if (!audioFile) {
        return res.status(400).json({ error: 'No audio file provided' });
      }
      
      // In a real implementation, you would send this file to a speech-to-text service
      // For example, using Google Cloud Speech-to-Text, Azure Speech Service, etc.
      
      // For this example, we'll simulate a successful transcription
      const transcription = "This is a simulated transcription of the audio.";
      
      return res.status(200).json({ text: transcription });
    });
  } catch (error) {
    console.error('Error processing speech to text:', error);
    return res.status(500).json({ error: 'Failed to process audio' });
  }
}
*/
