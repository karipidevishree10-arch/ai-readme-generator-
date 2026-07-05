const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');

const router = express.Router();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Build the prompt sent to Claude from the project details the user submits
function buildPrompt(details) {
  const {
    projectName,
    description,
    techStack,
    features,
    installation,
    usage,
    license,
  } = details;

  return `You are an expert technical writer. Generate a polished, professional
README.md in Markdown for the following project. Use clear headings,
badges placeholders where relevant, and standard README sections
(Overview, Features, Tech Stack, Installation, Usage, License).
Only output the raw Markdown — no commentary, no code fences around the whole thing.

Project Name: ${projectName || 'Untitled Project'}
Description: ${description || 'No description provided.'}
Tech Stack: ${techStack || 'Not specified.'}
Key Features: ${features || 'Not specified.'}
Installation Steps: ${installation || 'Not specified.'}
Usage Instructions: ${usage || 'Not specified.'}
License: ${license || 'MIT'}
`;
}

router.post('/', async (req, res) => {
  try {
    const details = req.body;

    if (!details || !details.projectName) {
      return res.status(400).json({ error: 'projectName is required.' });
    }

    const prompt = buildPrompt(details);

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
    });

    const readme = message.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n');

    res.json({ readme });
  } catch (err) {
    console.error('Generation error:', err);
    res.status(500).json({ error: 'Failed to generate README. Please try again.' });
  }
});

module.exports = router;