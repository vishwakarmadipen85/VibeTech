'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import * as THREE from 'three'

const Scene = dynamic(() => import('./BackgroundScene'), {
    ssr: false,
})

export default function Background3D() {
    const [shouldRender, setShouldRender] = useState(false)

    useEffect(() => {
        if (typeof window !== 'undefined') {
            if (!window.WebGLRenderingContext) {
                return;
            }

            const isMobile = window.innerWidth < 768;
            if (isMobile) return;

            let renderer: THREE.WebGLRenderer | null = null;
            try {
                renderer = new THREE.WebGLRenderer();
                setShouldRender(true);
            } catch (e) {
                // Ignore WebGL init errors
            }

            return () => {
                if (renderer) {
                    renderer.dispose();
                }
            };
        }
    }, [])

    if (!shouldRender) return null;

    return (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
            <Scene />
        </div>
    )
}
