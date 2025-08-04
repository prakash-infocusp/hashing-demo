// getHash.ts
export async function getHashSteps(message: string, algorithm: AlgorithmIdentifier = 'SHA-256') {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);

  const hashOuput = await crypto.subtle.digest(algorithm, data);
  const humanRedableHash = Array.from(new Uint8Array(hashOuput));
  const hashtoString = humanRedableHash.map((b) => b.toString()).join('');


  return {
    encoded: `[${Array.from(data).join(', ')}]`,
    hashOuput,
    humanRedableHash: `[${humanRedableHash.join(', ')}]`,
    hashtoString,
  };
}
