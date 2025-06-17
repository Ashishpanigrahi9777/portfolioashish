import { useEffect, useRef } from 'react';

const WaterRipple = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const ripples = useRef<Array<{
    x: number;
    y: number;
    radius: number;
    maxRadius: number;
    alpha: number;
    speed: number;
    color: {r: number, g: number, b: number};
  }>>([]);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const mouseTrail = useRef<Array<{x: number, y: number, timestamp: number}>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Enhanced ripple creation with color variation
    const addRipple = (x: number, y: number, intensity: number = 1) => {
      const colors = [
        {r: 59, g: 130, b: 246},   // blue
        {r: 147, g: 51, b: 234},   // purple
        {r: 236, g: 72, b: 153},   // pink
        {r: 16, g: 185, b: 129},   // emerald
        {r: 245, g: 101, b: 101}   // red
      ];
      
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      ripples.current.push({
        x,
        y,
        radius: 0,
        maxRadius: Math.random() * 120 + 80 * intensity,
        alpha: 0.8 * intensity,
        speed: (Math.random() * 2 + 1.5) * intensity,
        color
      });
    };

    // Enhanced mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = Date.now();
      const dx = e.clientX - lastMousePos.current.x;
      const dy = e.clientY - lastMousePos.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const speed = distance / 16; // Approximate speed
      
      // Add to mouse trail
      mouseTrail.current.push({
        x: e.clientX,
        y: e.clientY,
        timestamp: currentTime
      });
      
      // Keep only recent trail points
      mouseTrail.current = mouseTrail.current.filter(point => currentTime - point.timestamp < 500);
      
      // Create ripples based on movement intensity
      if (distance > 2) {
        const intensity = Math.min(speed / 10, 2);
        if (Math.random() > 0.8 - (intensity * 0.3)) {
          addRipple(e.clientX, e.clientY, intensity);
        }
      }
      
      lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleClick = (e: MouseEvent) => {
      // Create multiple ripples on click with different timings
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          const offset = (Math.random() - 0.5) * 40;
          addRipple(e.clientX + offset, e.clientY + offset, 1.5);
        }, i * 80);
      }
    };

    // Enhanced animation with better water effects
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw mouse trail
      if (mouseTrail.current.length > 1) {
        for (let i = 1; i < mouseTrail.current.length; i++) {
          const prev = mouseTrail.current[i - 1];
          const curr = mouseTrail.current[i];
          const age = Date.now() - curr.timestamp;
          const alpha = Math.max(0, 1 - age / 500);
          
          if (alpha > 0) {
            const gradient = ctx.createLinearGradient(prev.x, prev.y, curr.x, curr.y);
            gradient.addColorStop(0, `rgba(59, 130, 246, ${alpha * 0.3})`);
            gradient.addColorStop(1, `rgba(147, 51, 234, ${alpha * 0.5})`);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.stroke();
          }
        }
      }

      // Enhanced ripple rendering
      ripples.current = ripples.current.filter(ripple => {
        ripple.radius += ripple.speed;
        ripple.alpha -= 0.008;

        if (ripple.alpha > 0 && ripple.radius < ripple.maxRadius) {
          // Main ripple with enhanced gradient
          const gradient = ctx.createRadialGradient(
            ripple.x, ripple.y, ripple.radius * 0.1,
            ripple.x, ripple.y, ripple.radius
          );
          gradient.addColorStop(0, `rgba(${ripple.color.r}, ${ripple.color.g}, ${ripple.color.b}, ${ripple.alpha})`);
          gradient.addColorStop(0.4, `rgba(${ripple.color.r}, ${ripple.color.g}, ${ripple.color.b}, ${ripple.alpha * 0.6})`);
          gradient.addColorStop(1, `rgba(${ripple.color.r}, ${ripple.color.g}, ${ripple.color.b}, 0)`);

          ctx.globalCompositeOperation = 'screen';
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
          ctx.fill();

          // Outer glow ring
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(${ripple.color.r + 50}, ${ripple.color.g + 50}, ${ripple.color.b + 50}, ${ripple.alpha * 0.8})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.radius * 0.9, 0, Math.PI * 2);
          ctx.stroke();

          // Inner sparkle
          if (ripple.radius < ripple.maxRadius * 0.3) {
            ctx.globalCompositeOperation = 'screen';
            ctx.fillStyle = `rgba(255, 255, 255, ${ripple.alpha * 0.6})`;
            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, ripple.radius * 0.1, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.globalCompositeOperation = 'source-over';
          return true;
        }
        return false;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    // Add automatic ambient ripples
    const createAmbientRipples = () => {
      if (Math.random() > 0.98) {
        addRipple(
          Math.random() * canvas.width,
          Math.random() * canvas.height,
          0.3
        );
      }
    };

    const ambientInterval = setInterval(createAmbientRipples, 100);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      clearInterval(ambientInterval);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default WaterRipple;
