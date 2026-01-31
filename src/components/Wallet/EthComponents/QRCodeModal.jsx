import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, Download, Copy } from 'lucide-react'
import toast from 'react-hot-toast'
import QRCode from 'qrcode'

const QRCodeModal = ({ isOpen, onClose, walletAddress, walletName }) => {
    const [qrDataUrl, setQrDataUrl] = useState('')

    // Prevent body scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            // Store original body overflow
            const originalOverflow = document.body.style.overflow
            const originalPaddingRight = document.body.style.paddingRight
            
            // Calculate scrollbar width
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
            
            // Prevent scrolling and compensate for scrollbar
            document.body.style.overflow = 'hidden'
            document.body.style.paddingRight = `${scrollbarWidth}px`
            
            // Cleanup function
            return () => {
                document.body.style.overflow = originalOverflow
                document.body.style.paddingRight = originalPaddingRight
            }
        }
    }, [isOpen])

    useEffect(() => {
        if (isOpen && walletAddress) {
            generateQRCode()
        }
    }, [isOpen, walletAddress])

    const generateQRCode = async () => {
        try {
            // Generate QR code with custom options for better visibility
            const dataUrl = await QRCode.toDataURL(walletAddress, {
                width: 300,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                },
                errorCorrectionLevel: 'M'
            })
            setQrDataUrl(dataUrl)
        } catch (error) {
            console.error('Error generating QR code:', error)
        }
    }

    const downloadQRCode = () => {
        if (!qrDataUrl) return

        try {
            const link = document.createElement('a')
            link.download = `${walletName || 'wallet'}_address_qr.png`
            link.href = qrDataUrl
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            
            // Show success toast with higher z-index
            toast.success('QR code downloaded successfully!', {
                style: {
                    zIndex: 9999999,
                }
            })
        } catch (error) {
            console.error('Download error:', error)
            toast.error('Failed to download QR code', {
                style: {
                    zIndex: 9999999,
                }
            })
        }
    }

    const copyAddress = () => {
        try {
            navigator.clipboard.writeText(walletAddress)
            toast.success('Address copied to clipboard!', {
                style: {
                    zIndex: 9999999,
                }
            })
        } catch (error) {
            console.error('Copy error:', error)
            toast.error('Failed to copy address', {
                style: {
                    zIndex: 9999999,
                }
            })
        }
    }

    const handleBackdropClick = (e) => {
        // Only close if clicking the backdrop, not the modal content
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    const handleEscapeKey = (e) => {
        if (e.key === 'Escape') {
            onClose()
        }
    }

    // Handle escape key
    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleEscapeKey)
            return () => {
                document.removeEventListener('keydown', handleEscapeKey)
            }
        }
    }, [isOpen])

    if (!isOpen) return null

    // Render modal using portal to ensure it appears above all other elements
    return createPortal(
        <div 
            className="fixed inset-0  flex items-center justify-center z-[999999] p-4 overflow-y-auto"
            onClick={handleBackdropClick}
        >
            <div 
                className="bg-neutral-900/95 border border-neutral-700 rounded-xl w-full max-w-md mx-auto p-4 sm:p-6 relative shadow-2xl transform transition-all duration-200 scale-100 my-8 max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-2 hover:bg-neutral-800 rounded-lg z-10"
                    aria-label="Close modal"
                >
                    <X size={24} />
                </button>

                {/* Header */}
                <div className="text-center mb-4">
                    <h3 className="text-lg font-semibold text-white mb-1">
                        WalletX QR Code
                    </h3>
                    <p className="text-gray-400 text-sm">
                        {walletName || 'Wallet Address'}
                    </p>
                </div>

                {/* QR Code Display */}
                <div className="flex justify-center mb-4">
                    <div className="bg-white p-3 rounded-xl shadow-lg">
                        {qrDataUrl ? (
                            <img
                                src={qrDataUrl}
                                alt="Wallet Address QR Code"
                                className="w-44 h-44 sm:w-48 sm:h-48"
                            />
                        ) : (
                            <div className="w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center bg-gray-100 rounded-lg">
                                <div className="text-gray-500 text-sm">Generating...</div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Wallet Address with inline copy button */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Wallet Address:
                    </label>
                    <div className="bg-neutral-800/50 border border-neutral-600 rounded-lg p-3 flex items-center gap-2">
                        <code className="text-xs text-gray-300 font-mono break-all leading-relaxed flex-1">
                            {walletAddress}
                        </code>
                        <button
                            onClick={copyAddress}
                            className="flex-shrink-0 p-1.5 hover:bg-neutral-700 rounded text-gray-400 hover:text-purple-400 transition-colors"
                            title="Copy Address"
                        >
                            <Copy size={14} />
                        </button>
                    </div>
                </div>

                {/* Download Button Only */}
                <div className="flex justify-center mb-4">
                    <button
                        onClick={downloadQRCode}
                        disabled={!qrDataUrl}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 hover:text-purple-300 border border-purple-500/30 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm min-w-[140px]"
                    >
                        <Download size={16} />
                        <span>Download QR</span>
                    </button>
                </div>

                {/* Instructions */}
                <div className="p-2.5 bg-neutral-800/30 border border-neutral-600/50 rounded-lg">
                    <p className="text-xs text-gray-400 text-center leading-relaxed">
                        Scan this QR code with any wallet app to send funds to this address
                    </p>
                </div>
            </div>
        </div>,
        document.body
    )
}

export default QRCodeModal