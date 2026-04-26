import { Box, Paper, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

/**
 * Company workspace settings shell — extend with tenant / billing / preferences as needed.
 */
const CompanySettings = () => {
  const { t } = useTranslation();
  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {t("text.Settings", { defaultValue: "Settings" })}
      </Typography>
      <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
        <Typography color="text.secondary" variant="body2">
          Workspace and company preferences for this tenant are managed here. Additional sections can be
          connected as the product surface grows.
        </Typography>
      </Paper>
    </Box>
  );
};

export default CompanySettings;
