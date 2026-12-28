import { ChangeEvent, DragEvent, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { CLINICAL_EASE, Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { DeliveryLocation, UploadedRx } from '../types';

interface RxUploaderPanelProps {
  selectedLocation: DeliveryLocation;
  uploadedRx: UploadedRx | null;
  onSubmitRx: (rx: UploadedRx) => void;
  onAdvanceStage?: () => void;
  onClearRx: () => void;
  compact?: boolean;
}

export function RxUploaderPanel({
  selectedLocation,
  uploadedRx,
  onSubmitRx,
  onAdvanceStage,
  onClearRx,
  compact = false,
}: RxUploaderPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      setError('Please upload a JPG, PNG, WebP photo or PDF prescription.');
      return;
    }
    setError('');
    setFileName(file.name);
    if (file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
  };

  const handleTrySample = () => {
    setError('');
    setFileName('Dr-Mehta-Rx-Dec2026.pdf');
    setPreviewUrl(null);
    if (!patientName) setPatientName('Aarav Sharma');
    if (!phone) setPhone('+91 98100 44210');
    if (!notes) setNotes('Call before dispatching if a generic substitute saves cost.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName) {
      setError('Attach a photo/PDF first, or click "Use sample prescription".');
      return;
    }
    if (!patientName.trim()) {
      setError('Enter the patient name shown on the prescription.');
      return;
    }
    setError('');
    onSubmitRx({
      id: `RX-${Math.floor(10000 + Math.random() * 90000)}`,
      fileName,
      previewUrl,
      patientName: patientName.trim(),
      phone: phone.trim() || 'Phone pending',
      notes: notes.trim(),
      submittedAt: 'Just now',
      stage: 2,
    });
  };

  if (uploadedRx) {
    const steps = [
      { id: 1, title: 'Prescription received', detail: uploadedRx.fileName },
      {
        id: 2,
        title: 'Pharmacist verifying doses',
        detail: 'Checking interactions & stock availability (avg. 12 min)',
      },
      {
        id: 3,
        title: 'Ready for dispatch',
        detail: `Estimated arrival: ${selectedLocation.eta}`,
      },
    ];

    return (
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: CLINICAL_EASE }}
        className="rounded-2xl border border-[#DCE1DC] bg-white p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#ECEFEA] pb-4">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EC] text-[#0F5132]">
              <FileCheck2 className="h-5 w-5" />
            </span>
            <div>
              <div className="font-mono text-xs text-[#52625B]">
                DEMO TRACKER · {uploadedRx.id}
              </div>
              <h4 className="text-base font-bold text-[#101A16]">
                {uploadedRx.patientName}
              </h4>
              <p className="text-xs text-[#52625B]">{uploadedRx.fileName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClearRx}
            className="inline-flex items-center gap-1 rounded-full border border-[#DCE1DC] px-3 py-1.5 text-xs font-medium text-[#52625B] hover:border-[#DC2626]/40 hover:text-[#DC2626]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Replace
          </button>
        </div>

        {uploadedRx.previewUrl && (
          <img
            src={uploadedRx.previewUrl}
            alt="Uploaded prescription preview"
            className="mt-4 h-28 w-full rounded-xl border border-[#DCE1DC] object-cover"
          />
        )}

        <ol className="mt-5 space-y-4">
          {steps.map((s) => {
            const done = uploadedRx.stage > s.id;
            const current = uploadedRx.stage === s.id;
            return (
              <li key={s.id} className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    done
                      ? 'bg-[#0F5132] text-white'
                      : current
                      ? 'bg-[#D4F24B] text-[#052217]'
                      : 'bg-[#ECEFEA] text-[#52625B]'
                  }`}
                >
                  {done ? <CheckCircle2 className="h-4 w-4" /> : s.id}
                </span>
                <div>
                  <div
                    className={`text-sm font-semibold ${
                      done || current ? 'text-[#101A16]' : 'text-[#6B7A73]'
                    }`}
                  >
                    {s.title}
                  </div>
                  <div className="text-xs text-[#52625B]">{s.detail}</div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEFEA] pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#52625B]">
            <Clock className="h-3.5 w-3.5 text-[#083324]" />
            Linked automatically to your shopping bag
          </span>
          {uploadedRx.stage < 3 && onAdvanceStage && (
            <button
              type="button"
              onClick={onAdvanceStage}
              className="rounded-full bg-[#083324] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D4330]"
            >
              Simulate approval
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-[#DCE1DC] bg-white ${compact ? 'p-1' : 'p-6'}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*,application/pdf"
        onChange={handleChange}
        className="hidden"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-7 text-center transition-colors ${
          dragging
            ? 'border-[#083324] bg-[#E6F4EC]/50'
            : fileName
            ? 'border-[#0F5132]/50 bg-[#F3FAF6]'
            : 'border-[#C9D2CB] bg-[#F8F9F7] hover:border-[#083324]/50'
        }`}
      >
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Prescription preview"
            className="mb-3 h-24 w-24 rounded-lg border border-[#DCE1DC] object-cover"
          />
        ) : (
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4EC] text-[#083324]">
            <Upload className="h-5 w-5" />
          </span>
        )}
        <p className="text-sm font-semibold text-[#101A16]">
          {fileName ? fileName : 'Drop prescription photo or PDF here'}
        </p>
        <p className="mt-1 text-xs text-[#52625B]">
          JPG, PNG, or PDF up to 10 MB · encrypted & private
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          onClick={handleTrySample}
          className="text-xs font-semibold text-[#083324] underline decoration-[#083324]/40 underline-offset-4 hover:decoration-[#083324]"
        >
          Use sample prescription for demo
        </button>
        <span className="inline-flex items-center gap-1 text-[11px] text-[#52625B]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#0F5132]" />
          Verified only by staff
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-medium text-[#3D4D46]">Patient name</span>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="e.g., Aarav Sharma"
            className="mt-1 w-full rounded-xl border border-[#DCE1DC] bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#101A16] placeholder:text-[#788780] focus:border-[#083324] focus:bg-white focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-[#3D4D46]">Phone for call</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98100 00000"
            className="mt-1 w-full rounded-xl border border-[#DCE1DC] bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#101A16] placeholder:text-[#788780] focus:border-[#083324] focus:bg-white focus:outline-none"
          />
        </label>
      </div>

      <label className="mt-3 block">
        <span className="text-xs font-medium text-[#3D4D46]">
          Notes for pharmacist (optional)
        </span>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Call before dispatch, prefer 30-day supply, etc."
          className="mt-1 w-full resize-none rounded-xl border border-[#DCE1DC] bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#101A16] placeholder:text-[#788780] focus:border-[#083324] focus:bg-white focus:outline-none"
        />
      </label>

      {error && (
        <p role="alert" className="mt-3 text-xs font-medium text-[#B91C1C]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-4 w-full rounded-full bg-[#083324] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D4330]"
      >
        Send for pharmacist check
      </button>
    </form>
  );
}

interface PrescriptionSectionProps {
  selectedLocation: DeliveryLocation;
  uploadedRx: UploadedRx | null;
  onSubmitRx: (rx: UploadedRx) => void;
  onAdvanceStage: () => void;
  onClearRx: () => void;
}

export function PrescriptionSection({
  selectedLocation,
  uploadedRx,
  onSubmitRx,
  onAdvanceStage,
  onClearRx,
}: PrescriptionSectionProps) {
  const workflow = [
    {
      num: '01',
      title: 'Upload a photo or nominate us once',
      body: 'Snap a clear photo of your doctor’s note or attach a PDF. For monthly repeats, we save it securely so you never re-upload every cycle.',
    },
    {
      num: '02',
      title: 'A registered pharmacist checks every line',
      body: 'We verify dosage strength, interaction conflicts, and remaining strips — then call if a trusted generic alternative saves you money.',
    },
    {
      num: '03',
      title: 'Dispatched together in tamper-sealed care',
      body: `Delivered across ${selectedLocation.area} (${selectedLocation.eta}) or prepared quietly for walk-in pickup at our counter.`,
    },
  ];

  return (
    <section
      id="prescription"
      className="border-y border-[#DCE1DC] bg-[#ECEFE9]/65 py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-6">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#101A16] sm:text-4xl">
            Prescriptions & monthly repeats, quietly handled.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#52625B]">
            Skip waiting rooms and guesswork. Every uploaded slip is read by a licensed pharmacist before a single strip leaves the shelf.
          </p>

          <StaggerGroup className="mt-10 divide-y divide-[#D6DDD6] border-t border-[#D6DDD6]" stagger={0.09}>
            {workflow.map((step) => (
              <StaggerItem key={step.num}>
                <div className="grid grid-cols-[44px_1fr] gap-3 py-5">
                  <span className="font-mono text-sm font-medium text-[#0E5C40]">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#101A16]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#52625B]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 lg:pl-6">
          <RxUploaderPanel
            selectedLocation={selectedLocation}
            uploadedRx={uploadedRx}
            onSubmitRx={onSubmitRx}
            onAdvanceStage={onAdvanceStage}
            onClearRx={onClearRx}
          />
        </Reveal>
      </div>
    </section>
  );
}
