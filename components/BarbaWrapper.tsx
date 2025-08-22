'use client';

import { useEffect, ReactNode, useState } from 'react';

interface BarbaWrapperProps {
    children: ReactNode;
}

export default function BarbaWrapper({ children }: BarbaWrapperProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        // Ensure we're on the client side
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (!isClient) return;

        // Dynamically import barba.js and gsap only on client side
        const initBarba = async () => {
            try {
                const [{ default: barba }, { default: gsap }] = await Promise.all([
                    import('barba.js'),
                    import('gsap')
                ]);

                // Check if barba has the init method
                if (typeof barba?.init === 'function') {
                    barba.init({
                        transitions: [
                            {
                                name: 'default-transition',
                                leave: (data: any) => {
                                    return gsap.to(data.current.container, {
                                        opacity: 0,
                                        y: -20,
                                        duration: 0.3,
                                        ease: 'power2.inOut'
                                    });
                                },
                                enter: (data: any) => {
                                    return gsap.fromTo(data.next.container,
                                        {
                                            opacity: 0,
                                            y: 20
                                        },
                                        {
                                            opacity: 1,
                                            y: 0,
                                            duration: 0.3,
                                            ease: 'power2.out'
                                        }
                                    );
                                }
                            },
                            {
                                name: 'pos-transition',
                                to: { namespace: 'pos' },
                                leave: (data: any) => {
                                    return gsap.to(data.current.container, {
                                        scale: 0.95,
                                        opacity: 0,
                                        duration: 0.4,
                                        ease: 'power2.inOut'
                                    });
                                },
                                enter: (data: any) => {
                                    return gsap.fromTo(data.next.container,
                                        {
                                            scale: 1.05,
                                            opacity: 0
                                        },
                                        {
                                            scale: 1,
                                            opacity: 1,
                                            duration: 0.4,
                                            ease: 'power2.out'
                                        }
                                    );
                                }
                            }
                        ],
                        views: [
                            {
                                namespace: 'pos',
                                beforeEnter() {
                                    // Add POS-specific animations
                                    gsap.fromTo('.pos-header',
                                        { y: -50, opacity: 0 },
                                        { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }
                                    );
                                }
                            }
                        ]
                    });

                    // Return cleanup function
                    return () => {
                        if (typeof barba?.destroy === 'function') {
                            barba.destroy();
                        }
                    };
                } else {
                    console.warn('Barba.js init method not found. Page transitions disabled.');
                    return () => { };
                }
            } catch (error) {
                console.warn('Failed to initialize Barba.js:', error);
                return () => { };
            }
        };

        let cleanup: (() => void) | undefined;

        initBarba().then((cleanupFn) => {
            cleanup = cleanupFn;
        });

        // Cleanup on unmount
        return () => {
            if (cleanup) {
                cleanup();
            }
        };
    }, [isClient]);

    // Don't render the barba wrapper on server side
    if (!isClient) {
        return <div>{children}</div>;
    }

    return (
        <div data-barba="wrapper">
            <div data-barba="container">
                {children}
            </div>
        </div>
    );
}
