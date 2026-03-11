import React from 'react';
import { Text } from '@react-three/drei';

const Billboard = ({ position, title, subtitle, company, dates, color, textColor = '#ffffff', isMobile }) => {
    const boardWidth = isMobile ? 3.5 : 4.5;
    const boardHeight = isMobile ? 2.5 : 3;
    const titleSize = isMobile ? 0.28 : 0.35;
    const subtitleSize = isMobile ? 0.18 : 0.22;
    const companySize = isMobile ? 0.22 : 0.28;
    const dateSize = isMobile ? 0.15 : 0.18;

    return (
        <group position={position}>
            {/* Board */}
            <mesh position={[0, 2, 0]}>
                <planeGeometry args={[boardWidth, boardHeight]} />
                <meshStandardMaterial color={color} />
            </mesh>
            {/* Border glow */}
            <mesh position={[0, 2, -0.05]}>
                <planeGeometry args={[boardWidth + 0.2, boardHeight + 0.2]} />
                <meshStandardMaterial color={textColor} emissive={textColor} emissiveIntensity={0.2} />
            </mesh>

            {/* Title */}
            <Text position={[0, 2.6, 0.1]} fontSize={titleSize} color={textColor} outlineWidth={0.01} outlineColor="#000000" renderOrder={1}>
                {title}
            </Text>
            {/* Subtitle */}
            {subtitle && (
                <Text position={[0, 2.1, 0.1]} fontSize={subtitleSize} color={textColor} outlineWidth={0.01} outlineColor="#000000" maxWidth={boardWidth - 0.5} textAlign="center">
                    {subtitle}
                </Text>
            )}
            {/* Company */}
            <Text position={[0, 1.5, 0.1]} fontSize={companySize} color={textColor} outlineWidth={0.01} outlineColor="#000000">
                {company}
            </Text>
            {/* Dates */}
            {dates && (
                <Text position={[0, 1.0, 0.1]} fontSize={dateSize} color={textColor} opacity={0.8}>
                    {dates}
                </Text>
            )}

            {/* Stand */}
            <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[0.06, 0.06, 4]} />
                <meshStandardMaterial color="#888" />
            </mesh>
        </group>
    );
};

const ExperienceTunnel = ({ position, isMobile }) => {
    // Mobile: all billboards centered (x=0), Desktop: alternating left/right
    const xOffset = isMobile ? 0 : 2;

    return (
        <group position={position}>
            {/* Tunnel Rings */}
            {[...Array(8)].map((_, i) => (
                <mesh key={i} position={[0, 1, i * -4]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[4.5, 0.06, 16, 64]} />
                    <meshStandardMaterial color="#4f46e5" emissive="#4f46e5" emissiveIntensity={0.4} />
                </mesh>
            ))}

            <Billboard
                position={[-xOffset, 0, -5]}
                title="AI Research Expert"
                subtitle="LLM Optimization via RLHF"
                company="Outlier AI (Scale AI)"
                dates="Nov 2023 — Sep 2025"
                color="#8b5cf6"
                isMobile={isMobile}
            />
            <Billboard
                position={[xOffset, 0, -10]}
                title="Language Annotation"
                subtitle="Boosted model accuracy by 30%"
                company="Uber AI Solutions"
                dates="Jul 2025 — Nov 2025"
                color="#1e293b"
                textColor="#f1f5f9"
                isMobile={isMobile}
            />
            <Billboard
                position={[-xOffset, 0, -15]}
                title="Gamer Intern"
                subtitle="AI-driven testing protocols"
                company="Highbrow Technology"
                dates="Oct 2025 — Jan 2026"
                color="#ef4444"
                isMobile={isMobile}
            />
            <Billboard
                position={[xOffset, 0, -20]}
                title="Volunteer"
                subtitle="Health initiatives"
                company="United Nations (WHO)"
                dates="Jul 2025 — Present"
                color="#3b82f6"
                isMobile={isMobile}
            />
        </group>
    );
};

export default ExperienceTunnel;
