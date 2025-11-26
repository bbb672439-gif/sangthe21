
import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { SparklesIcon } from '../icons/SparklesIcon';
import { AnalysisTag } from '../../types';

interface AnalysisResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (tags: AnalysisTag[]) => void;
  tags: AnalysisTag[];
  isLoading: boolean;
  error: string | null;
}

const AnalysisResultModal: React.FC<AnalysisResultModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  tags,
  isLoading,
  error,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="AI Phân tích Văn phong">
      <div className="min-h-[150px] max-h-[60vh] overflow-y-auto custom-scrollbar pr-4 flex flex-col justify-center">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <SparklesIcon isLoading={true} />
            <p className="text-[#a08cb6] animate-pulse">Đang phân tích bối cảnh...</p>
          </div>
        ) : error ? (
          <div className="text-red-400 text-center">{error}</div>
        ) : tags.length > 0 ? (
          <div>
            <p className="text-center text-[#a08cb6] mb-4">AI đã phân tích và xác định văn phong của bối cảnh như sau:</p>
            <div className="mt-4 p-4 bg-black/20 rounded-lg border border-[#e02585]/30 animate-fade-in-fast">
                <h4 className="font-bold text-lg text-[#e02585]">{tags[0].tag}</h4>
                <p className="text-sm text-gray-300 mt-1 italic">{tags[0].description}</p>
            </div>
          </div>
        ) : (
            <p className="text-center text-[#a08cb6]">Không tìm thấy đề xuất nào.</p>
        )}
      </div>
      <div className="flex flex-col-reverse sm:flex-row gap-4 mt-6 pt-6 border-t border-[#e02585]/30">
        <Button onClick={onClose} variant="secondary" disabled={isLoading}>
          Đóng
        </Button>
        <Button onClick={() => onConfirm(tags)} variant="primary" disabled={isLoading || !!error || tags.length === 0}>
          Đồng ý & Ghim vào Bối cảnh
        </Button>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #633aab; border-radius: 10px; }
        @keyframes fade-in-fast {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-fast {
          animation: fade-in-fast 0.3s ease-out forwards;
        }
      `}</style>
    </Modal>
  );
};

export default AnalysisResultModal;
