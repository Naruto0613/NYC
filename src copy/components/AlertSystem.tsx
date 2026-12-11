import React from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import type { AlertSeverity, PortalAlert } from '../types/portal';

interface AlertSystemProps {
  alerts: PortalAlert[];
  onDismiss: (id: string) => void;
}

const SEVERITY_STYLES: Record<
  AlertSeverity,
  {
    wrapper: string;
    iconWrap: string;
    title: string;
    body: string;
    button: string;
  }
> = {
  warning: {
    wrapper: 'bg-[#FFFDF5] border-[#D4943A] shadow-[0_8px_28px_rgba(11,19,43,0.14)]',
    iconWrap: 'bg-[#FEF3C7] text-[#B45309]',
    title: 'text-[#0B132B]',
    body: 'text-[#475569]',
    button: 'bg-[#B72429] hover:bg-[#0B132B] text-white',
  },
  error: {
    wrapper: 'bg-[#FEF2F2] border-[#B72429] shadow-[0_8px_28px_rgba(183,36,41,0.18)]',
    iconWrap: 'bg-[#B72429] text-white',
    title: 'text-[#7F1D1D]',
    body: 'text-[#475569]',
    button: 'bg-[#0B132B] hover:bg-[#B72429] text-white',
  },
  info: {
    wrapper: 'bg-white border-[#0B132B] shadow-[0_8px_28px_rgba(11,19,43,0.12)]',
    iconWrap: 'bg-[#EAE7DF] text-[#0B132B]',
    title: 'text-[#0B132B]',
    body: 'text-[#475569]',
    button: 'bg-[#0B132B] hover:bg-[#B72429] text-white',
  },
  success: {
    wrapper: 'bg-[#ECFDF5] border-[#059669] shadow-[0_8px_28px_rgba(5,150,105,0.14)]',
    iconWrap: 'bg-[#059669] text-white',
    title: 'text-[#065F46]',
    body: 'text-[#047857]',
    button: 'bg-[#065F46] hover:bg-[#0B132B] text-white',
  },
};

function SeverityIcon({ severity }: { severity: AlertSeverity }) {
  if (severity === 'error') return <XCircle className="w-4 h-4 shrink-0" />;
  if (severity === 'success') return <CheckCircle2 className="w-4 h-4 shrink-0" />;
  if (severity === 'info') return <Info className="w-4 h-4 shrink-0" />;
  return <AlertTriangle className="w-4 h-4 shrink-0" />;
}

export const AlertSystem: React.FC<AlertSystemProps> = ({ alerts, onDismiss }) => {
  if (alerts.length === 0) return null;

  return (
    <div
      aria-live="assertive"
      aria-atomic="true"
      className="fixed top-[72px] sm:top-20 right-3 sm:right-4 z-[90] w-[calc(100vw-1.5rem)] max-w-md space-y-2.5 pointer-events-none"
    >
      {alerts.map((alert) => {
        const style = SEVERITY_STYLES[alert.severity];
        return (
          <div
            key={alert.id}
            role="alert"
            data-testid={`portal-alert-${alert.severity}`}
            className={`pointer-events-auto border-l-4 border rounded-xl p-3.5 sm:p-4 transition-all duration-200 ${style.wrapper}`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${style.iconWrap}`}
              >
                <SeverityIcon severity={alert.severity} />
              </div>

              <div className="flex-1 min-w-0">
                <div className={`text-xs sm:text-[13px] font-bold leading-snug ${style.title}`}>
                  {alert.title}
                </div>
                <p className={`text-[11.5px] sm:text-xs leading-relaxed mt-1 ${style.body}`}>
                  {alert.message}
                </p>

                {alert.actionLabel && alert.onAction && (
                  <div className="mt-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        alert.onAction?.();
                        onDismiss(alert.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-lg transition-colors ${style.button}`}
                    >
                      {alert.actionLabel}
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onDismiss(alert.id)}
                aria-label="Анхааруулга хаах"
                className="p-1 text-[#64748B] hover:text-[#0B132B] rounded-md transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

interface InlineWarningBannerProps {
  severity?: AlertSeverity;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  testId?: string;
}

export const InlineWarningBanner: React.FC<InlineWarningBannerProps> = ({
  severity = 'warning',
  title,
  message,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  testId,
}) => {
  const style = SEVERITY_STYLES[severity];
  return (
    <div
      role="alert"
      data-testid={testId}
      className={`border border-l-4 rounded-xl p-4 sm:p-5 ${style.wrapper} shadow-none`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${style.iconWrap}`}
          >
            <SeverityIcon severity={severity} />
          </div>
          <div className="min-w-0">
            <div className={`text-xs sm:text-sm font-bold leading-snug ${style.title}`}>
              {title}
            </div>
            <p className={`text-xs leading-relaxed mt-1 ${style.body}`}>{message}</p>
          </div>
        </div>

        {(actionLabel || secondaryActionLabel) && (
          <div className="flex flex-wrap items-center gap-2 shrink-0 sm:ml-2">
            {actionLabel && onAction && (
              <button
                type="button"
                onClick={onAction}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-colors whitespace-nowrap ${style.button}`}
              >
                {actionLabel}
              </button>
            )}
            {secondaryActionLabel && onSecondaryAction && (
              <button
                type="button"
                onClick={onSecondaryAction}
                className="px-3.5 py-2 text-xs font-bold bg-white border border-[#D8D3C8] hover:border-[#0B132B] text-[#0B132B] rounded-xl transition-colors whitespace-nowrap"
              >
                {secondaryActionLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
