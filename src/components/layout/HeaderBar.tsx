import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Check,
  Database,
  Download,
  FileSpreadsheet,
  Lock,
  Shield,
  ShieldCheck,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { AuthUserProfile } from '../../lib/firebaseAuth';
import type { HumanVerificationPass } from '../../lib/security';
import { playSfx } from '../../lib/sound';
import { validateStudentName } from '../../lib/validation';
import { SecurityPanel } from '../security/SecurityPanel';

interface HeaderBarProps {
  studentName: string;
  entriesCount: number;
  soundEnabled: boolean;
  user: AuthUserProfile | null;
  humanPass: HumanVerificationPass | null;
  onToggleSound: () => void;
  onUpdateStudentName: (nextName: string) => void;
  onExportJson: () => void;
  onExportCsv: () => void;
  onImportJson: (rawJson: string) => { ok: true; count: number } | { ok: false; error: string };
  onClearAllData: () => void;
  onHumanVerified: (pass: HumanVerificationPass) => void;
  onClearHumanPass: () => void;
  onUserSignedIn: (user: AuthUserProfile) => void;
  onUserSignedOut: () => void;
}

export function HeaderBar({
  studentName,
  entriesCount,
  soundEnabled,
  user,
  humanPass,
  onToggleSound,
  onUpdateStudentName,
  onExportJson,
  onExportCsv,
  onImportJson,
  onClearAllData,
  onHumanVerified,
  onClearHumanPass,
  onUserSignedIn,
  onUserSignedOut,
}: HeaderBarProps) {
  const [activeDrawer, setActiveDrawer] = useState<'none' | 'data' | 'security'>('none');
  const menuOpen = activeDrawer === 'data';
  const securityOpen = activeDrawer === 'security';
  const isHumanVerified = Boolean(humanPass && humanPass.expiresAt > Date.now());
  const [nameDraft, setNameDraft] = useState(studentName);
  const [nameSaved, setNameSaved] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: 'ok' | 'error';
    text: string;
  } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setNameDraft(studentName);
  }, [studentName]);

  const handleSaveName = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const res = validateStudentName(nameDraft);
    if (!res.ok) {
      playSfx('error');
      setStatusMessage({ tone: 'error', text: res.error });
      return;
    }
    onUpdateStudentName(res.value);
    playSfx('edit');
    setNameSaved(true);
    setStatusMessage({
      tone: 'ok',
      text: res.value ? `Profile name updated to ${res.value}.` : 'Profile name cleared.',
    });
    window.setTimeout(() => setNameSaved(false), 1800);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportJson(text);
      if (!result.ok) {
        playSfx('error');
        setStatusMessage({ tone: 'error', text: result.error });
        return;
      }
      playSfx('edit');
      setConfirmClear(false);
      setStatusMessage({
        tone: 'ok',
        text: `Imported backup with ${result.count} entr${result.count === 1 ? 'y' : 'ies'}.`,
      });
    };
    reader.onerror = () => {
      playSfx('error');
      setStatusMessage({
        tone: 'error',
        text: 'Could not read the selected file. Please try again.',
      });
    };
    reader.readAsText(file);
  };

  const handleConfirmClear = () => {
    onClearAllData();
    playSfx('delete');
    setConfirmClear(false);
    setStatusMessage({
      tone: 'ok',
      text: 'All local data cleared. You are starting fresh.',
    });
  };

  return (
    <header className="w-full border-b-2 border-[#18181B] bg-[#FBF8F1]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B] font-display text-xl font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B]"
              >
                ₹
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                    MoneyWise
                  </h1>
                  <span className="zine-pill hidden items-center gap-1 bg-[#B8F26B] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#18181B] sm:inline-flex">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    On-Device
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs font-semibold text-[#52525B] sm:text-sm">
                  {studentName
                    ? `${studentName}'s Pocket Ledger • Saved locally in your browser`
                    : 'Personal Pocket Ledger • Saved locally in your browser'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="sound-toggle-btn"
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              onClick={onToggleSound}
              className={`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${
                soundEnabled
                  ? 'bg-[#FFD84D] text-[#18181B]'
                  : 'bg-[#F3EFE4] text-[#52525B]'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>

            <button
              type="button"
              data-testid="security-menu-btn"
              aria-expanded={securityOpen}
              aria-controls="security-account-panel"
              onClick={() => {
                playSfx('click');
                setActiveDrawer((prev) => (prev === 'security' ? 'none' : 'security'));
                setConfirmClear(false);
                setStatusMessage(null);
              }}
              className={`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold text-[#18181B] sm:text-sm ${
                securityOpen
                  ? 'bg-[#B8F26B]'
                  : isHumanVerified || user
                    ? 'bg-[#F4FCE8] hover:bg-[#B8F26B]'
                    : 'bg-white hover:bg-[#F3EFE4]'
              }`}
            >
              {securityOpen ? (
                <X className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : isHumanVerified || user ? (
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
              ) : (
                <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {user
                  ? user.displayName.split(' ')[0]
                  : isHumanVerified
                    ? 'Verified'
                    : 'Security & Login'}
              </span>
            </button>

            <button
              type="button"
              data-testid="data-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="data-backup-panel"
              onClick={() => {
                playSfx('click');
                setActiveDrawer((prev) => (prev === 'data' ? 'none' : 'data'));
                setConfirmClear(false);
                setStatusMessage(null);
              }}
              className={`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold text-[#18181B] sm:text-sm ${
                menuOpen ? 'bg-[#B8F26B]' : 'bg-white hover:bg-[#F3EFE4]'
              }`}
            >
              {menuOpen ? (
                <X className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Database className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>Data &amp; Backup</span>
            </button>
          </div>
        </div>

        {/* Collapsible Security & Optional Google Sign-In Drawer */}
        {securityOpen && (
          <SecurityPanel
            user={user}
            humanPass={humanPass}
            onHumanVerified={onHumanVerified}
            onClearHumanPass={onClearHumanPass}
            onUserSignedIn={onUserSignedIn}
            onUserSignedOut={onUserSignedOut}
          />
        )}

        {/* Collapsible Data & Backup Drawer */}
        {menuOpen && (
          <div
            id="data-backup-panel"
            data-testid="data-backup-panel"
            className="mt-4 rounded-2xl border-2 border-[#18181B] bg-white p-4 shadow-[4px_4px_0px_#18181B]"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
              {/* Optional Display Name */}
              <form
                onSubmit={handleSaveName}
                className="flex min-w-0 flex-wrap items-end gap-2 lg:col-span-5"
              >
                <label className="min-w-[160px] flex-1">
                  <span className="mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
                    Your Display Name (Optional)
                  </span>
                  <input
                    type="text"
                    maxLength={40}
                    data-testid="student-name-input"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    placeholder="e.g. Aanya, Rohan, Me"
                    className="zine-input w-full px-3 py-1.5 text-sm font-semibold"
                  />
                </label>
                <button
                  type="submit"
                  data-testid="student-name-save-btn"
                  className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white"
                >
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{nameSaved ? 'Saved!' : 'Save Name'}</span>
                </button>
              </form>

              {/* Export / Import / Clear Actions */}
              <div className="flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end">
                <button
                  type="button"
                  data-testid="export-json-btn"
                  onClick={() => {
                    onExportJson();
                    playSfx('edit');
                    setStatusMessage({
                      tone: 'ok',
                      text: 'JSON backup downloaded.',
                    });
                  }}
                  className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D]"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Export JSON</span>
                </button>

                <button
                  type="button"
                  data-testid="export-csv-btn"
                  disabled={entriesCount === 0}
                  onClick={() => {
                    onExportCsv();
                    playSfx('edit');
                    setStatusMessage({
                      tone: 'ok',
                      text: 'CSV ledger downloaded.',
                    });
                  }}
                  className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Export CSV</span>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  data-testid="import-json-input"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  data-testid="import-json-trigger-btn"
                  onClick={() => {
                    playSfx('click');
                    fileInputRef.current?.click();
                  }}
                  className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B]"
                >
                  <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Import JSON</span>
                </button>

                {!confirmClear ? (
                  <button
                    type="button"
                    data-testid="clear-data-btn"
                    onClick={() => {
                      playSfx('click');
                      setConfirmClear(true);
                    }}
                    className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#C82A0E] hover:bg-[#FFF1EE]"
                  >
                    <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Clear All Data</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      data-testid="confirm-clear-data-btn"
                      onClick={handleConfirmClear}
                      className="zine-btn inline-flex items-center gap-1 rounded-xl bg-[#FF6B4A] px-3 py-2 text-xs font-extrabold text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Confirm Clear</span>
                    </button>
                    <button
                      type="button"
                      data-testid="cancel-clear-data-btn"
                      onClick={() => {
                        playSfx('click');
                        setConfirmClear(false);
                      }}
                      className="zine-btn inline-flex items-center rounded-xl bg-[#F3EFE4] px-2.5 py-2 text-xs font-extrabold text-[#18181B]"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {statusMessage && (
              <p
                role={statusMessage.tone === 'error' ? 'alert' : 'status'}
                data-testid="data-menu-status"
                className={`mt-3 rounded-xl border-2 border-[#18181B] px-3 py-2 text-xs font-bold ${
                  statusMessage.tone === 'error'
                    ? 'bg-[#FFF1EE] text-[#C82A0E]'
                    : 'bg-[#F4FCE8] text-[#15803D]'
                }`}
              >
                {statusMessage.text}
              </p>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
