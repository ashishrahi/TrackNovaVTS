import * as React from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import trackNovaLogo from "../../assets/images/tracknova.jpg";

type Props = {
  logoSrc: string | null;
  companyName: string;
  isSuperAdmin: boolean;
  /** Max width for the logo image (or avatar size when no image). */
  width: number;
  /** Max height for the logo image (or avatar size when no image). */
  height: number;
  /** When no image: optional tenant primary for letter-avatar background. */
  accentColor?: string | null;
  sx?: object;
};

/**
 * Tenant: show logo URL or company initial (never TrackNova as implicit fallback).
 * SuperAdmin: TrackNova image, with TrackNova on image error.
 */
export function BrandLogoOrInitial({
  logoSrc,
  companyName,
  isSuperAdmin,
  width,
  height,
  accentColor,
  sx = {},
}: Props) {
  const [broken, setBroken] = React.useState(false);
  React.useEffect(() => setBroken(false), [logoSrc]);

  const avatarSize = Math.min(width, height);
  const letterBg = accentColor && !isSuperAdmin ? accentColor : undefined;

  if (!logoSrc || broken) {
    const ch = companyName?.trim()?.charAt(0) || "?";
    return (
      <Avatar
        sx={{
          width: avatarSize,
          height: avatarSize,
          fontSize: avatarSize * 0.42,
          bgcolor: letterBg,
          color: letterBg ? "#fff" : undefined,
          ...sx,
        }}
      >
        {ch.toUpperCase()}
      </Avatar>
    );
  }

  return (
    <Box
      component="img"
      src={logoSrc}
      alt={`${companyName} logo`}
      onError={(e) => {
        if (isSuperAdmin) {
          const el = e.currentTarget;
          el.onerror = null;
          el.src = trackNovaLogo as string;
        } else {
          setBroken(true);
        }
      }}
      sx={{
        maxWidth: width,
        maxHeight: height,
        width: "auto",
        height: "auto",
        objectFit: "contain",
        ...sx,
      }}
    />
  );
}
