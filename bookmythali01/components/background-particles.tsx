"use client";

import React, { useEffect, useRef } from "react";

export function BackgroundParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let particles: Particle[] = [];
        const PARTICLE_COUNT = 250;
        const FIELD_OF_VIEW = 250;
        let mouse = { x: -1000, y: -1000 };
        let animationFrameId: number;

        class Particle {
            x: number = 0;
            y: number = 0;
            z: number = 0;
            size: number = 0;
            baseSpeed: number = 0;
            projectedX: number = 0;
            projectedY: number = 0;
            projectedSize: number = 0;
            hue: number = 0;
            sat: number = 0;
            light: number = 0;
            alpha: number = 0;

            constructor() {
                this.init();
            }

            init() {
                if (!canvas) return;
                this.x = (Math.random() - 0.5) * canvas.width * 2.5;
                this.y = (Math.random() - 0.5) * canvas.height * 2.5;
                this.z = Math.random() * FIELD_OF_VIEW;
                this.size = 1.2;
                this.baseSpeed = Math.random() * 0.8 + 0.4;
            }

            update() {
                if (!canvas) return;
                this.z -= this.baseSpeed;
                if (this.z < 1) {
                    this.z = FIELD_OF_VIEW;
                    this.x = (Math.random() - 0.5) * canvas.width * 2.5;
                    this.y = (Math.random() - 0.5) * canvas.height * 2.5;
                }

                this.projectedX =
                    (this.x / this.z) * FIELD_OF_VIEW + canvas.width / 2;
                this.projectedY =
                    (this.y / this.z) * FIELD_OF_VIEW + canvas.height / 2;
                this.projectedSize = (FIELD_OF_VIEW / this.z) * this.size;

                // Dynamic Logic (Light Mode Only)
                const heatFactor = 1 - this.z / FIELD_OF_VIEW;

                // Light Mode: Clean (Blue to Light Blue)
                this.hue = 210 + heatFactor * 20; // Google Blue range
                this.sat = 80;
                this.light = 50 + heatFactor * 20;
                this.alpha = 0.2 + heatFactor * 0.6;

                // Mouse Interaction
                const dx = mouse.x - this.projectedX;
                const dy = mouse.y - this.projectedY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    const angle = Math.atan2(dy, dx);
                    const force = (100 - dist) * 0.1;
                    this.x -= Math.cos(angle) * force;
                    this.y -= Math.sin(angle) * force;
                }
            }

            draw() {
                if (!canvas || !ctx) return;
                if (this.projectedX < 0 || this.projectedX > canvas.width) return;
                ctx.beginPath();
                ctx.arc(
                    this.projectedX,
                    this.projectedY,
                    this.projectedSize,
                    0,
                    Math.PI * 2
                );
                ctx.fillStyle = `hsla(${this.hue}, ${this.sat}%, ${this.light}%, ${this.alpha})`;
                ctx.fill();
            }
        }

        const setup = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
        };

        const loop = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => {
                p.update();
                p.draw();
            });
            animationFrameId = requestAnimationFrame(loop);
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const handleResize = () => {
            setup();
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("resize", handleResize);

        setup();
        loop();

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
        />
    );
}
