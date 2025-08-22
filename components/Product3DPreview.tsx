'use client';

import { useEffect, useRef, useState } from 'react';

interface Product3DPreviewProps {
    productName: string;
    productImage?: string;
    className?: string;
}

export default function Product3DPreview({ productName, productImage, className = '' }: Product3DPreviewProps) {
    const mountRef = useRef<HTMLDivElement>(null);
    const [isClient, setIsClient] = useState(false);
    const sceneRef = useRef<any>(null);
    const rendererRef = useRef<any>(null);
    const animationIdRef = useRef<number | null>(null);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (!isClient || !mountRef.current) return;

        const initThreeJS = async () => {
            try {
                const THREE = await import('three');
                const mountElement = mountRef.current;
                if (!mountElement) return;

                // Scene setup
                const scene = new THREE.Scene();
                scene.background = new THREE.Color(0xf8fafc);
                sceneRef.current = scene;

                // Camera setup
                const camera = new THREE.PerspectiveCamera(
                    75,
                    mountElement.clientWidth / mountElement.clientHeight,
                    0.1,
                    1000
                );
                camera.position.z = 5;

                // Renderer setup
                const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
                renderer.setSize(mountElement.clientWidth, mountElement.clientHeight);
                renderer.setPixelRatio(window.devicePixelRatio);
                renderer.shadowMap.enabled = true;
                renderer.shadowMap.type = THREE.PCFSoftShadowMap;
                rendererRef.current = renderer;

                mountElement.appendChild(renderer.domElement);

                // Lighting
                const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
                scene.add(ambientLight);

                const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
                directionalLight.position.set(10, 10, 5);
                directionalLight.castShadow = true;
                scene.add(directionalLight);

                // Create product box
                const geometry = new THREE.BoxGeometry(2, 2, 2);
                let material: any;

                if (productImage) {
                    const textureLoader = new THREE.TextureLoader();
                    const texture = textureLoader.load(productImage);
                    material = new THREE.MeshLambertMaterial({ map: texture });
                } else {
                    // Create a gradient texture
                    const canvas = document.createElement('canvas');
                    canvas.width = 256;
                    canvas.height = 256;
                    const ctx = canvas.getContext('2d')!;

                    const gradient = ctx.createLinearGradient(0, 0, 256, 256);
                    gradient.addColorStop(0, '#2C3E50');
                    gradient.addColorStop(1, '#3498DB');

                    ctx.fillStyle = gradient;
                    ctx.fillRect(0, 0, 256, 256);

                    const texture = new THREE.CanvasTexture(canvas);
                    material = new THREE.MeshLambertMaterial({ map: texture });
                }

                const cube = new THREE.Mesh(geometry, material);
                cube.castShadow = true;
                cube.receiveShadow = true;
                scene.add(cube);

                // Add product name text
                const textGeometry = new THREE.PlaneGeometry(3, 0.5);
                const textCanvas = document.createElement('canvas');
                textCanvas.width = 512;
                textCanvas.height = 128;
                const textCtx = textCanvas.getContext('2d')!;

                // Text styling
                textCtx.fillStyle = '#2C3E50';
                textCtx.font = 'bold 32px Arial';
                textCtx.textAlign = 'center';
                textCtx.fillText(productName, 256, 80);

                const textTexture = new THREE.CanvasTexture(textCanvas);
                const textMaterial = new THREE.MeshBasicMaterial({
                    map: textTexture,
                    transparent: true,
                    alphaTest: 0.1
                });

                const textMesh = new THREE.Mesh(textGeometry, textMaterial);
                textMesh.position.set(0, -2.5, 0);
                scene.add(textMesh);

                // Animation loop
                const animate = () => {
                    animationIdRef.current = requestAnimationFrame(animate);

                    cube.rotation.x += 0.01;
                    cube.rotation.y += 0.01;

                    renderer.render(scene, camera);
                };

                animate();

                // Handle window resize
                const handleResize = () => {
                    if (!mountRef.current || !camera || !renderer) return;

                    camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
                };

                window.addEventListener('resize', handleResize);

                // Return cleanup function
                return () => {
                    window.removeEventListener('resize', handleResize);
                    if (animationIdRef.current) {
                        cancelAnimationFrame(animationIdRef.current);
                    }
                    if (mountRef.current && renderer.domElement && mountRef.current.contains(renderer.domElement)) {
                        mountRef.current.removeChild(renderer.domElement);
                    }
                    renderer.dispose();
                };
            } catch (error) {
                console.warn('Failed to initialize Three.js:', error);
                return () => { };
            }
        };

        let cleanup: (() => void) | undefined;

        initThreeJS().then((cleanupFn) => {
            cleanup = cleanupFn;
        });

        // Cleanup on unmount
        return () => {
            if (cleanup) {
                cleanup();
            }
        };
    }, [isClient, productName, productImage]);

    // Show placeholder on server side or while loading
    if (!isClient) {
        return (
            <div
                className={`w-full h-64 rounded-lg overflow-hidden shadow-lg bg-gray-200 flex items-center justify-center ${className}`}
                style={{ minHeight: '256px' }}
            >
                <div className="text-center">
                    <div className="text-4xl mb-2">📦</div>
                    <p className="text-gray-600 font-medium">{productName}</p>
                    <p className="text-sm text-gray-500">Loading 3D preview...</p>
                </div>
            </div>
        );
    }

    return (
        <div
            ref={mountRef}
            className={`w-full h-64 rounded-lg overflow-hidden shadow-lg ${className}`}
            style={{ minHeight: '256px' }}
        />
    );
}