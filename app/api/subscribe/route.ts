import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function POST(request: Request) {
    try {
        const { email } = await request.json();

        if (!email || !email.includes('@')) {
            return NextResponse.json(
                { error: 'Valid email address is required' },
                { status: 400 }
            );
        }

        // Add subscription to Firestore
        await addDoc(collection(db, 'subscribers'), {
            email,
            subscribedAt: serverTimestamp(),
            isActive: true
        });

        return NextResponse.json(
            { message: 'Successfully subscribed to the newsletter' },
            { status: 200 }
        );
    } catch (error: any) {
        console.error('Error adding subscriber: ', error);
        return NextResponse.json(
            { error: 'Internal server error. Please try again later.' },
            { status: 500 }
        );
    }
}
