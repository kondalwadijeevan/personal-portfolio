import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useEscape, useScrollLock } from '../hooks/useSmoothScroll';
import { CloseIcon, DownloadIcon } from './icons';

export default function ResumeModal({ onClose }: { onClose: () => void }) {
  useScrollLock(true);
  useEscape(true, onClose);
  return (
    <motion.div className="fixed inset-0 z-[66] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Resume" onClick={(e) => e.stopPropagation()} className="flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-line bg-panel">
        <div className="flex items-center gap-3 border-b border-line p-3 sm:p-4">
          <h2 className="section-title text-2xl sm:text-3xl">Resume</h2>
          <a href={profile.resume} download={profile.resumeFile} className="ml-auto inline-flex items-center gap-2 rounded bg-accent px-4 py-2 text-sm font-semibold hover:bg-red-700">
            <DownloadIcon width={16} height={16} /> Download PDF
          </a>
          <button onClick={onClose} aria-label="Close resume" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10" autoFocus>
            <CloseIcon />
          </button>
        </div>
        <object data={`${profile.resume}#view=FitH`} type="application/pdf" className="min-h-0 flex-1 bg-white" aria-label="Resume PDF">
          <div className="grid h-full place-items-center p-8 text-center text-sm text-mute">
            <p>
              Your browser can’t preview PDFs here.{' '}
              <a className="text-white underline" href={profile.resume} download={profile.resumeFile}>
                Download the resume
              </a>{' '}
              instead.
            </p>
          </div>
        </object>
      </div>
    </motion.div>
  );
}
