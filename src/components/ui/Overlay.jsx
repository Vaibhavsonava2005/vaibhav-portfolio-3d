import React, { useEffect, useRef, useState } from 'react';

const Joystick = ({ onMove }) => {
    const [active, setActive] = useState(false);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const baseRef = useRef(null);
    const maxRadius = 40;

    const handleStart = (e) => {
        e.preventDefault();
        setActive(true);
        updatePos(e);
    };

    const handleMove = (e) => {
        if (active) {
            e.preventDefault();
            updatePos(e);
        }
    };

    const handleEnd = () => {
        setActive(false);
        setPos({ x: 0, y: 0 });
        onMove(0);
    };

    const updatePos = (e) => {
        if (!baseRef.current) return;

        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;

        const rect = baseRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        let dx = clientX - centerX;
        let dy = clientY - centerY;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > maxRadius) {
            const angle = Math.atan2(dy, dx);
            dx = Math.cos(angle) * maxRadius;
            dy = Math.sin(angle) * maxRadius;
        }

        setPos({ x: dx, y: dy });
        const normalizedY = dy / maxRadius;
        onMove(normalizedY);
    };

    useEffect(() => {
        if (active) {
            window.addEventListener('mousemove', handleMove);
            window.addEventListener('mouseup', handleEnd);
            window.addEventListener('touchmove', handleMove, { passive: false });
            window.addEventListener('touchend', handleEnd);
        }
        return () => {
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('mouseup', handleEnd);
            window.removeEventListener('touchmove', handleMove);
            window.removeEventListener('touchend', handleEnd);
        };
    }, [active]);

    return (
        <div
            ref={baseRef}
            onMouseDown={handleStart}
            onTouchStart={handleStart}
            style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'grab',
                touchAction: 'none',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                pointerEvents: 'auto'
            }}
        >
            <span style={{
                position: 'absolute',
                fontSize: '9px',
                color: 'rgba(255,255,255,0.4)',
                pointerEvents: 'none',
                top: '15px',
                fontWeight: 'bold',
                letterSpacing: '1px'
            }}>
                SCROLL
            </span>

            <div
                style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #ffd700 0%, #ff6b6b 100%)',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.5), inset 0 2px 5px rgba(255,255,255,0.4)',
                    position: 'absolute',
                    transform: `translate(${pos.x}px, ${pos.y}px)`,
                    transition: active ? 'none' : 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    pointerEvents: 'none',
                }}
            />
        </div>
    );
};

const Overlay = () => {
    const scrollSpeedRef = useRef(0);
    const animationFrameRef = useRef(null);
    const scrollTargetRef = useRef(null);

    const findScrollContainer = () => {
        if (scrollTargetRef.current) return scrollTargetRef.current;
        const candidates = document.querySelectorAll('div');
        for (const div of candidates) {
            const style = window.getComputedStyle(div);
            if ((style.overflowY === 'scroll' || style.overflowY === 'auto') && div.scrollHeight > window.innerHeight) {
                scrollTargetRef.current = div;
                return div;
            }
        }
        return null;
    };

    const scrollTick = () => {
        if (Math.abs(scrollSpeedRef.current) > 0.05) {
            const container = findScrollContainer();
            if (container) {
                // Speed multiplier REDUCED from 40 to 15 for better mobile control
                container.scrollTop += scrollSpeedRef.current * 15;
            }
        }
        animationFrameRef.current = requestAnimationFrame(scrollTick);
    };

    useEffect(() => {
        scrollTick();
        return () => cancelAnimationFrame(animationFrameRef.current);
    }, []);

    const handleJoystickMove = (val) => {
        if (Math.abs(val) < 0.1) {
            scrollSpeedRef.current = 0;
        } else {
            const sign = Math.sign(val);
            scrollSpeedRef.current = sign * Math.pow(Math.abs(val), 1.6);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            fontFamily: "'Inter', system-ui, sans-serif",
        }}>

            {/* ===== BOTTOM CONTROLS ===== */}
            <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'flex-end',
                padding: '0 30px 40px',
                pointerEvents: 'auto',
            }}>
                {/* ===== CUSTOM JOYSTICK ===== */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px'
                }}>
                    <div style={{
                        color: '#ffd700',
                        fontSize: '10px',
                        fontWeight: 'bold',
                        letterSpacing: '0.1em',
                        marginBottom: '-4px',
                        textTransform: 'uppercase',
                        textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                        animation: 'pulse 2s infinite',
                    }}>
                        Start Ride
                    </div>

                    <Joystick onMove={handleJoystickMove} />
                </div>
            </div>

            <style>{`
        @keyframes pulse {
          0% { opacity: 0.6; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 0.6; transform: scale(0.95); }
        }
      `}</style>
        </div>
    );
};

export default Overlay;
