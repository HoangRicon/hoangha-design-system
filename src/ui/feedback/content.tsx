"use client";
import type { ReactNode } from "react";
import { useTheme } from "../theme";
import { Icon, Button } from "../actions";
import { PageSkeleton, type LoadingLayout } from "../page-loading";
import { useDelayedBusy } from "../loading";

export type ContentStateProps = {
  children: ReactNode;
  loading?: boolean;
  empty?: boolean;
  error?: ReactNode;
  onRetry?: () => void;
  placeholder?: ReactNode;
  emptyContent?: ReactNode;
  layout?: LoadingLayout;
  delay?: number;
  minimum?: number;
};
// Giữ dữ liệu cũ trong lúc tải ngắn. Lỗi luôn được ưu tiên hơn trạng thái trống.
export function ContentState({
  children,
  empty,
  loading = false,
  error,
  onRetry,
  placeholder,
  emptyContent,
  layout,
  delay,
  minimum,
}: ContentStateProps) {
  const busy = useDelayedBusy(loading, delay, minimum);
  const { t } = useTheme();
  if (busy) return <>{placeholder ?? <PageSkeleton variant={layout} />}</>;
  if (!loading && error != null && error !== false)
    return (
      <div className="ds-message stack" role="alert">
        <Icon name="error-circle" />
        {error}
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            {t("Retry", "Thử lại")}
          </Button>
        )}
      </div>
    );
  if (empty)
    return loading ? null : (
      <>
        {emptyContent ?? (
          <div className="ds-message stack" role="status">
            <Icon name="inbox" />
            {t("No data", "Chưa có dữ liệu")}
          </div>
        )}
      </>
    );
  return <>{children}</>;
}
