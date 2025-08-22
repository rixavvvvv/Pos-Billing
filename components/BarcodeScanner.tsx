'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Webcam to avoid SSR issues
const Webcam = dynamic(() => import('react-webcam'), {
    ssr: false,
    loading: () => <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">Loading camera...</div>
});

interface BarcodeScannerProps {
    onScan: (barcode: string) => void;
    onClose: () => void;
    isOpen: boolean;
}

export default function BarcodeScanner({ onScan, onClose, isOpen }: BarcodeScannerProps) {
    const [isScanning, setIsScanning] = useState(false);
    const [manualBarcode, setManualBarcode] = useState('');
    const webcamRef = useRef<Webcam>(null);

    const handleScan = useCallback(() => {
        if (webcamRef.current) {
            const imageSrc = webcamRef.current.getScreenshot();
            if (imageSrc) {
                // Simulate barcode detection
                // In a real app, you'd send this to a barcode detection API
                const simulatedBarcode = `BAR${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
                onScan(simulatedBarcode);
                setIsScanning(false);
            }
        }
    }, [onScan]);

    const handleManualSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (manualBarcode.trim()) {
            onScan(manualBarcode.trim());
            setManualBarcode('');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Barcode Scanner</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Webcam Scanner */}
                    <div className="relative">
                        <div className="bg-gray-100 rounded-lg p-4 text-center">
                            {isScanning ? (
                                <div className="space-y-3">
                                    <Webcam
                                        ref={webcamRef}
                                        screenshotFormat="image/jpeg"
                                        className="w-full h-48 object-cover rounded-lg"
                                    />
                                    <div className="flex gap-2">
                                        <button
                                            onClick={handleScan}
                                            className="flex-1 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                                        >
                                            Scan Barcode
                                        </button>
                                        <button
                                            onClick={() => setIsScanning(false)}
                                            className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                                        >
                                            Stop Camera
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                                        <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V6a1 1 0 00-1-1H5a1 1 0 00-1 1v1a1 1 0 001 1zm12 0h2a1 1 0 001-1V6a1 1 0 00-1-1h-2a1 1 0 00-1 1v1a1 1 0 001 1zM5 20h2a1 1 0 001-1v-1a1 1 0 00-1-1H5a1 1 0 00-1 1v1a1 1 0 001 1z" />
                                        </svg>
                                    </div>
                                    <button
                                        onClick={() => setIsScanning(true)}
                                        className="w-full bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                                    >
                                        Start Camera
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Manual Input */}
                    <div className="border-t pt-4">
                        <p className="text-sm text-gray-600 mb-2">Or enter barcode manually:</p>
                        <form onSubmit={handleManualSubmit} className="flex gap-2">
                            <input
                                type="text"
                                value={manualBarcode}
                                onChange={(e) => setManualBarcode(e.target.value)}
                                placeholder="Enter barcode..."
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                            />
                            <button
                                type="submit"
                                disabled={!manualBarcode.trim()}
                                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Add
                            </button>
                        </form>
                    </div>

                    {/* Demo Barcodes */}
                    <div className="border-t pt-4">
                        <p className="text-sm text-gray-600 mb-2">Demo barcodes:</p>
                        <div className="grid grid-cols-2 gap-2">
                            {['BAR123456', 'SKU789012', 'PROD345678', 'ITEM901234'].map((barcode) => (
                                <button
                                    key={barcode}
                                    onClick={() => onScan(barcode)}
                                    className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                >
                                    {barcode}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
