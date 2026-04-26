import { Box, Card, CardContent, Skeleton, Stack } from "@mui/material";

type ListSkeletonProps = {
  rows?: number;
  dense?: boolean;
};

/** Table-style skeleton for dashboard lists and data-heavy panels. */
export default function ListSkeleton({ rows = 6, dense = false }: ListSkeletonProps) {
  const h = dense ? 36 : 44;
  return (
    <Card variant="outlined" sx={{ borderRadius: 2, overflow: "hidden" }}>
      <Box sx={{ px: 2, py: 1.5, bgcolor: "action.hover" }}>
        <Skeleton variant="text" width="32%" height={24} />
      </Box>
      <CardContent sx={{ py: 1, "&:last-child": { pb: 1 } }}>
        <Stack spacing={0.5}>
          {Array.from({ length: rows }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={h} sx={{ borderRadius: 1 }} />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
