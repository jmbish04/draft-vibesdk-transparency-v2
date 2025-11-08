
import React, { useState, useEffect } from 'react';
import Card from './Card';

const nodes = [
  { id: 'start', x: 50, y: 150, label: 'Start', type: 'start' },
  { id: 'plan', x: 200, y: 80, label: 'Plan', type: 'process' },
  { id: 'check', x: 200, y: 220, label: 'Verify', type: 'process' },
  { id: 'conflict', x: 350, y: 80, label: 'Conflict?', type: 'decision' },
  { id: 'exec', x: 500, y: 220, label: 'Execute', type: 'end' },
  { id: 'resolve', x: 500, y: 80, label: 'Resolve', type: 'error' },
];

const edges = [
  { source: 'start', target: 'plan' },
  { source: 'start', target: 'check' },
  { source: 'plan', target: 'conflict' },
  { source: 'check', target: 'exec' },
  { source: 'conflict', target: 'resolve', confidence: 30 },
  { source: 'conflict', target: 'exec', confidence: 70 },
];

const Node: React.FC<{ x: number, y: number, label: string, type: string, isActive: boolean }> = ({ x, y, label, type, isActive }) => {
    let fill = 'fill-white';
    let stroke = 'stroke-gray-300';
    let textFill = 'fill-gray-600';

    if (isActive) {
        stroke = 'stroke-blue-500';
        fill = 'fill-blue-50';
        textFill = 'fill-blue-800';
    } else if (type === 'start') {
        fill = 'fill-green-500';
        stroke = 'stroke-green-600';
        textFill = 'fill-white';
    } else if (type === 'end') {
        fill = 'fill-purple-500';
        stroke = 'stroke-purple-600';
        textFill = 'fill-white';
    } else if (type === 'error') {
        fill = 'fill-red-100';
        stroke = 'stroke-red-500';
        textFill = 'fill-red-800';
    }

    return (
        <g transform={`translate(${x},${y})`} className="cursor-pointer node group">
            <circle r="40" className={`${fill} ${stroke} transition-all duration-300`} strokeWidth={isActive ? 4 : 2.5} />
            <text textAnchor="middle" dy=".3em" className={`${textFill} font-semibold text-sm node-text`}>
                {label}
            </text>
        </g>
    );
};

const Edge: React.FC<{ sourceNode: any, targetNode: any, isActive: boolean, confidence?: number }> = ({ sourceNode, targetNode, isActive, confidence }) => {
    const stroke = isActive ? 'stroke-blue-500' : 'stroke-gray-300';
    const midX = (sourceNode.x + targetNode.x) / 2;
    const midY = (sourceNode.y + targetNode.y) / 2;
    
    return (
        <g>
            <path
              d={`M${sourceNode.x},${sourceNode.y} L${targetNode.x},${targetNode.y}`}
              className={`${stroke} edge`}
              strokeWidth={isActive ? 3 : 2}
              markerEnd={isActive ? "url(#arrow-active)" : "url(#arrow-inactive)"}
            />
            {confidence && (
                <text x={midX} y={midY - 8} textAnchor="middle" className={`text-xs font-bold ${isActive ? 'fill-blue-600' : 'fill-gray-400'}`}>
                    {confidence}%
                </text>
            )}
        </g>
    );
};

const NodeGraph: React.FC = () => {
    const [activePath, setActivePath] = useState(0);
    const paths = [
        ['start', 'plan', 'conflict', 'exec'],
        ['start', 'plan', 'conflict', 'resolve']
    ];
    
    useEffect(() => {
        const interval = setInterval(() => {
            setActivePath(prev => (prev + 1) % paths.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const activeNodes = new Set(paths[activePath]);
    const activeEdges = new Set<string>();
    for (let i = 0; i < paths[activePath].length - 1; i++) {
        activeEdges.add(`${paths[activePath][i]}-${paths[activePath][i+1]}`);
    }

    return (
        <Card
            title="5. Node Graph AI Thinking"
            description="An expandable decision tree showing the AI's thought process, confidence scores, and error states."
        >
            <div className="w-full h-96">
                <svg viewBox="0 0 550 300" className="w-full h-full">
                    <defs>
                        <marker id="arrow-inactive" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="#d1d5db" />
                        </marker>
                         <marker id="arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
                        </marker>
                    </defs>
                    <g>
                        {edges.map((edge) => {
                            const sourceNode = nodes.find(n => n.id === edge.source);
                            const targetNode = nodes.find(n => n.id === edge.target);
                            if (!sourceNode || !targetNode) return null;
                            return (
                                <Edge
                                    key={`${edge.source}-${edge.target}`}
                                    sourceNode={sourceNode}
                                    targetNode={targetNode}
                                    isActive={activeEdges.has(`${edge.source}-${edge.target}`)}
                                    confidence={edge.confidence}
                                />
                            );
                        })}
                    </g>
                    <g>
                        {nodes.map(node => (
                            <Node 
                                key={node.id} 
                                {...node} 
                                isActive={activeNodes.has(node.id)}
                            />
                        ))}
                    </g>
                </svg>
            </div>
        </Card>
    );
};

export default NodeGraph;
