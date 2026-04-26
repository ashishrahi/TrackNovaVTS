import { useState } from "react";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import {
  Badge,
  Box,
  Button,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Popover,
  Toolbar,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const MOCK_NOTIFICATIONS = [
  { id: "1", title: "Trip summary ready", body: "Yesterday's fleet report was generated.", time: "2h ago" },
  { id: "2", title: "Vehicle alert", body: "Idle threshold exceeded for unit #402.", time: "5h ago" },
  { id: "3", title: "Subscription", body: "Review plan limits in Account → Plans & billing.", time: "1d ago" },
];

type NotificationCenterProps = {
  /** Injected so the header can share breakpoint behavior with the shell */
  isMobile?: boolean;
};

export default function NotificationCenter({ isMobile }: NotificationCenterProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const navigate = useNavigate();
  const open = Boolean(anchor);

  return (
    <>
      <IconButton
        color="inherit"
        onClick={(e) => setAnchor(e.currentTarget)}
        aria-label="Open notifications"
        size={isMobile ? "small" : "medium"}
        sx={{ ml: { xs: 0.5, sm: 1 } }}
      >
        <Badge badgeContent={MOCK_NOTIFICATIONS.length} color="error" max={9}>
          <NotificationsNoneIcon fontSize={isMobile ? "medium" : "large"} />
        </Badge>
      </IconButton>
      <Popover
        open={open}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { sx: { width: { xs: "min(100vw - 32px, 360px)" }, p: 0, borderRadius: 2 } } }}
      >
        <Toolbar variant="dense" sx={{ minHeight: 48, px: 2, justifyContent: "space-between" }}>
          <Typography variant="subtitle1" fontWeight={700}>
            Notifications
          </Typography>
          <Button size="small" onClick={() => setAnchor(null)}>
            Close
          </Button>
        </Toolbar>
        <Divider />
        <List dense sx={{ maxHeight: 320, overflow: "auto", py: 0 }}>
          {MOCK_NOTIFICATIONS.map((n) => (
            <ListItemButton key={n.id} onClick={() => setAnchor(null)} alignItems="flex-start">
              <ListItemText
                primary={n.title}
                secondary={
                  <Box component="span" sx={{ display: "block" }}>
                    {n.body}
                    <Typography component="span" variant="caption" color="text.secondary" sx={{ display: "block" }}>
                      {n.time}
                    </Typography>
                  </Box>
                }
                primaryTypographyProps={{ variant: "body2", fontWeight: 600 }}
              />
            </ListItemButton>
          ))}
        </List>
        <Divider />
        <Box sx={{ p: 1.5, display: "flex", justifyContent: "flex-end" }}>
          <Button size="small" variant="text" onClick={() => navigate("/account/subscription")}>
            Manage account
          </Button>
        </Box>
      </Popover>
    </>
  );
}
