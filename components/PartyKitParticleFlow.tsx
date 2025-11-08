
import React from 'react';
import Card from './Card';

const PartyKitParticleFlow: React.FC = () => {
  return (
    <Card
      title="4. PartyKit Particle Flow"
      description="Animated particles represent CRDT updates flowing between clients and the central PartyKit room."
      className="bg-gray-900"
    >
        <div className="w-full h-80">
            <svg viewBox="0 0 800 300" className="w-full h-full">
                {/* Components */}
                <g transform="translate(100, 150)">
                    <rect x="-50" y="-30" width="100" height="60" rx="10" fill="#1f2937" stroke="#3b82f6" strokeWidth="2" />
                    <text y="5" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">Client A</text>
                </g>
                <g transform="translate(400, 150)">
                    <circle r="60" fill="#1f2937" stroke="#a855f7" strokeWidth="3" />
                    <text y="-10" textAnchor="middle" fill="#d8b4fe" fontSize="14" fontWeight="bold">PartyKit</text>
                    <text y="15" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">Room</text>
                </g>
                <g transform="translate(700, 80)">
                    <rect x="-50" y="-30" width="100" height="60" rx="10" fill="#1f2937" stroke="#10b981" strokeWidth="2" />
                    <text y="5" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">Client B</text>
                </g>
                 <g transform="translate(700, 220)">
                    <rect x="-50" y="-30" width="100" height="60" rx="10" fill="#1f2937" stroke="#ef4444" strokeWidth="2" />
                    <text y="5" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">Client C</text>
                </g>

                {/* Paths for particles */}
                <path id="path-a-pk" d="M 150,150 L 340,150" fill="none" />
                <path id="path-pk-a" d="M 340,150 L 150,150" fill="none" />
                <path id="path-pk-b" d="M 450,125 C 550,125 600,80 650,80" fill="none" />
                <path id="path-b-pk" d="M 650,80 C 600,80 550,125 450,125" fill="none" />
                <path id="path-pk-c" d="M 450,175 C 550,175 600,220 650,220" fill="none" />
                <path id="path-c-pk" d="M 650,220 C 600,220 550,175 450,175" fill="none" />

                {/* Particles */}
                <circle r="5" className="particle-blue" style={{ offsetPath: 'path("M 150,150 L 340,150")', animationDelay: '0s' }} />
                <circle r="5" className="particle-green" style={{ offsetPath: 'path("M 340,150 L 150,150")', animationDelay: '1.5s' }} />
                
                <circle r="5" className="particle-blue" style={{ offsetPath: 'path("M 450,125 C 550,125 600,80 650,80")', animationDelay: '0.5s' }} />
                <circle r="5" className="particle-green" style={{ offsetPath: 'path("M 650,80 C 600,80 550,125 450,125")', animationDelay: '2s' }} />

                <circle r="5" className="particle-red" style={{ offsetPath: 'path("M 650,220 C 600,220 550,175 450,175")', animationDelay: '1s' }} />
                <circle r="5" className="particle-blue" style={{ offsetPath: 'path("M 450,175 C 550,175 600,220 650,220")', animationDelay: '2.5s' }} />
            </svg>
        </div>
    </Card>
  );
};

export default PartyKitParticleFlow;
