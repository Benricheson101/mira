import {createReadStream, unwatchFile} from 'node:fs';
import {basename} from 'node:path';

import {OpenAI, toStreamingFile} from 'openai';

import {loadConfig} from '../src/config';

const main = async () => {
  const config = loadConfig('./config.toml');

  const oai = new OpenAI({apiKey: config.slopcheck!.openai_api_key!});

  const imagePath = process.argv[2];
  if (!imagePath) {
    console.error('Missing image path');
    process.exit(1);
  }

  const imageName = basename(imagePath);

  const out = await oai.contentProvenanceChecks.create({
    file: toStreamingFile(createReadStream(imagePath), imageName, {
      type: 'image/png',
    }),
  });

  console.dir(out, {depth: null});

  unwatchFile('./config.toml');
};

main().catch(console.error);
