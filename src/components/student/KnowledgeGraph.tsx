import { useEffect, useRef, useState } from 'react';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  status: 'mastered' | 'weak' | 'learning';
  connections: string[];
}

const knowledgeNodes: Node[] = [
  { id: 'js-basics', label: 'JS Basics', x: 200, y: 150, status: 'mastered', connections: ['variables', 'functions'] },
  { id: 'variables', label: 'Variables', x: 100, y: 250, status: 'mastered', connections: ['data-types'] },
  { id: 'functions', label: 'Functions', x: 300, y: 250, status: 'mastered', connections: ['arrays', 'objects'] },
  { id: 'data-types', label: 'Data Types', x: 50, y: 350, status: 'mastered', connections: [] },
  { id: 'arrays', label: 'Arrays', x: 250, y: 370, status: 'weak', connections: ['array-methods'] },
  { id: 'objects', label: 'Objects', x: 380, y: 320, status: 'learning', connections: ['dom'] },
  { id: 'array-methods', label: 'Array Methods', x: 180, y: 450, status: 'weak', connections: [] },
  { id: 'dom', label: 'DOM', x: 420, y: 420, status: 'learning', connections: ['react-basics'] },
  { id: 'react-basics', label: 'React Basics', x: 350, y: 500, status: 'learning', connections: [] },
];

const getNodeColor = (status: Node['status']) => {
  switch (status) {
    case 'mastered': return { fill: 'hsl(160, 84%, 39%)', glow: 'hsl(160, 84%, 50%)' };
    case 'weak': return { fill: 'hsl(0, 84%, 60%)', glow: 'hsl(0, 84%, 70%)' };
    case 'learning': return { fill: 'hsl(263, 70%, 58%)', glow: 'hsl(263, 70%, 68%)' };
  }
};

export function KnowledgeGraph() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [pulsePhase, setPulsePhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePhase(prev => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const getNodeById = (id: string) => knowledgeNodes.find(n => n.id === id);

  return (
    <div className="relative w-full h-full min-h-[500px]">
      <svg 
        viewBox="0 0 500 550" 
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 0 10px hsl(263 70% 58% / 0.2))' }}
      >
        {/* Background stars */}
        {Array.from({ length: 50 }).map((_, i) => (
          <circle
            key={`star-${i}`}
            cx={Math.random() * 500}
            cy={Math.random() * 550}
            r={Math.random() * 1.5 + 0.5}
            fill="hsl(210 40% 98% / 0.3)"
            style={{
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}

        {/* Connection lines */}
        {knowledgeNodes.map(node => 
          node.connections.map(connId => {
            const target = getNodeById(connId);
            if (!target) return null;
            return (
              <line
                key={`${node.id}-${connId}`}
                x1={node.x}
                y1={node.y}
                x2={target.x}
                y2={target.y}
                stroke="hsl(217 33% 30%)"
                strokeWidth="2"
                strokeDasharray="4 4"
                className="transition-all duration-300"
                style={{
                  opacity: hoveredNode === node.id || hoveredNode === connId ? 1 : 0.4,
                }}
              />
            );
          })
        )}

        {/* Nodes */}
        {knowledgeNodes.map((node, index) => {
          const colors = getNodeColor(node.status);
          const pulseScale = 1 + Math.sin((pulsePhase + index * 40) * Math.PI / 180) * 0.15;
          const isHovered = hoveredNode === node.id;
          
          return (
            <g 
              key={node.id}
              className="cursor-pointer transition-transform duration-200"
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)', transformOrigin: `${node.x}px ${node.y}px` }}
            >
              {/* Glow effect */}
              <circle
                cx={node.x}
                cy={node.y}
                r={20 * pulseScale}
                fill={colors.glow}
                opacity={0.3}
                style={{ filter: 'blur(8px)' }}
              />
              
              {/* Main node */}
              <circle
                cx={node.x}
                cy={node.y}
                r={12}
                fill={colors.fill}
                stroke={isHovered ? 'hsl(210 40% 98%)' : colors.glow}
                strokeWidth={isHovered ? 3 : 2}
                className="transition-all duration-200"
              />
              
              {/* Label */}
              <text
                x={node.x}
                y={node.y + 28}
                textAnchor="middle"
                fill="hsl(210 40% 98%)"
                fontSize="11"
                fontWeight="500"
                className="pointer-events-none"
                style={{ 
                  opacity: isHovered ? 1 : 0.8,
                  textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                }}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Add CSS for twinkling stars */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}
