/** VTS marketing / SaaS — single source of truth for public surfaces. Aligns with app theme `palette.primary`. */
export const VTS_BRAND = "#003380" as const;
export const VTS_BRAND_HOVER = "#002766" as const;
export const VTS_BRAND_LIGHT = "#0a4a9e" as const;

/** Hero & section backgrounds (light theme). */
export const PUBLIC_HERO_GRADIENT =
  "linear-gradient(180deg, #e8f0fe 0%, #f2f4f7 50%, #f5f5f5 100%)" as const;
export const PUBLIC_HERO_GRADIENT_SHORT =
  "linear-gradient(180deg, #e8f0fe 0%, #f5f5f5 100%)" as const;
export const PUBLIC_MUTED_WASH = "linear-gradient(180deg, #fafbfc 0%, #f5f5f5 100%)" as const;

/** Bar / chart accents — pairs brand with a lighter primary for depth. */
export const PUBLIC_BRAND_BAR = `linear-gradient(90deg, ${VTS_BRAND} 0%, #2563c9 100%)` as const;

export const publicSectionY = { xs: 5, sm: 6, md: 7 } as const;
export const publicHeroY = { xs: 3, sm: 4, md: 5 } as const;
export const publicHeroYBottom = { xs: 2, sm: 2, md: 2 } as const;
