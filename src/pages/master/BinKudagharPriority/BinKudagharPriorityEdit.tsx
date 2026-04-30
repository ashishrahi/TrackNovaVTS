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
const BinKudagharPriorityEdit = (props: Props) => {
  let navigate = useNavigate();
  const { t } = useTranslation();
  const { defaultValuestime } = getISTDate();
  const [toaster, setToaster] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const location = useLocation();
  const initialRowData = {
    "activeClass": "",
    "all": true,
    "showExisting": true,
    "isSuccess": true,
    "message": "",
    "srno": 0,
    "eScarp": true,
    "eScarpPrevValue": "",
    "css": "",
    "routeID": location.state.routeID,
    "routeName": location.state.routeName,
    "description": location.state.description,
    "routeDate": location.state.routeDate,
    "createdBy": "",
    "updatedBy": "",
    "createdOn": "2024-11-21T10:13:46.259Z",
    "updatedOn": "2024-11-21T10:13:46.259Z",
    "routeAreaDetail": [
      {
        "activeClass": "",
        "all": true,
        "showExisting": true,
        "isSuccess": true,
        "message": "",
        "srno": 0,
        "eScarp": true,
        "eScarpPrevValue": "",
        "css": "",
        "routeDetailId": 0,
        "routeID": 0,
        "areaID": 0,
        "createdBy": "",
        "updatedBy": "",
        "createdOn": "2024-11-21T10:13:46.259Z",
        "updatedOn": "2024-11-21T10:13:46.259Z",
        "areaWardMaster": {
          "activeClass": "",
          "all": true,
          "showExisting": true,
          "isSuccess": true,
          "message": "",
          "eScarp": true,
          "eScarpPrevValue": "",
          "css": "",
          "areaID": 0,
          "areaName": "",
          "wardNumber": "",
          "zoneID": 0,
          "createdBy": "",
          "updatedBy": "",
          "createdOn": "2024-11-21T10:13:46.259Z",
          "updatedOn": "2024-11-21T10:13:46.259Z",
          "zoneMaster": {
            "zoneID": 0,
            "zoneName": "",
            "zoneAbbrevation": "",
            "createdBy": "",
            "updatedBy": "",
            "createdOn": "2024-11-21T10:13:46.259Z",
            "updatedOn": "2024-11-21T10:13:46.259Z",
            "srno": 0,
            "checked": true
          },
          "srno": 0
        },
        "routeAreaBinDetail": {
          "activeClass": "",
          "all": true,
          "showExisting": true,
          "isSuccess": true,
          "message": "",
          "eScarp": true,
          "eScarpPrevValue": "",
          "css": "string",
          "routeDetailBinId": 0,
          "routeDetailId": 0,
          "binID": 0,
          "routeID": 0,
          "areaID": 0,
          "serialNo": 0,
          "timing": "00:00:00",
          "createdBy": "",
          "updatedBy": "",
          "createdOn": "2024-11-21T10:13:46.259Z",
          "updatedOn": "2024-11-21T10:13:46.259Z",
          "binSelect": true,
          "binLocation": {
            "activeClass": "",
            "all": true,
            "showExisting": true,
            "isSuccess": true,
            "message": "",
            "srno": 0,
            "eScarp": true,
            "eScarpPrevValue": "",
            "css": "string",
            "binLocID": 0,
            "binLocName": "",
            "binLocCode": "",
            "zoneID": 0,
            "areaID": 0,
            "rfid": "",
            "latitude": 0,
            "longitude": 0,
            "locationName": "",
            "locImage": "",
            "description": "",
            "createdBy": "",
            "updatedBy": "",
            "createdOn": "2024-11-21T10:13:46.259Z",
            "updatedOn": "2024-11-21T10:13:46.259Z",
            "areaWardMaster": {
              "activeClass": "",
              "all": true,
              "showExisting": true,
              "isSuccess": true,
              "message": "",
              "eScarp": true,
              "eScarpPrevValue": "",
              "css": "",
              "areaID": 0,
              "areaName": "",
              "wardNumber": "",
              "zoneID": 0,
              "createdBy": "",
              "updatedBy": "",
              "createdOn": "2024-11-21T10:13:46.259Z",
              "updatedOn": "2024-11-21T10:13:46.259Z",
              "zoneMaster": {
                "zoneID": 0,
                "zoneName": "",
                "zoneAbbrevation": "",
                "createdBy": "",
                "updatedBy": "",
                "createdOn": "2024-11-21T10:13:46.259Z",
                "updatedOn": "2024-11-21T10:13:46.259Z",
                "srno": 0,
                "checked": true
              },
              "srno": 0
            },
            "zoneMaster": {
              "zoneID": 0,
              "zoneName": "",
              "zoneAbbrevation": "",
              "createdBy": "",
              "updatedBy": "",
              "createdOn": "2024-11-21T10:13:46.259Z",
              "updatedOn": "2024-11-21T10:13:46.259Z",
              "srno": 0,
              "checked": true
            }
          },
          "srno": 0
        }
      }
    ],
    "routeAreaBinDetail": [
      {
        "activeClass": "",
        "all": true,
        "showExisting": true,
        "isSuccess": true,
        "message": "",
        "eScarp": true,
        "eScarpPrevValue": "",
        "css": "string",
        "routeDetailBinId": 0,
        "routeDetailId": 0,
        "binID": 0,
        "routeID": 0,
        "areaID": 0,
        "serialNo": 0,
        "timing": "00:00:00",
        "createdBy": "",
        "updatedBy": "",
        "createdOn": "2024-11-21T10:13:46.259Z",
        "updatedOn": "2024-11-21T10:13:46.259Z",
        "binSelect": true,
        "binLocation": {
          "activeClass": "",
          "all": true,
          "showExisting": true,
          "isSuccess": true,
          "message": "",
          "srno": 0,
          "eScarp": true,
          "eScarpPrevValue": "",
          "css": "",
          "binLocID": 0,
          "binLocName": "",
          "binLocCode": "",
          "zoneID": 0,
          "areaID": 0,
          "rfid": "",
          "latitude": 0,
          "longitude": 0,
          "locationName": "",
          "locImage": "",
          "description": "",
          "createdBy": "",
          "updatedBy": "",
          "createdOn": "2024-11-21T10:13:46.259Z",
          "updatedOn": "2024-11-21T10:13:46.259Z",
          "areaWardMaster": {
            "activeClass": "",
            "all": true,
            "showExisting": true,
            "isSuccess": true,
            "message": "",
            "eScarp": true,
            "eScarpPrevValue": "",
            "css": "",
            "areaID": 0,
            "areaName": "",
            "wardNumber": "",
            "zoneID": 0,
            "createdBy": "",
            "updatedBy": "",
            "createdOn": "2024-11-21T10:13:46.259Z",
            "updatedOn": "2024-11-21T10:13:46.259Z",
            "zoneMaster": {
              "zoneID": 0,
              "zoneName": "",
              "zoneAbbrevation": "",
              "createdBy": "",
              "updatedBy": "",
              "createdOn": "2024-11-21T10:13:46.259Z",
              "updatedOn": "2024-11-21T10:13:46.259Z",
              "srno": 0,
              "checked": true
            },
            "srno": 0
          },
          "zoneMaster": {
            "zoneID": 0,
            "zoneName": "",
            "zoneAbbrevation": "",
            "createdBy": "",
            "updatedBy": "",
            "createdOn": "2024-11-21T10:13:46.259Z",
            "updatedOn": "2024-11-21T10:13:46.259Z",
            "srno": 0,
            "checked": true
          }
        },
        "srno": 0
      }
    ],
    "time": "00:00:00",
    "interval": 0
  };
  useEffect(() => {
    // console.log(location.state);
  }, []);

  const formik = useFormik({
    initialValues: {
      "activeClass": "",
      "all": true,
      "showExisting": true,
      "isSuccess": true,
      "message": "",
      "srno": 0,
      "eScarp": true,
      "eScarpPrevValue": "",
      "css": "",
      "routeID": location.state.routeID,
      "routeName": location.state.routeName,
      "description": location.state.description,
      "routeDate": location.state.routeDate,
      "createdBy": "",
      "updatedBy": "",
      "createdOn": "2024-11-21T10:13:46.259Z",
      "updatedOn": "2024-11-21T10:13:46.259Z",
      "routeAreaDetail": [
        {
          "activeClass": "",
          "all": true,
          "showExisting": true,
          "isSuccess": true,
          "message": "",
          "srno": 0,
          "eScarp": true,
          "eScarpPrevValue": "",
          "css": "",
          "routeDetailId": 0,
          "routeID": 0,
          "areaID": 0,
          "createdBy": "",
          "updatedBy": "",
          "createdOn": "2024-11-21T10:13:46.259Z",
          "updatedOn": "2024-11-21T10:13:46.259Z",
          "areaWardMaster": {
            "activeClass": "",
            "all": true,
            "showExisting": true,
            "isSuccess": true,
            "message": "",
            "eScarp": true,
            "eScarpPrevValue": "",
            "css": "",
            "areaID": 0,
            "areaName": "",
            "wardNumber": "",
            "zoneID": 0,
            "createdBy": "",
            "updatedBy": "",
            "createdOn": "2024-11-21T10:13:46.259Z",
            "updatedOn": "2024-11-21T10:13:46.259Z",
            "zoneMaster": {
              "zoneID": 0,
              "zoneName": "",
              "zoneAbbrevation": "",
              "createdBy": "",
              "updatedBy": "",
              "createdOn": "2024-11-21T10:13:46.259Z",
              "updatedOn": "2024-11-21T10:13:46.259Z",
              "srno": 0,
              "checked": true
            },
            "srno": 0
          },
          "routeAreaBinDetail": {
            "activeClass": "",
            "all": true,
            "showExisting": true,
            "isSuccess": true,
            "message": "",
            "eScarp": true,
            "eScarpPrevValue": "",
            "css": "string",
            "routeDetailBinId": 0,
            "routeDetailId": 0,
            "binID": 0,
            "routeID": 0,
            "areaID": 0,
            "serialNo": 0,
            "timing": "00:00:00",
            "createdBy": "",
            "updatedBy": "",
            "createdOn": "2024-11-21T10:13:46.259Z",
            "updatedOn": "2024-11-21T10:13:46.259Z",
            "binSelect": true,
            "binLocation": {
              "activeClass": "",
              "all": true,
              "showExisting": true,
              "isSuccess": true,
              "message": "",
              "srno": 0,
              "eScarp": true,
              "eScarpPrevValue": "",
              "css": "string",
              "binLocID": 0,
              "binLocName": "",
              "binLocCode": "",
              "zoneID": 0,
              "areaID": 0,
              "rfid": "",
              "latitude": 0,
              "longitude": 0,
              "locationName": "",
              "locImage": "",
              "description": "",
              "createdBy": "",
              "updatedBy": "",
              "createdOn": "2024-11-21T10:13:46.259Z",
              "updatedOn": "2024-11-21T10:13:46.259Z",
              "areaWardMaster": {
                "activeClass": "",
                "all": true,
                "showExisting": true,
                "isSuccess": true,
                "message": "",
                "eScarp": true,
                "eScarpPrevValue": "",
                "css": "",
                "areaID": 0,
                "areaName": "",
                "wardNumber": "",
                "zoneID": 0,
                "createdBy": "",
                "updatedBy": "",
                "createdOn": "2024-11-21T10:13:46.259Z",
                "updatedOn": "2024-11-21T10:13:46.259Z",
                "zoneMaster": {
                  "zoneID": 0,
                  "zoneName": "",
                  "zoneAbbrevation": "",
                  "createdBy": "",
                  "updatedBy": "",
                  "createdOn": "2024-11-21T10:13:46.259Z",
                  "updatedOn": "2024-11-21T10:13:46.259Z",
                  "srno": 0,
                  "checked": true
                },
                "srno": 0
              },
              "zoneMaster": {
                "zoneID": 0,
                "zoneName": "",
                "zoneAbbrevation": "",
                "createdBy": "",
                "updatedBy": "",
                "createdOn": "2024-11-21T10:13:46.259Z",
                "updatedOn": "2024-11-21T10:13:46.259Z",
                "srno": 0,
                "checked": true
              }
            },
            "srno": 0
          }
        }
      ],
      "routeAreaBinDetail": [
        {
          "activeClass": "",
          "all": true,
          "showExisting": true,
          "isSuccess": true,
          "message": "",
          "eScarp": true,
          "eScarpPrevValue": "",
          "css": "string",
          "routeDetailBinId": 0,
          "routeDetailId": 0,
          "binID": 0,
          "routeID": 0,
          "areaID": 0,
          "serialNo": 0,
          "timing": "00:00:00",
          "createdBy": "",
          "updatedBy": "",
          "createdOn": "2024-11-21T10:13:46.259Z",
          "updatedOn": "2024-11-21T10:13:46.259Z",
          "binSelect": true,
          "binLocation": {
            "activeClass": "",
            "all": true,
            "showExisting": true,
            "isSuccess": true,
            "message": "",
            "srno": 0,
            "eScarp": true,
            "eScarpPrevValue": "",
            "css": "",
            "binLocID": 0,
            "binLocName": "",
            "binLocCode": "",
            "zoneID": 0,
            "areaID": 0,
            "rfid": "",
            "latitude": 0,
            "longitude": 0,
            "locationName": "",
            "locImage": "",
            "description": "",
            "createdBy": "",
            "updatedBy": "",
            "createdOn": "2024-11-21T10:13:46.259Z",
            "updatedOn": "2024-11-21T10:13:46.259Z",
            "areaWardMaster": {
              "activeClass": "",
              "all": true,
              "showExisting": true,
              "isSuccess": true,
              "message": "",
              "eScarp": true,
              "eScarpPrevValue": "",
              "css": "",
              "areaID": 0,
              "areaName": "",
              "wardNumber": "",
              "zoneID": 0,
              "createdBy": "",
              "updatedBy": "",
              "createdOn": "2024-11-21T10:13:46.259Z",
              "updatedOn": "2024-11-21T10:13:46.259Z",
              "zoneMaster": {
                "zoneID": 0,
                "zoneName": "",
                "zoneAbbrevation": "",
                "createdBy": "",
                "updatedBy": "",
                "createdOn": "2024-11-21T10:13:46.259Z",
                "updatedOn": "2024-11-21T10:13:46.259Z",
                "srno": 0,
                "checked": true
              },
              "srno": 0
            },
            "zoneMaster": {
              "zoneID": 0,
              "zoneName": "",
              "zoneAbbrevation": "",
              "createdBy": "",
              "updatedBy": "",
              "createdOn": "2024-11-21T10:13:46.259Z",
              "updatedOn": "2024-11-21T10:13:46.259Z",
              "srno": 0,
              "checked": true
            }
          },
          "srno": 0
        }
      ],
      "time": "00:00:00",
      "interval": 0
    },

    onSubmit: async (values) => {
      try {
        const response = await api.post(`BinManage/AddUpdateBinManage`, values);

        if (response?.data?.isSuccess) {
          setToaster(false);
          toast.success(response?.data?.message);
          navigate("/master/BinKudagharPriority");
        } else {
          setToaster(true);
          toast.success(response?.data?.message);
          navigate("/master/BinKudagharPriority");
        }

      } catch (error) {
        setToaster(true);
        toast.error("An error occurred while saving. Please try again.");
        console.error("API Error:", error);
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
            {t("text.EditBinPriority")}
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
                  label={t("text.EnterBinRouteName")}
                  value={formik.values.routeName}
                  onChangeText={(text: string) => formik.setFieldValue("routeName", text)}
                  required={true}
                  lang={lang}
                />
                {formik.touched.routeName && formik.errors.routeName ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {/* {formik.errors.routeName} */}
                  </div>
                ) : null}
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.EnterBinRouteDate")}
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
                  placeholder={t("text.EnterBinRouteDate")}
                  onChange={formik.handleChange}
                  InputLabelProps={{ shrink: true }}
                />
                {formik.touched.routeDate && formik.errors.routeDate ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {/* {formik.errors.routeDate} */}
                  </div>
                ) : null}
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TranslateTextField
                  label={t("text.EnterBinDesc")}
                  value={formik.values.description}
                  onChangeText={(text: string) => formik.setFieldValue("description", text)}
                  required={true}
                  lang={lang}
                />
                {formik.touched.description && formik.errors.description ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {/* {formik.errors.description} */}
                  </div>
                ) : null}
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.EnterBinTime")}
                      required={true}
                    />
                  }
                  type="time"
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="time"
                  id="time"
                  value={formik.values.time}
                  placeholder={t("text.EnterBinTime")}
                  onChange={formik.handleChange}
                  InputLabelProps={{ shrink: true }}
                />
                {formik.touched.time && formik.errors.time ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {/* {formik.errors.time} */}
                  </div>
                ) : null}
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.EnterBinTimeInterval")}
                      required={true}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="interval"
                  id="interval"
                  value={formik.values.interval}
                  placeholder={t("text.EnterBinTimeInterval")}
                  onChange={formik.handleChange}
                />
                {formik.touched.interval && formik.errors.interval ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {/* {formik.errors.interval} */}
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

export default BinKudagharPriorityEdit;