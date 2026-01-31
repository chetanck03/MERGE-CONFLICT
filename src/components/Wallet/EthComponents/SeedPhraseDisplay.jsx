import React from 'react'
import { Shield, Eye, EyeOff, Copy } from 'lucide-react'

const SeedPhraseDisplay = ({ 
    seedPhrase, 
    showSeedPhrase, 
    onToggleSeedPhrase, 
    onCopyToClipboard 
}) => {
    if (!seedPhrase) return null

    return (
        <div className="mb-8">
            <div className="relative max-w-4xl mx-auto">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl p-6 md:p-8 hover:border-neutral-700/50 transition-all duration-300 group-hover:bg-black/60">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30">
                            <Shield className="h-5 w-5 text-red-400" />
                        </div>
                        <div>
                            <h3 className="font-geist text-xl text-white font-semibold">Seed Phrase</h3>
                            <p className="text-sm text-red-400">Keep this secure and never share it!</p>
                        </div>
                        <div className="ml-auto">
                            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-black/40 border border-neutral-800/50 rounded-lg p-4 overflow-hidden">
                            <div className="font-mono text-sm md:text-base text-gray-300 break-all leading-relaxed overflow-wrap-anywhere">
                                {showSeedPhrase ? seedPhrase : '•'.repeat(seedPhrase.split(' ').length * 6)}
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button
                                onClick={onToggleSeedPhrase}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-800/50 hover:bg-neutral-700/50 text-gray-300 hover:text-white border border-neutral-700/50 hover:border-neutral-600/50 rounded-lg transition-colors text-sm font-medium cursor-pointer"
                            >
                                {showSeedPhrase ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                {showSeedPhrase ? 'Hide' : 'Show'}
                            </button>

                            {showSeedPhrase && (
                                <button
                                    onClick={() => onCopyToClipboard(seedPhrase)}
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 hover:text-purple-300 border border-purple-500/30 rounded-lg transition-colors text-sm font-medium cursor-pointer"
                                >
                                    <Copy className="h-4 w-4" />
                                    Copy Seed Phrase
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SeedPhraseDisplay