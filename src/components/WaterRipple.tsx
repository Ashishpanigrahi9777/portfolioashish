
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
  }>>([]);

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

    const addRipple = (x: number, y: number) => {
      ripples.current.push({
        x,
        y,
        radius: 0,
        maxRadius: Math.random() * 100 + 50,
        alpha: 0.6,
        speed: Math.random() * 2 + 1
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.7) { // Only create ripples occasionally for performance
        addRipple(e.clientX, e.clientY);
      }
    };

    const handleClick = (e: MouseEvent) => {
      // Create multiple ripples on click
      for (let i = 0; i < 3; i++) {
        setTimeout(() => addRipple(e.clientX, e.clientY), i * 100);
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ripples.current = ripples.current.filter(ripple => {
        ripple.radius += ripple.speed;
        ripple.alpha -= 0.01;

        if (ripple.alpha > 0 && ripple.radius < ripple.maxRadius) {
          // Create gradient for water-like effect
          const gradient = ctx.createRadialGradient(
            ripple.x, ripple.y, ripple.radius * 0.1,
            ripple.x, ripple.y, ripple.radius
          );
          gradient.addColorStop(0, `rgba(59, 130, 246, ${ripple.alpha * 0.8})`);
          gradient.addColorStop(0.5, `rgba(147, 51, 234, ${ripple.alpha * 0.4})`);
          gradient.addColorStop(1, `rgba(59, 130, 246, 0)`);

          ctx.globalCompositeOperation = 'screen';
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
          ctx.fill();

          // Add inner glow
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(147, 197, 253, ${ripple.alpha})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.radius * 0.7, 0, Math.PI * 2);
          ctx.stroke();

          ctx.globalCompositeOperation = 'source-over';
          return true;
        }
        return false;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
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
