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
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
import DeleteIcon from "@mui/icons-material/Delete";import { Navigate, useNavigate, useLocation } from "react-router-dom";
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
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
type Props = {};
const RouteDetailMasterEdit = (props: Props) => {
  let navigate = useNavigate();
  const { t } = useTranslation();
  const { defaultValuestime } = getISTDate();
  const [toaster, setToaster] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const location = useLocation();
  const initialRowData = {
    "routeID": location.state.routeID,
    "routeName": location.state.routeName,
    "description": location.state.description,
    "routeDate": location.state.routeDate,
    "createdBy": "",
    "updatedBy": "",
    "createdOn": defaultValuestime,
    "updatedOn": defaultValuestime,
    "routeAreaDetail": [
      {
        "routeDetailId": 0,
        "routeID": 0,
        "areaID": 0,
        "createdBy": "",
        "updatedBy": "",
        "createdOn": "2024-11-21T09:18:06.671Z",
        "updatedOn": "2024-11-21T09:18:06.671Z"
      }
    ],
    "routeAreaBinDetail": [
      {
        "routeDetailBinId": 0,
        "routeDetailId": 0,
        "binID": 0,
        "routeID": 0,
        "areaID": 0,
        "serialNo": 0,
        "timing": "00:00:00",
        "createdBy": "",
        "updatedBy": "",
        "createdOn": "2024-11-21T09:18:06.671Z",
        "updatedOn": "2024-11-21T09:18:06.671Z",
        "binSelect": true
      }
    ]
  };
  useEffect(() => {

  }, []);


  const formik = useFormik({
    initialValues: {
      "routeID": location.state.routeID,
      "routeName": location.state.routeName,
      "description": location.state.description,
      "routeDate": location.state.routeDate,
      "createdBy": "",
      "updatedBy": "",
      "createdOn": defaultValuestime,
      "updatedOn": defaultValuestime,
      "routeAreaDetail": [
        {
          "routeDetailId": 0,
          "routeID": 0,
          "areaID": 0,
          "createdBy": "",
          "updatedBy": "",
          "createdOn": "2024-11-21T09:18:06.671Z",
          "updatedOn": "2024-11-21T09:18:06.671Z"
        }
      ],
      "routeAreaBinDetail": [
        {
          "routeDetailBinId": 0,
          "routeDetailId": 0,
          "binID": 0,
          "routeID": 0,
          "areaID": 0,
          "serialNo": 0,
          "timing": "00:00:00",
          "createdBy": "",
          "updatedBy": "",
          "createdOn": "2024-11-21T09:18:06.671Z",
          "updatedOn": "2024-11-21T09:18:06.671Z",
          "binSelect": true
        }
      ]
    },

    onSubmit: async (values) => {
      const response = await api.post(`Routes/UpsertRoute`, values);
      if (response.data.status === 0) {
        setToaster(false);
        toast.success(response.data.message);
        navigate("/master/RouteDetailMaster");
      } else {
        setToaster(true);
        toast.error(response.data.message);
      }
    },
  });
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
            {t("text.EditRouteDetail")}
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
                <TranslateTextField
                  label={t("text.EnterRouteName")}
                  value={formik.values.routeName}
                  onChangeText={(text: string) => formik.setFieldValue("routeName", text)}
                  required={true}
                  lang={lang}
                />
                {/* {formik.touched.routeName && formik.errors.routeName ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.routeName}
                  </div>
                ) : null} */}
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.EnterRouteDate")}
                      required={true}
                    />
                  }
                  type="date"
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="routeDate"
                  id="routeDate"
                  value={formik.values.routeDate}
                  placeholder={t("text.EnterRouteDate")}
                  onChange={formik.handleChange}
                />
                {/* {formik.touched.routeDate && formik.errors.routeDate ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.routeDate}
                  </div>
                ) : null} */}
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TranslateTextField
                  label={t("text.EnterRouteDesc")}
                  value={formik.values.description}
                  onChangeText={(text: string) => formik.setFieldValue("description", text)}
                  required={true}
                  lang={lang}
                />
                {/* {formik.touched.description && formik.errors.description ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.description}
                  </div>
                ) : null} */}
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
                  {t("text.save")}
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

export default RouteDetailMasterEdit;