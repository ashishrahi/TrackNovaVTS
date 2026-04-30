import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  Grid,
  Divider,
  MenuItem,
  TextField,
  Typography,
  TextareaAutosize,
  Table,
} from "@mui/material";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
import DeleteIcon from "@mui/icons-material/Delete";import { Navigate, useLocation } from "react-router-dom";
import HOST_URL from "../../../utils/Url";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import CustomLabel from "../../../CustomLable";
import api from "../../../utils/Url";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { getISTDate } from "../../../utils/Constant";
import { url } from "inspector";
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
type Props = {};

const AreaWardMasterEdit = (props: Props) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { defaultValuestime } = getISTDate();
  const location = useLocation();
  const [toaster, setToaster] = useState(false);
  const initialRowData = {
    "activeClass": location.state.activeClass,
    "all": true,
    "showExisting": true,
    "isSuccess": true,
    "message": location.state.message,
    "srno": location.state.srno,
    "eScarp": true,
    "eScarpPrevValue": location.state.eScarpPrevValue,
    "css": location.state.css,
    "areaID": location.state.areaID,
    "areaName": location.state.areaName,
    "wardNumber": location.state.wardNumber,
    "zoneID": location.state.zoneID,
    "createdBy": location.state.createdBy,
    "updatedBy": location.state.updatedBy,
    "createdOn": location.state.createdOn,
    "updatedOn": location.state.updatedOn,
    "zoneMaster": {
      "zoneID": location.state.zoneID,
      "zoneName": location.state.zoneName,
      "zoneAbbrevation": location.state.zoneAbbrevation,
      "createdBy": location.state.createdBy,
      "updatedBy": location.state.updatedBy,
      "createdOn": location.state.createdOn,
      "updatedOn": location.state.updatedOn,
      "srno": location.state.srno,
      "checked": true
    }
  };
  const [zoneOption, setzoneOption] = useState([
    { value: -1, label: t("text.zoneID") },
  ]);
  const getLabelById = (id:any) => {
    const obj = zoneOption.find((item) => item.value === id);
    return obj ? obj.label : "";
  };

  useEffect(() => {
    getzoneData();
  }, []);

  const [lang, setLang] = useState<Language>("en");
  const formik = useFormik({
    initialValues: {
      "activeClass": location.state.activeClass,
      "all": true,
      "showExisting": true,
      "isSuccess": true,
      "message": location.state.message,
      "srno": location.state.srno,
      "eScarp": true,
      "eScarpPrevValue": "",
      "css": "",
      "areaID": location.state.areaID,
      "areaName": location.state.areaName,
      "wardNumber": location.state.wardNumber,
      "zoneID": location.state.zoneID,
      "createdBy": location.state.createdBy,
      "updatedBy": location.state.updatedBy,
      "createdOn": location.state.createdOn,
      "updatedOn": location.state.updatedOn,
      "zoneMaster": {
        "zoneID": location.state.zoneID,
        "zoneName": "",
        "zoneAbbrevation": "",
        "createdBy": location.state.createdBy,
        "updatedBy": location.state.updatedBy,
        "createdOn": location.state.createdOn,
        "updatedOn": location.state.updatedOn,
        "srno": location.state.srno,
        "checked": true
      }
    },

    onSubmit: async (values) => {
      try {
        const response = await api.post(`AreaWardMaster/AddUpdateAreaWardMaster`, values);
        if (response.data.status === 1) {
          setToaster(false);
          toast.success(response.data.message);
          navigate("/master/AreaWardMaster");
        } else {
          setToaster(true);
          toast.error(response.data.message);
          navigate("/master/AreaWardMaster");
        }
      } catch (error) {
        console.error("Submission error:", error);
        toast.error("Failed to update area ward master data.");
      }
    }

  });

  const getzoneData = async () => {
    const collectData = {
      "zoneID": -1,
      "user_ID": "",
    };
    const response = await api.post(`Zone/GetZonemaster`, collectData);
    const data = response.data.data;
    const arr = [];
    for (let index = 0; index < data.length; index++) {
      arr.push({
        label: data[index]["zoneName"],
        value: data[index]["zoneID"],
      });
    }
    setzoneOption(arr);
  };

  const back = useNavigate();
  return (
    <div>
      <div
        style={{
          padding: "-5px 5px",
          backgroundColor: "#ffffff",
          borderRadius: "5px",
          border: ".5px solid #FF7722",
          marginTop: "3vh",
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            textAlign="center"
            style={{ fontSize: "18px", fontWeight: 500 }}
          >
            {t("text.AreaWardEdit")}
          </Typography>
          <Grid container justifyContent="flex-end">
            <Grid item lg={2} md={2} xs={12} marginTop={2}>
              <select
                className="language-dropdown"
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
              >
                {Languages.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </Grid>
          </Grid>
          <Grid item sm={4} xs={12}>
            <Typography style={{ marginTop: "-75px" }}>
              <Button
                type="submit"
                onClick={() => back(-1)}
                variant="contained"
                style={{
                  marginBottom: 15,
                  marginTop: "45px",
                  backgroundColor: `var(--header-background)`,
                  width: 20,
                }}
              >
                <ArrowBackSharpIcon />
              </Button>
            </Typography>
          </Grid>
          <Divider />
          <br />
          <form onSubmit={formik.handleSubmit}>
            {toaster === false ? "" : <ToastApp />}
            <Grid item xs={12} container spacing={2}>

              <Grid item xs={12} sm={4} lg={4}>
                <Autocomplete
                  disablePortal
                  id="zone-selection"
                  options={zoneOption}
                  value={getLabelById(formik.values.zoneID)}
                  fullWidth
                  size="small"
                  onChange={(event: any, newValue: any) => {
                    console.log(newValue?.value);
                    formik.setFieldValue("zoneID", newValue?.value.toString());
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={<CustomLabel text={t("text.EnterZone")} />}
                      name="zoneID"
                      id="zoneID"
                      placeholder={t("text.EnterZone")}
                    />
                  )}
                />

              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.WardNumber")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="wardNumber"
                  id="wardNumber"
                  value={formik.values.wardNumber}
                  placeholder={t("text.WardNumber")}
                  onChange={formik.handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={4} lg={4}>
                <TranslateTextField
                  label={t("text.AreaName")}
                  value={formik.values.areaName}
                  onChangeText={(text: string) => formik.setFieldValue("areaName", text)}
                  required={true}
                  lang={lang}
                />
                {formik.touched.areaName && formik.errors.areaName ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {/* {formik.errors.brandname} */}
                  </div>
                ) : null}
              </Grid>

              <Grid item lg={6} sm={6} xs={12}>
                <Button
                  type="submit"
                  fullWidth
                  style={{
                    backgroundColor: `var(--header-background)`,
                    color: "white",
                    marginTop: "10px",
                  }}
                >
                  {t("text.update")}
                </Button>
              </Grid>
              <Grid item lg={6} sm={6} xs={12}>
                <Button
                  type="reset"
                  fullWidth
                  style={{
                    backgroundColor: "#F43F5E",
                    color: "white",
                    marginTop: "10px",
                  }}
                  onClick={(e: any) => formik.resetForm()}
                >
                  {t("text.reset")}
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </div>
    </div>
  );
};
export default AreaWardMasterEdit;