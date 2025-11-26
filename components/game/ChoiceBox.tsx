import React from 'react';
import Button from '../ui/Button';
import { RewriteIcon } from '../icons/RewriteIcon';
import { CompassIcon } from '../icons/CompassIcon';
import { ClipboardIcon } from '../icons/ClipboardIcon';

interface ChoiceBoxProps {
    choices: string[];
    onChoice: (choice: string) => void;
    isLoading: boolean;
    
    speechInput: string;
    onSpeechInputChange: (value: string) => void;
    actionInput: string;
    onActionInputChange: (value: string) => void;
    customEventInput: string;
    onCustomEventInputChange: (value: string) => void;

    canRewrite: boolean;
    onRequestRewrite: () => void;
    canCorrect: boolean;
    onRequestCorrection: () => void;
}

const stripHighlightTags = (text: string): string => {
    return text.replace(/\[HN\]/g, '').replace(/\[\/HN\]/g, '');
};

const ChoiceBox: React.FC<ChoiceBoxProps> = ({
    choices,
    onChoice,
    isLoading,
    speechInput,
    onSpeechInputChange,
    actionInput,
    onActionInputChange,
    customEventInput,
    onCustomEventInputChange,
    canRewrite,
    onRequestRewrite,
    canCorrect,
    onRequestCorrection,
}) => {
    
    const handleCustomAction = () => {
        if (isLoading) return;

        const parts: string[] = [];
        if (speechInput.trim()) parts.push(`Lời nói: ${speechInput.trim()}`);
        if (actionInput.trim()) parts.push(`Hành động: ${actionInput.trim()}`);
        if (customEventInput.trim()) parts.push(`Sự kiện tùy ý: ${customEventInput.trim()}`);

        if (parts.length > 0) {
            onChoice(parts.join(' || '));
        }
    };

    const hasInput = speechInput.trim() || actionInput.trim() || customEventInput.trim();

    return (
        <div className="bg-[#150e1c]/90 rounded-2xl p-4 border border-solid border-[#633aab]/70 shadow-[0_0_20px_rgba(99,58,171,0.4)] transition-all duration-300">
            {isLoading && choices.length === 0 ? (
                 <p className="text-center text-lg text-[#a08cb6] animate-pulse">AI đang viết...</p>
            ) : (
                <div>
                    <div className="max-h-52 overflow-y-auto pr-2 choice-scroll">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {choices.map((choice, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <Button
                                        onClick={() => onChoice(choice)}
                                        disabled={isLoading}
                                        variant="choice"
                                        className="flex-grow text-left px-4"
                                    >
                                        {stripHighlightTags(choice)}
                                    </Button>
                                    <button
                                        onClick={() => onCustomEventInputChange(stripHighlightTags(choice))}
                                        disabled={isLoading}
                                        className="p-2.5 rounded-lg border border-solid border-[#3a2d47]/50 bg-[#1d1526] text-[#a08cb6] hover:bg-[#3a2d47] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                                        title="Sao chép vào ô Sự kiện"
                                        aria-label="Sao chép sự kiện vào ô sự kiện"
                                    >
                                        <ClipboardIcon />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-[#3a2d47]/50 space-y-3">
                        <p className="text-sm text-center text-[#a08cb6] mb-2">Hoặc, tự định nghĩa hành động:</p>
                        
                        {/* Inputs Container */}
                        <div className="space-y-2">
                            <input
                                placeholder="Lời nói (VD: 'Tôi không đồng ý!')"
                                value={speechInput}
                                onChange={(e) => onSpeechInputChange(e.target.value)}
                                onKeyDown={(e) => { if (e.key === 'Enter') handleCustomAction(); }}
                                disabled={isLoading}
                                className="w-full bg-[#120c18] border border-[#3a2d47] rounded-lg px-4 py-2 text-white placeholder:text-[#a08cb6]/50 focus:outline-none focus:border-[#e02585]"
                            />
                            <input
                                placeholder="Hành động (VD: Rút kiếm ra)"
                                value={actionInput}
                                onChange={(e) => onActionInputChange(e.target.value)}
                                onKeyDown={(e) => { if (e.key === 'Enter') handleCustomAction(); }}
                                disabled={isLoading}
                                className="w-full bg-[#120c18] border border-[#3a2d47] rounded-lg px-4 py-2 text-white placeholder:text-[#a08cb6]/50 focus:outline-none focus:border-[#e02585]"
                            />
                             <input
                                placeholder="Sự kiện tùy ý (VD: Trời đột nhiên đổ mưa)"
                                value={customEventInput}
                                onChange={(e) => onCustomEventInputChange(e.target.value)}
                                onKeyDown={(e) => { if (e.key === 'Enter') handleCustomAction(); }}
                                disabled={isLoading}
                                className="w-full bg-[#120c18] border border-[#3a2d47] rounded-lg px-4 py-2 text-white placeholder:text-[#a08cb6]/50 focus:outline-none focus:border-[#e02585]"
                            />
                        </div>

                        <div className="flex items-center justify-between gap-2">
                            <div className="flex gap-2">
                                <button 
                                   onClick={onRequestCorrection}
                                   disabled={isLoading || !canCorrect}
                                   className="p-2.5 rounded-lg border border-solid border-[#3a2d47]/50 bg-[#1d1526] text-[#a08cb6] hover:bg-[#3a2d47] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                                   title="Chỉnh Lối Tường Thuật (Nhắc nhở AI viết tiếp)">
                                   <CompassIcon />
                               </button>
                               <button 
                                   onClick={onRequestRewrite}
                                   disabled={isLoading || !canRewrite}
                                   className="p-2.5 rounded-lg border border-solid border-[#3a2d47]/50 bg-[#1d1526] text-[#a08cb6] hover:bg-[#3a2d47] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                                   title="Viết Lại Lượt Này">
                                   <RewriteIcon />
                               </button>
                           </div>
                            
                            <Button
                                onClick={handleCustomAction}
                                disabled={isLoading || !hasInput}
                                className="!w-auto flex-shrink-0 !py-2 !px-6 !text-base"
                            >
                                Gửi Hành Động
                            </Button>
                       </div>
                    </div>
                </div>
            )}
            <style>{`
                .choice-scroll::-webkit-scrollbar {
                    width: 6px;
                }
                .choice-scroll::-webkit-scrollbar-track {
                    background: rgba(0,0,0,0.1);
                    border-radius: 10px;
                }
                .choice-scroll::-webkit-scrollbar-thumb {
                    background-color: #633aab;
                    border-radius: 10px;
                }
                .choice-scroll::-webkit-scrollbar-thumb:hover {
                    background-color: #e02585;
                }
            `}</style>
        </div>
    );
};

export default ChoiceBox;