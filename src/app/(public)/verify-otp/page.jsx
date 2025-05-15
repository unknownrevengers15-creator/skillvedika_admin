'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const VerifyOTP = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [email, setEmail] = useState(null);
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [timer, setTimer] = useState(16); // 16 seconds countdown
    const [canResendOtp, setCanResendOtp] = useState(false);

    useEffect(() => {
        // Safely access the email parameter from the query string
        const emailParam = searchParams.get('email');
        if (emailParam) {
            setEmail(emailParam);
        }
    }, [searchParams]); // Dependency on searchParams

    useEffect(() => {
        let interval;

        if (timer > 0 && !canResendOtp) {
            interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
        } else if (timer === 0) {
            setCanResendOtp(true);
            if (interval) clearInterval(interval);
        }

        return () => clearInterval(interval);
    }, [timer, canResendOtp]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!otp || otp.length !== 6) {
            setError('Please enter a valid 6-digit OTP.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/verify-otp`, {
                method: 'POST',
                body: JSON.stringify({
                    otp: otp,
                    user_type: 'admin',
                    email: email,
                }),
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                setMessage('OTP verified successfully.');
                setTimeout(() => {
                    router.push(`/set-new-password?email=${email}`);
                }, 2000);
            } else {
                setError('Invalid OTP. Please try again.');
            }
        } catch (err) {
            setError('Network error. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleResendOtp = async () => {
        if (!canResendOtp) return;
        console.log(email, 'email');
        setTimer(16);
        setCanResendOtp(false);

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/forgot-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    user_type: 'admin'
                }),
            });

            if (response.ok) {
                setMessage('OTP has been resent. Check your email!');
            } else {
                setError('Failed to resend OTP. Please try again.');
            }
        } catch (err) {
            setError('Network error. Please try again.');
            console.error(err);
        }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
                    Verify Your OTP
                </h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="otp" className="block text-sm font-medium text-gray-600">
                            OTP (6-digit code)
                        </label>
                        <input
                            type="text"
                            id="otp"
                            name="otp"
                            className="mt-2 p-3 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                            maxLength={6}
                            pattern="\d{6}"
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                    {message && <p className="text-green-500 text-sm mb-4">{message}</p>}

                    <div className="mb-6">
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white p-3 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            disabled={loading}
                        >
                            {loading ? 'Verifying...' : 'Verify OTP'}
                        </button>
                    </div>
                </form>

                <p className="text-center text-sm text-gray-600">
                    Didn&apos;t receive the code?{' '}
                    <button
                        className={`text-blue-600 hover:underline ${!canResendOtp ? 'cursor-not-allowed text-gray-400' : ''
                            }`}
                        onClick={handleResendOtp}
                        disabled={!canResendOtp}
                    >
                        {canResendOtp ? 'Resend OTP' : `Wait ${timer}s`}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default function VerifyOTPPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <VerifyOTP />
        </Suspense>
    );
}
