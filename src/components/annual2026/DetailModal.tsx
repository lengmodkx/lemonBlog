'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from '@phosphor-icons/react';
import type { ModalPayload } from './data';

interface DetailModalProps {
  payload: ModalPayload | null;
  onClose: () => void;
}

export default function DetailModal({ payload, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [payload, onClose]);

  return (
    <AnimatePresence>
      {payload && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={payload.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[620px] max-h-[86dvh] overflow-y-auto rounded-[28px] p-6 sm:p-7 border shadow-2xl"
            style={{
              backgroundColor: 'var(--a-surface)',
              borderColor: 'var(--a-border-strong)',
              color: 'var(--a-ink)',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭详情"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--a-surface-2)',
                borderColor: 'var(--a-border)',
                color: 'var(--a-ink)',
              }}
            >
              <X size={16} weight="bold" />
            </button>

            {payload.photo && (
              <div
                className="mb-5 overflow-hidden rounded-[20px] border"
                style={{ borderColor: 'var(--a-border)' }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={payload.photo}
                  alt={payload.title}
                  className="w-full max-h-[340px] object-cover block"
                  style={{ objectPosition: payload.photoPos ?? 'center' }}
                />
              </div>
            )}

            <div
              className="font-annual-mono text-[11px] font-semibold tracking-[0.1em] uppercase pr-10"
              style={{ color: 'var(--a-accent)' }}
            >
              {payload.tag}
            </div>

            <h3
              className="text-xl sm:text-2xl font-bold tracking-tight mt-2 mb-3.5 pr-8"
              style={{ color: 'var(--a-ink)' }}
            >
              {payload.title}
            </h3>

            <p
              className="text-[14.5px] leading-[1.85] whitespace-pre-line"
              style={{ color: 'var(--a-ink-2)' }}
            >
              {payload.detail}
            </p>

            {payload.metrics.length > 0 && (
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-6 pt-5 border-t"
                style={{ borderColor: 'var(--a-border)' }}
              >
                {payload.metrics.map(([val, label]) => (
                  <div
                    key={label}
                    className="rounded-2xl px-3.5 py-3 border"
                    style={{
                      backgroundColor: 'var(--a-surface-subtle)',
                      borderColor: 'var(--a-border)',
                    }}
                  >
                    <div
                      className="font-annual-num text-lg font-bold tracking-tight"
                      style={{ color: 'var(--a-ink)' }}
                    >
                      {val}
                    </div>
                    <div className="text-[11.5px] mt-0.5" style={{ color: 'var(--a-ink-muted)' }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
