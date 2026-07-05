import React, { useState } from 'react';
import { Client } from '../types';
import { X, Plus, Trash } from 'lucide-react';

interface ModifyTagsModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: Client;
  onSave: (clientId: string, aiTags: Client['aiTags'], manualTags: string[], feedback: string) => void;
}

export default function ModifyTagsModal({ isOpen, onClose, client, onSave }: ModifyTagsModalProps) {
  const [aiTags, setAiTags] = useState([...client.aiTags]);
  const [manualTags, setManualTags] = useState([...client.manualTags]);
  const [newManualTag, setNewManualTag] = useState('');
  const [feedback, setFeedback] = useState('');

  if (!isOpen) return null;

  const handleRemoveAiTag = (tagName: string) => {
    setAiTags(aiTags.filter(t => t.name !== tagName));
  };

  const handleRemoveManualTag = (tag: string) => {
    setManualTags(manualTags.filter(t => t !== tag));
  };

  const handleAddManualTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (newManualTag.trim() && !manualTags.includes(newManualTag.trim())) {
      setManualTags([...manualTags, newManualTag.trim()]);
      setNewManualTag('');
    }
  };

  const handleSubmit = () => {
    onSave(client.id, aiTags, manualTags, feedback);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">修改标签</h3>
            <p className="text-xs text-gray-500 mt-0.5">客户: {client.name} ({client.company})</p>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* AI Tags Section */}
          <div>
            <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">AI 智能标签</span>
            <div className="space-y-2">
              {aiTags.length === 0 ? (
                <p className="text-xs text-gray-400 italic">无 AI 标签</p>
              ) : (
                aiTags.map(tag => (
                  <div key={tag.name} className="flex items-center justify-between rounded-md bg-purple-50 px-3 py-2 border border-purple-100">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-medium text-purple-700">{tag.name}</span>
                      <span className="text-[10px] bg-purple-200 text-purple-800 px-1.5 py-0.5 rounded-full font-mono">{tag.score}%</span>
                    </div>
                    <button 
                      onClick={() => handleRemoveAiTag(tag.name)}
                      className="text-gray-400 hover:text-red-500 p-1 rounded-md hover:bg-white transition-colors"
                      title="移除此 AI 标签"
                    >
                      <Trash size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Manual Tags Section */}
          <div>
            <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">人工标签</span>
            <div className="flex flex-wrap gap-2 mb-3">
              {manualTags.map(tag => (
                <span key={tag} className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-gray-100 border border-gray-200 text-xs text-gray-700">
                  <span>{tag}</span>
                  <button onClick={() => handleRemoveManualTag(tag)} className="text-gray-400 hover:text-gray-600 focus:outline-none">
                    <X size={12} />
                  </button>
                </span>
              ))}
              {manualTags.length === 0 && (
                <span className="text-xs text-gray-400 italic">暂无人工标签</span>
              )}
            </div>
            <form onSubmit={handleAddManualTag} className="flex space-x-2">
              <input
                type="text"
                placeholder="搜索或添加新标签..."
                value={newManualTag}
                onChange={(e) => setNewManualTag(e.target.value)}
                className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button 
                type="submit"
                className="flex items-center space-x-1 rounded-md bg-blue-50 border border-blue-200 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-100 active:bg-blue-200 transition-colors"
              >
                <Plus size={14} />
                <span>添加</span>
              </button>
            </form>
          </div>

          {/* Feedback Section */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">修改原因/反馈</label>
            <textarea
              placeholder="请说明修改原因，帮助 AI 深度学习，持续优化分类精度..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={3}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-2 bg-gray-50 border-t border-gray-100 px-6 py-4">
          <button 
            onClick={onClose}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-colors"
          >
            取消
          </button>
          <button 
            onClick={handleSubmit}
            className="rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            保存并更新
          </button>
        </div>
      </div>
    </div>
  );
}
