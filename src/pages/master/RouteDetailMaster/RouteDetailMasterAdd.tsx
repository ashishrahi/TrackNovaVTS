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
  TableRow,
  TableHead,
  TableCell,
  TableContainer,
  Paper,
  Modal,
  Box,
} from "@mui/material";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useEffect, useState } from "react";
import AddCircleIcon from "@mui/icons-material/AddCircle";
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


const style = {
  position: 'absolute',
  top: '40%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: "80%",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const RouteDetailMasterAdd = (props: Props) => {
  let navigate = useNavigate();
  const { t } = useTranslation();
  const { defaultValues } = getISTDate();
  const { defaultValuestime } = getISTDate();

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [toaster, setToaster] = useState(false);
  const initialRowData = {
    "routeID": 0,
    "routeName": "",
    "description": "",
    "routeDate": "2024-11-21T09:18:06.671Z",
    "createdBy": "",
    "updatedBy": "",
    "createdOn": "2024-11-21T09:18:06.671Z",
    "updatedOn": "2024-11-21T09:18:06.671Z",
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

  const [lang, setLang] = useState<Language>("en");
  const location = useLocation();

  const [zoneOption, setzoneOption] = useState([
    { value: -1, label: t("text.zoneID") },
  ]);


  useEffect(() => {

  }, []);


  const formik = useFormik({
    initialValues: {
      "routeID": 0,
      "routeName": "",
      "description": "",
      "routeDate": "2024-11-21T09:18:06.671Z",
      "createdBy": "",
      "updatedBy": "",
      "createdOn": "2024-11-21T09:18:06.671Z",
      "updatedOn": "2024-11-21T09:18:06.671Z",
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
      if (response.data.status === 1) {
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
            {t("text.AddRouteDetail")}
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
                {formik.touched.routeName && formik.errors.routeName ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.routeName}
                  </div>
                ) : null}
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
                {formik.touched.routeDate && formik.errors.routeDate ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.routeDate}
                  </div>
                ) : null}
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TranslateTextField
                  label={t("text.EnterRouteDesc")}
                  value={formik.values.description}
                  onChangeText={(text: string) => formik.setFieldValue("description", text)}
                  required={true}
                  lang={lang}
                />
                {formik.touched.description && formik.errors.description ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.description}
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

          {/* <div>
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={12} sm={6.5} lg={6.5}>
                <Table style={{ borderCollapse: 'collapse', width: '100%', border: '1px solid black', marginTop: "1rem" }}>
                  <thead style={{ backgroundColor: '#2196f3', color: '#f5f5f5' }}>
                    <tr>
                      <th style={{ border: '1px solid black', textAlign: 'start', padding: '5px', width: "1.5rem" }}>
                        <Button
                          onClick={handleOpen}
                          variant="contained"
                          endIcon={<AddCircleIcon />}
                          size="small"
                          style={{ backgroundColor: `var(--header-background)` }}
                        ></Button></th>
                      <th style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>{t("text.AreaName")}</th>
                      <th style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>{t("text.WardNumber")}</th>
                      <th style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>{t("text.Zone")}</th>
                    </tr>
                  </thead>
                  <tbody id="areaTableBody">


                  </tbody>
                </Table>
                <Modal
                  open={open}
                  onClose={handleClose}
                  aria-labelledby="modal-modal-title"
                  aria-describedby="modal-modal-description"
                >
                  <Box sx={style}>
                    <Typography variant="h6" color="initial">Add Data</Typography>
                    <Divider />
                    <form onSubmit={formik.handleSubmit}>
                      {toaster && <ToastApp />}
                      <Grid container spacing={2}>

                    
                        <Grid item xs={12} sm={4} lg={4}>
                          <Autocomplete
                            disablePortal
                            id="combo-box-demo"
                            options={zoneOption}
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
                                name="zoneMaster.zoneID"
                                id="zoneMaster.zoneID"
                                placeholder={t("text.EnterZone")}
                              />
                            )}
                          />
                        </Grid>


                        <Grid item xs={12} sm={4} lg={4}>
                          <TextField
                            label={<CustomLabel text={t("text.EnterWardNumber")} />}
                            variant="outlined"
                            fullWidth
                            size="small"
                            name="wardNumber"
                            id="wardNumber"
                            //value={formik.values.wardNumber}
                            placeholder={t("text.EnterWardNumber")}
                            onChange={formik.handleChange}

                          />
                        </Grid>

            
                        <Grid item xs={12} sm={4} lg={4}>
                          <TranslateTextField
                            label={t("text.EnterAreaName")}
                            //value={formik.values.areaName}
                            onChangeText={(text) => formik.setFieldValue("areaName", text)}
                            required
                            lang={lang} value={""} />
                          { {formik.touched.areaName && formik.errors.areaName && (
                  <div style={{ color: "red", margin: "5px" }}>{formik.errors.areaName}</div>
                )} }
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
                            onClick={() => formik.resetForm()}
                          >
                            {t("text.reset")}
                          </Button>
                        </Grid>
                      </Grid>
                    </form>

                  </Box>
                </Modal>

              </Grid>
              <Grid item xs={12} sm={5.5} lg={5.5}>
                <Table style={{ borderCollapse: 'collapse', width: '100%', border: '1px solid black', marginTop: "1rem" }}>
                  <thead style={{ backgroundColor: '#2196f3', color: '#f5f5f5' }}>
                    <tr>
                      <th style={{ border: '1px solid black', textAlign: 'center', padding: '8px' }}>{t("text.AreaName")}</th>
                      <th style={{ border: '1px solid black', textAlign: 'center', padding: '8px' }}>{t("text.BinName")}</th>
                      <th style={{ border: '1px solid black', textAlign: 'center', padding: '8px' }}>{t("text.Description")}</th>
                    </tr>
                  </thead>
                  <tbody>

                  </tbody>
                </Table>
              </Grid>
            </Grid>
          </div> */}

        </CardContent>
      </div>
    </div>
  );
};

export default RouteDetailMasterAdd;