import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function POST(request: Request) {
    try {
        const { name, email, service, message, honeypot } = await request.json();

        // Anti-Spam: Honeypot Check
        if (honeypot) {
            // If a bot filled out the hidden field, silently reject but pretend it succeeded
            return NextResponse.json({ message: 'Message sent successfully!' }, { status: 200 });
        }

        // Validate
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Name, email, and message are required.' },
                { status: 400 }
            );
        }

        // 1. Save Lead to Firebase Database (Background Fire & Forget)
        if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
            // We DO NOT await this so the API doesn't wait for Firestore (which can lag locally).
            addDoc(collection(db, 'leads'), {
                name,
                email,
                service: service || 'Not specified',
                message,
                createdAt: serverTimestamp(),
                status: 'new'
            }).catch(err => console.error('Failed to save lead to Firebase:', err));
        } else {
            console.warn('Firebase config missing locally. Skipping database save for lead.');
        }

        // Create transporter using Gmail provider
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // 2. HTML Email content for Admin
        const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #334155; line-height: 1.6; margin: 0; padding: 0; background-color: #f8fafc; }
                .wrapper { padding: 40px 20px; }
                .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; }
                .header { background-color: #0F172A; padding: 30px; text-align: center; border-bottom: 4px solid #E8712C; }
                .header h2 { color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.5px; }
                .header p { color: #94a3b8; margin: 5px 0 0 0; font-size: 14px; }
                .content { padding: 40px; }
                .field { margin-bottom: 24px; }
                .label { font-weight: 700; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
                .value { font-size: 16px; color: #0f172a; font-weight: 500; }
                .message-box { background: #f1f5f9; padding: 20px; border-left: 4px solid #E8712C; margin-top: 10px; border-radius: 0 8px 8px 0; color: #334155; font-style: italic; }
                .btn { display: inline-block; padding: 12px 24px; background-color: #E8712C; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; margin-top: 20px; text-align: center; }
                .footer { background-color: #f8fafc; padding: 20px; text-align: center; color: #94a3b8; font-size: 12px; border-top: 1px solid #e2e8f0; }
            </style>
        </head>
        <body>
            <div class="wrapper">
                <div class="container">
                    <div class="header">
                        <h2>🚀 New Project Alert</h2>
                        <p>VibeTech Website Lead</p>
                    </div>
                    <div class="content">
                        <div class="field">
                            <div class="label">Full Name</div>
                            <div class="value">${name}</div>
                        </div>
                        <div class="field">
                            <div class="label">Email Address</div>
                            <div class="value"><a href="mailto:${email}" style="color: #E8712C; text-decoration: none;">${email}</a></div>
                        </div>
                        <div class="field">
                            <div class="label">Service Required</div>
                            <div class="value">${service || 'Not specified'}</div>
                        </div>
                        <div class="field">
                            <div class="label">Project Vision</div>
                            <div class="message-box">${message.replace(/\n/g, '<br/>')}</div>
                        </div>
                        <a href="mailto:${email}" class="btn">Reply to ${name.split(' ')[0]}</a>
                    </div>
                    <div class="footer">
                        Form submitted securely via your website ✨
                    </div>
                </div>
            </div>
        </body>
        </html>
        `;

        // Prepare Admin Email (VibeTech)
        const adminMailPromise = transporter.sendMail({
            from: `"VibeTech Contact Form" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER, // Send to yourself
            replyTo: email,
            subject: `New Lead: ${name} is interested in ${service || 'VibeTech Services'}`,
            html: htmlContent,
        });

        // 3. Send Auto-Reply Email to the Client
        const clientHtmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #334155; line-height: 1.6; margin: 0; padding: 0; background-color: #f8fafc; }
                .wrapper { padding: 40px 20px; }
                .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; }
                .header { text-align: center; padding: 40px 20px; background-color: #0F172A; background-image: radial-gradient(circle at top right, #1e293b, #0f172a); border-bottom: 4px solid #E8712C; }
                .header h1 { color: #ffffff; margin: 0; font-size: 32px; font-weight: 800; letter-spacing: -1px; }
                .header h1 span { color: #E8712C; }
                .content { padding: 50px 40px; }
                .content h3 { color: #0f172a; margin-top: 0; font-size: 22px; font-weight: 700; }
                .content p { color: #475569; font-size: 16px; margin-bottom: 24px; }
                .timeline { background: #f8fafc; border-radius: 12px; padding: 20px; margin: 30px 0; border: 1px solid #e2e8f0; }
                .timeline h4 { margin: 0 0 15px 0; color: #0f172a; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; }
                .timeline ul { padding-left: 20px; margin: 0; color: #475569; }
                .timeline li { margin-bottom: 10px; }
                .timeline li strong { color: #0f172a; }
                .quote { border-left: 4px solid #E8712C; padding: 15px 20px; margin: 30px 0; background: #fffbeb; border-radius: 0 8px 8px 0; color: #92400e; font-style: italic; }
                .footer { text-align: center; padding: 30px 20px; background-color: #f1f5f9; font-size: 13px; color: #64748b; }
            </style>
        </head>
        <body>
            <div class="wrapper">
                <div class="container">
                    <div class="header">
                        <h1>Vibe<span>Tech</span></h1>
                    </div>
                    <div class="content">
                        <h3>Hi ${name.split(' ')[0]},</h3>
                        <p>Thank you for reaching out! We're thrilled to connect with you. This email is just to confirm that we've successfully received your inquiry regarding <strong>${service || 'our digital services'}</strong>.</p>
                        
                        <div class="timeline">
                            <h4>What happens next?</h4>
                            <ul>
                                <li><strong>Review:</strong> Our strategy team is currently analyzing your request.</li>
                                <li><strong>Response:</strong> We'll reach out within the next <strong>48 hours</strong>.</li>
                                <li><strong>Action:</strong> We'll schedule a quick call to strategize your project.</li>
                            </ul>
                        </div>

                        <p>For your records, here is the vision you shared with us:</p>
                        <div class="quote">
                            "${message.replace(/\n/g, '<br/>')}"
                        </div>
                        
                        <p style="margin-bottom: 5px;">We look forward to building something extraordinary with you.</p>
                        <p style="margin-bottom: 0;">Best regards,<br/><strong style="color: #E8712C; font-size: 18px;">The VibeTech Team</strong></p>
                    </div>
                    <div class="footer">
                        &copy; ${new Date().getFullYear()} VibeTech Agency. All rights reserved.<br/>
                        Global Remote Delivery | Premium Digital Solutions
                    </div>
                </div>
            </div>
        </body>
        </html>
        `;

        // Prepare Auto-Reply Email to the Client
        const clientMailPromise = transporter.sendMail({
            from: `"VibeTech" <${process.env.EMAIL_USER}>`,
            to: email, // Send to the client
            subject: `Thank you for contacting VibeTech, ${name}!`,
            html: clientHtmlContent,
        });

        // Fire both emails at the exact same time so the API resolves 2x faster!
        await Promise.all([adminMailPromise, clientMailPromise]);

        return NextResponse.json(
            { message: 'Message sent successfully!' },
            { status: 200 }
        );
    } catch (error: any) {
        console.error('Email sending error:', error);
        return NextResponse.json(
            { error: 'Failed to send message. Please try again later.' },
            { status: 500 }
        );
    }
}
