// HashFlow.jsx
import React, { useEffect, useState } from 'react';
import ReactFlow, { Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';
import { getHashSteps } from './getHash';
import './HashFlow.css'; // External stylesheet

const HashFlow = () => {
  const [input, setInput] = useState('hello');
  const [algorithm, setAlgorithm] = useState('SHA-256');
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  useEffect(() => {
    const updateNodes = async () => {
      const { encoded, humanRedableHash, hashtoString } = await getHashSteps(input, algorithm);

      const newNodes = [
        {
          id: '1',
          type: 'input',
          data: { label: `Input: "${input}"` },
          position: { x: 0, y: 100 },
        },
        {
          id: '2',
          data: {
            label: `We convert the input string "${input}" to binary\n\nbecause hash functions require binary input.\nSo we need to do this conversion first.\n\nHere is the output:\n${encoded}`,
          },
          position: { x: 300, y: 100 },
        },
        {
          id: '3',
          data: {
            label: `Now we use crypto.subtle.digest() with:\n\n- the binary data from the previous step\n- and the algorithm name "${algorithm}"\n\nto generate the hash result.`,
          },
          position: { x: 600, y: 100 },
        },
        {
          id: '4',
          data: {
            label: `Convert to Human Readable Array:\n\n→ ${humanRedableHash}`,
          },
          position: { x: 900, y: 100 },
        },
        {
          id: '5',
          type: 'output',
          data: {
            label: `Concat all array values and make final string:\n\n${hashtoString}`,
          },
          position: { x: 1200, y: 100 },
          style: { width: 320, whiteSpace: 'normal', overflowWrap: 'break-word', fontSize: '16px' },
        },
      ];

      const newEdges = newNodes.slice(0, -1).map((node, idx) => ({
        id: `e${node.id}-${newNodes[idx + 1].id}`,
        source: node.id,
        target: newNodes[idx + 1].id,
        animated: true,
      }));

      setNodes(newNodes.map(n => ({
        ...n,
        style: {
          fontSize: '16px',
          padding: 12,
          width:'150px',
          borderRadius: 8,
          backgroundColor: '#f0f0f0',
          whiteSpace: 'pre-line',
          ...n.style,
        }
      })));

      setEdges(newEdges);
    };

    updateNodes();
  }, [input, algorithm]);

  return (
    <div className="hashflow-container">
      <div className="hashflow-input">
        <label>
          <strong>Enter text:</strong>{' '}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{ fontSize: '16px', padding: '6px 12px' }}
          />
        </label>
        <label>
          <strong>Algorithm:</strong>{' '}
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
            style={{ fontSize: '16px', padding: '6px 12px' }}
          >
            <option value="SHA-1">SHA-1</option>
            <option value="SHA-256">SHA-256</option>
            <option value="SHA-384">SHA-384</option>
            <option value="SHA-512">SHA-512</option>
          </select>
        </label>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        proOptions={{ hideAttribution: true }}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};

export default HashFlow;