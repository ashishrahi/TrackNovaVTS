import { Box, Button, Stack, Typography } from "@mui/material";
import { ReactNode } from "react";

type EmptyStateProps = {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: ReactNode;
};

export default function EmptyState({
  title = "Nothing here yet",
  description = "When data is available, it will show up in this list.",
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        py: 4,
        px: 2,
        textAlign: "center",
        borderRadius: 2,
        border: (t) => `1px dashed ${t.palette.divider}`,
        bgcolor: (t) => t.palette.action.hover,
      }}
    >
      <Stack spacing={1} alignItems="center" maxWidth={400} mx="auto">
        {icon ? (
          <Box sx={{ color: "text.secondary", "& svg": { fontSize: 40 } }}>{icon}</Box>
        ) : null}
        <Typography variant="subtitle1" fontWeight={600}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
        {actionLabel && onAction ? (
          <Button size="small" variant="outlined" onClick={onAction} sx={{ mt: 1 }}>
            {actionLabel}
          </Button>
        ) : null}
      </Stack>
    </Box>
  );
}
