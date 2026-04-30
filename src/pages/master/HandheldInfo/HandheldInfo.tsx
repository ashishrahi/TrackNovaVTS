import * as React from "react";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import SearchIcon from "@mui/icons-material/Search";
import Swal from "sweetalert2";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import PrintIcon from "@mui/icons-material/Print";import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import {
  DataGrid,
  GridColDef,
  GridToolbar,
} from "@mui/x-data-grid";
import Switch from "@mui/material/Switch";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import api from "../../../utils/Url";
import DataGrids from "../../../utils/Datagrids";
import dayjs from "dayjs";
import { getISTDate } from "../../../utils/Constant";
import { useFormik } from "formik";
import CustomLabel from "../../../CustomLable";
import TranslateTextField from "../../../TranslateTextField";
import { Language } from "react-transliterate";
import * as Yup from "yup";

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function HandheldInfo() {
  const [item, setItem] = useState([]);
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  let navigate = useNavigate();
  const { t } = useTranslation();
  const { defaultValuestime } = getISTDate();
  const [toaster, setToaster] = useState(false);
  const [lang, setLang] = useState<Language>("en");


  useEffect(() => {
    fetchHandheldData();
  }, [isLoading])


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
      "css": "string",
      "id": 0,
      "handheldName": "",
      "handheldCode": "",
      "createdBy": "",
      "updatedBy": "",
      "createdOn": defaultValuestime,
      "updatedOn": defaultValuestime
    },

    validationSchema: Yup.object({
      handheldName: Yup.string()
        .required("Device Name is required"),
        handheldCode: Yup.string()
        .required("Device Code is required"),

    }),

    onSubmit: async (values) => {
      const response = await api.post(`HandheldMaster/AddUpdateHandheldMaster`, values);
      if (response.data.status === 1) {
        formik.setFieldValue("handheldName", "");
        formik.setFieldValue("handheldCode", "");
        setToaster(false);
        toast.success(response.data.message);
      } else {
        setToaster(true);
        toast.error(response.data.message);
      }
      fetchHandheldData();
    }
  });

  const handleEdit = (row: any) => {
    console.log(row);
    formik.setFieldValue("id", row.id);
    formik.setFieldValue("handheldName", row.handheldName);
    formik.setFieldValue("handheldCode", row.handheldCode);
  }


  let delete_id = "";
  const accept = () => {
    const collectData = {
      "activeClass": "",
      "all": true,
      "showExisting": true,
      "isSuccess": true,
      "message": "",
      "srno": 0,
      "eScarp": true,
      "eScarpPrevValue": "",
      "css": "",
      "id": delete_id,
      "handheldName": "",
      "handheldCode": "",
      "createdBy": "",
      "updatedBy": "",
      "createdOn": "2024-11-08T13:11:57.993Z",
      "updatedOn": "2024-11-08T13:11:57.993Z"
    }
    console.log("collectData " + JSON.stringify(collectData));
    api
      .post(`HandheldMaster/DeleteHandheldMaster`, collectData)
      .then((response) => {
        if (response.data.isSuccess) {
          toast.success(response.data.message);
        } else {
          toast.success(response.data.message);
        }
        fetchHandheldData();
      });
  };
  const reject = () => {
    toast.warn("Rejected: You have rejected", { autoClose: 3000 });
  };

  const handledeleteClick = (del_id: any) => {
    console.log(del_id + " del_id ");
    delete_id = del_id;
    confirmDialog({
      message: "Do you want to delete this record ?",
      header: "Delete Confirmation",
      icon: "pi pi-info-circle",
      acceptClassName: "p=-button-danger",
      accept,
      reject,
    });
  };


  const fetchHandheldData = async () => {
    try {
      const collectData = {
        "orderby": "",
        "pageNo": 0,
        "pageSize": 0,
        "intnotnullvalue1": 0,
        "userId": "",
        "str1": "",
        "str2": "",
        "str3": "",
        "str4": "",
        "str5": "",
        "intvalue1": 0,
        "intvalue2": 0,
        "intvalue3": 0,
        "intvalue4": 0,
        "intnotnullvalue2": 0,
        "intnotnullvalue3": 0,
        "date1": "2024-11-08T09:44:03.062Z",
        "date2": "2024-11-08T09:44:03.062Z",
        "date3": "2024-11-08T09:44:03.062Z",
        "date4": "2024-11-08T09:44:03.062Z",
        "dec1": 0,
        "dec2": 0,
        "dec3": 0,
        "dec4": 0,
        "flag": true,
        "data": "",
        "success": true,
        "error": "",
        "selectPerindex": 0,
        "show": true
      };
      const response = await api.post(`HandheldMaster/GetHandheldMaster`, collectData);
      const data = response.data.data;
      console.log("🚀 ~ fetchHandheldData ~ response.data.data:", response.data.data)
      const handHeldIds = data.map((device: any, index: any) => ({
        ...device,
        serialNo: index + 1,
        id: device.id,
      }));
      setItem(handHeldIds);
      setIsLoading(false);

      if (data.length > 0) {
        const columns: GridColDef[] = [
          {
            field: "actions",
            headerClassName: "MuiDataGrid-colCell",
            headerName: t("text.Action"),
            width: 150,

            renderCell: (params) => {
              return [
                <Stack
                  spacing={1}
                  direction="row"
                  sx={{ alignItems: "center", marginTop: "5px" }}
                >
                  {/* {permissionData?.isEdit ? ( */}
                  <EditIcon
                    style={{
                      fontSize: "20px",
                      color: "blue",
                      cursor: "pointer",
                    }}
                    className="cursor-pointer"
                    onClick={() => handleEdit(params.row)}
                  />
                  <DeleteIcon
                    style={{
                      fontSize: "20px",
                      color: "red",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      handledeleteClick(params.row.id);
                    }}
                  />
                </Stack>,
              ];
            },
          },

          // {
          //   field: "srno",
          //   headerName: t("text.SrNo"),
          //   flex: 1,
          //   headerClassName: "MuiDataGrid-colCell",
          // },
          {
            field: "handheldName",
            headerName: t("text.HandheldDeviceName"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "handheldCode",
            headerName: t("text.HandheldDeviceCode"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },

        ];
        setColumns(columns as any);
      }

    } catch (error) {
      console.error("Error fetching data:", error);
      // setLoading(false);
    }
  };

  const adjustedColumns = columns.map((column: any) => ({
    ...column,
  }));


  return (
    <>
      <Card
        style={{
          width: "100%",
          // height: "100%",
          backgroundColor: "#E9FDEE",
          border: ".5px solid #FF7722 ",
          marginTop: "3vh"
        }}
      >
        <Paper
          sx={{
            width: "100%",
            overflow: "hidden",
            "& .MuiDataGrid-colCell": {
              backgroundColor: `var(--grid-headerBackground)`,
              color: `var(--grid-headerColor)`,
              fontSize: 17,
              fontWeight: 900
            },
          }}
          style={{ padding: "10px", }}
        >
          <ConfirmDialog />

          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{ padding: "20px" }}
            align="left"
          >
            {t("text.HandheldInfo")}
          </Typography>
          <Divider />

          <Box height={10} />

          <form onSubmit={formik.handleSubmit}>
            {toaster === false ? "" : <ToastApp />}
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={12} sm={6} lg={6}>
                <TranslateTextField
                  label={t("text.EnterDeviceName")}
                  value={formik.values.handheldName}
                  onChangeText={(text: string) => formik.setFieldValue("handheldName", text)}
                  required={true}
                  lang={lang}
                />
                {formik.touched.handheldName && formik.errors.handheldName ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.handheldName}
                  </div>
                ) : null}
              </Grid>

              <Grid item xs={12} sm={6} lg={6}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.EnterDeviceCode")}
                      required={true}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="handheldCode"
                  id="handheldCode"
                  value={formik.values.handheldCode}
                  placeholder={t("text.EnterDeviceCode")}
                  onChange={formik.handleChange}
                />
                {formik.touched.handheldCode && formik.errors.handheldCode ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.handheldCode}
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


          <DataGrids
            isLoading={isLoading}
            rows={item}
            columns={adjustedColumns}
            pageSizeOptions={[5, 10, 25, 50, 100]}
            initialPageSize={5}
          />
        </Paper>
      </Card>
      <ToastApp />

    </>
  );
}

