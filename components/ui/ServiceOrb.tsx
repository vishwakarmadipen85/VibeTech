'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import * as THREE from 'three'

interface ServiceOrbProps {
    type: 'web' | 'ai' | 'cloud' | 'cyber' | 'app' | 'marketing'
    active: boolean
}

const Scene = dynamic(() => import('./ServiceOrbScene'), {
    ssr: false,
})

export default function ServiceOrb({ type, active }: ServiceOrbProps) {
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
                // Ignore WebGL setup errors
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
        <div className="w-16 h-16 transition-all duration-500">
            <Scene type={type} active={active} />
        </div>
    )
}
