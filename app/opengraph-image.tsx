import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'VibeTech - Premium Digital Agency'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(to bottom right, #0F172A, #020617)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'sans-serif',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Background Grid Pattern */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(255,255,255,0.05) 2%, transparent 0%)',
                        backgroundSize: '50px 50px',
                    }}
                />

                {/* Abstract Glow */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-20%',
                        right: '-10%',
                        width: '50%',
                        height: '50%',
                        background: 'rgba(232, 113, 44, 0.2)',
                        borderRadius: '50%',
                    }}
                />

                {/* Center Content */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            background: '#E8712C',
                            borderRadius: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 20px 40px rgba(232, 113, 44, 0.4)'
                        }}>
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                            </svg>
                        </div>
                        <h1 style={{ fontSize: '72px', fontWeight: '900', color: 'white', margin: 0, letterSpacing: '-2px' }}>
                            Vibe<span style={{ color: '#E8712C' }}>Tech</span>
                        </h1>
                    </div>
                    
                    <h2 style={{ fontSize: '42px', fontWeight: '700', color: '#f8fafc', margin: '0 0 20px 0', textAlign: 'center', letterSpacing: '-1px' }}>
                        Get More Customers With a<br />Website That Actually Works
                    </h2>
                    
                    <p style={{ fontSize: '24px', color: '#94a3b8', margin: 0 }}>
                        Premium Digital Solutions • Global Delivery
                    </p>
                </div>
            </div>
        ),
        { ...size }
    )
}
