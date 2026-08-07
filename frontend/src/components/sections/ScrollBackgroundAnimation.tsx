"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollBackgroundAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();

  // Parallax transform for scroll reaction
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 0.95, 0.85]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle nodes definition
    const nodeCount = Math.min(Math.floor(width / 22), 65);
    const nodes: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      pulse: number;
      baseY: number;
    }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      nodes.push({
        x,
        y,
        baseY: y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 1.2,
        alpha: Math.random() * 0.5 + 0.3,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;

    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Render connected nodes & glowing particles
      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];

        // Flowing from upper-right to center/bottom-left
        nodeA.x -= 0.6; 
        nodeA.y += 0.4;
        
        nodeA.x += nodeA.vx;
        nodeA.y += Math.sin(time * 1.5 + nodeA.pulse) * 0.2;

        // Wrap around bounds for continuous flow
        if (nodeA.x < -100) nodeA.x = width + 100;
        if (nodeA.y > height + 100) nodeA.y = -100;

        nodeA.pulse += 0.02;
        const currentRadius = nodeA.radius + Math.sin(nodeA.pulse) * 0.5;

        // Draw glowing white lines between close nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = nodeB.x - nodeA.x;
          const dy = nodeB.y - nodeA.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            const lineAlpha = (1 - dist / 180) * 0.15; // 15% opacity max
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            // Using a very light cyan/teal for lines so they appear as soft glowing white/cyan on a light background
            ctx.strokeStyle = `rgba(34, 211, 238, ${lineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw node point with soft teal and cyan glowing volumetric light
        const grad = ctx.createRadialGradient(
          nodeA.x,
          nodeA.y,
          0,
          nodeA.x,
          nodeA.y,
          currentRadius * 6
        );
        grad.addColorStop(0, `rgba(8, 145, 178, ${nodeA.alpha * 0.3})`); // Teal glow
        grad.addColorStop(0.4, `rgba(34, 211, 238, ${nodeA.alpha * 0.15})`); // Soft cyan bokeh
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.beginPath();
        ctx.arc(nodeA.x, nodeA.y, currentRadius * 5, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Core teal node
        ctx.beginPath();
        ctx.arc(nodeA.x, nodeA.y, currentRadius * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(8, 145, 178, 0.8)`; // Solid Teal core
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <motion.div
      style={{ y, opacity }}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background"
    >
      <div className="absolute inset-0 bg-gradient-to-bl from-white via-transparent to-white opacity-40 z-10" />
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-20"
      />
    </motion.div>
  );
}
