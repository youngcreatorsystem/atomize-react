#!/usr/bin/env node
/**
 * Decodes a Figma `.fig` local copy into plain JSON, fully offline.
 *
 * A `.fig` is a zip holding `canvas.fig` (+ images). `canvas.fig` is a
 * "fig-kiwi" container: an 8-byte magic, a uint32 version, then length-prefixed
 * chunks. Chunk 0 is the kiwi binary schema, chunk 1 the encoded document
 * message. Chunks are raw-deflate or zstd compressed.
 *
 * Usage: node decode-fig.mjs <canvas.fig> <out-dir>
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { inflateRawSync, inflateSync } from 'node:zlib';
import { join } from 'node:path';
import { decodeBinarySchema, compileSchema } from 'kiwi-schema';
import { decompress as zstdDecompress } from 'fzstd';

const [, , input, outDir] = process.argv;
if (!input || !outDir) {
  console.error('Usage: node decode-fig.mjs <canvas.fig> <out-dir>');
  process.exit(1);
}

const ZSTD_MAGIC = [0x28, 0xb5, 0x2f, 0xfd];

function decompressChunk(bytes) {
  if (ZSTD_MAGIC.every((b, i) => bytes[i] === b)) return zstdDecompress(bytes);
  try {
    return inflateRawSync(bytes);
  } catch {
    return inflateSync(bytes);
  }
}

const file = readFileSync(input);
const magic = file.subarray(0, 8).toString('latin1');
if (magic !== 'fig-kiwi') throw new Error(`Unexpected magic "${magic}"`);
const version = file.readUInt32LE(8);

const chunks = [];
let offset = 12;
while (offset < file.length) {
  const size = file.readUInt32LE(offset);
  offset += 4;
  chunks.push(file.subarray(offset, offset + size));
  offset += size;
}
if (chunks.length < 2) throw new Error(`Expected 2+ chunks, got ${chunks.length}`);

const schema = decodeBinarySchema(new Uint8Array(decompressChunk(chunks[0])));
const compiled = compileSchema(schema);
const message = compiled.decodeMessage(new Uint8Array(decompressChunk(chunks[1])));

mkdirSync(outDir, { recursive: true });

// Binary blobs (vector networks, commands) are kept out of the main JSON.
const replacer = (_key, value) => {
  // Short byte strings are hashes (e.g. of an image fill): keep them, as hex.
  if (value instanceof Uint8Array)
    return value.length <= 32
      ? { __bytes: value.length, hex: Buffer.from(value).toString('hex') }
      : { __bytes: value.length };
  if (typeof value === 'bigint') return value.toString();
  return value;
};

writeFileSync(join(outDir, 'schema.json'), JSON.stringify(schema));
writeFileSync(
  join(outDir, 'message-meta.json'),
  JSON.stringify(
    {
      version,
      type: message.type,
      keys: Object.keys(message),
      nodeCount: message.nodeChanges?.length ?? 0,
      blobCount: message.blobs?.length ?? 0,
    },
    null,
    2,
  ),
);

// One node per line: streamable, greppable, and safe for very large documents.
const lines = (message.nodeChanges ?? []).map((n) => JSON.stringify(n, replacer));
writeFileSync(join(outDir, 'nodes.ndjson'), lines.join('\n'));

// Geometry blobs (vector path commands) – one base64 blob per line, index = blob id.
writeFileSync(
  join(outDir, 'blobs.ndjson'),
  (message.blobs ?? []).map((b) => Buffer.from(b.bytes).toString('base64')).join('\n'),
);

console.log(`fig-kiwi v${version}: ${lines.length} nodes, ${message.blobs?.length ?? 0} blobs → ${outDir}`);
