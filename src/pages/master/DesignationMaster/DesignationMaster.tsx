import * as React from "react";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import api from "../../../utils/Url";
import { useLocation } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { DataGrid, GridColDef, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import DeleteIcon from "@mui/icons-material/Delete";
import { getISTDate } from "../../../utils/Constant";
import CustomDataGrid from "../../../utils/CustomDatagrid";
import CustomLabel from "../../../CustomLable";
import ButtonWithLoader from "../../../utils/ButtonWithLoader";
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
import DataGrids from "../../../utils/Datagrids";
import UploadCSVButton from "../../../components/UI/UploadCSVButton";
import Papa from 'papaparse'

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function DesignationMaster() {
  const { i18n, t } = useTranslation();
  const { defaultValues, defaultValuestime } = getISTDate();

  const [columns, setColumns] = useState<any>([]);
  const [rows, setRows] = useState<any>([]);
  const [editId, setEditId] = useState<any>(-1);
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [permissionData, setPermissionData] = useState<MenuPermission>({
    isAdd: false,
    isEdit: false,
    isPrint: false,
    isDel: false,
  });
  // const [lang, setLang] = useState<Language>("en");

  useEffect(() => {
    // const dataString = localStorage.getItem("userdata");
    // if (dataString) {
    //   const data = JSON.parse(dataString);
    //   if (data && data.length > 0) {
    //     const userPermissionData = data[0]?.userPermission;
    //     if (userPermissionData && userPermissionData.length > 0) {
    //       const menudata = userPermissionData[0]?.parentMenu;
    //       for (let index = 0; index < menudata.length; index++) {
    //         const childMenudata = menudata[index]?.childMenu;
    //         const pathrow = childMenudata.find(
    //           (x: any) => x.path === location.pathname
    //         );
    //         console.log("data", pathrow);
    //         if (pathrow) {
    //           setPermissionData(pathrow);
    //           // getList();
    //         }
    //       }
    //     }
    //   }
    // }
    getList();
  }, []);
  // }, [isLoading]);

  //Upload CSV File
  const expectedHeaders = ['Designation Name', 'Designation Code']; // Define your expected headers

  const handleCSVUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    // initialization of files
    const file = event.target.files?.[0];
  
    // If file is not found
    if (!file) return;
  
    // Parse the file using Papa Parse
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results: Papa.ParseResult<any>) {
        // Validate headers
        const headers = Object.keys(results.data[0]);
        const isValid = validateHeaders(headers);
  
        if (!isValid) {
          toast.error("CSV Column do not match the downloaded format.");
          return;
        }
  
        // Proceed with uploading data if headers are valid
        uploadCSVData(results.data);
      },
    });
  };
  
  // Header validation function
  const validateHeaders = (headers: string[]) => {
    // Check if the headers match the expected headers
    return expectedHeaders.every(header => headers.includes(header));
  };
  
  // upload csv data
  const uploadCSVData = async (data: any[]) => {
    try {
      // Format data
      const formattedData = data.map(row => ({
        designationName: row['Designation Name'],
        designationCode: row['Designation Code'],
        createdBy: "", // or logged-in user
        updatedBy: "",
        createdOn: defaultValuestime,
        updatedOn: defaultValuestime,
      }));
  
      // Post the data to the API
      const response = await api.post("Designation/ImportDesignation", formattedData);
      
      // Data posted successfully
      if (response?.data?.isSuccess) {
        toast.success(response.data.mesg);
        getList();
      } else {
        toast.error(response.data.mesg);
      }
    } catch (err) {
      console.error("Upload failed", err);
      toast.error("Something went wrong while uploading CSV.");
    }
  };
  



  let delete_id = "";
  const accept = () => {
    const collectData = {
      designationId: delete_id,
    };
    console.log("collectData " + JSON.stringify(collectData));
    api
      .delete(`Designation/DeleteDesignationmaster`, { data: collectData })
      .then((response) => {
        if (response.data.isSuccess) {
          toast.success(response.data.mesg);
        } else {
          toast.error(response.data.mesg);
        }
        getList();
      });
  };
  const reject = () => {
    // toast.warn({summary: 'Rejected', detail: 'You have rejected', life: 3000 });
    toast.warn("Rejected: You have rejected", { autoClose: 3000 });
  };

  const handledeleteClick = (del_id: any) => {
    // console.log(del_id + " del_id ");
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

  const getList = () => {
    const collectData = {
      "designationId": -1
    };
    try {
      api
        .post(`Designation/GetDesignationmaster`, collectData)
        .then((res) => {
          console.log("result" + JSON.stringify(res.data.data));
          const data = res.data.data;
          const arr = data.map((item: any, index: any) => ({
            ...item,
            serialNo: index + 1,
            id: item.designationId,
          }));
          setRows(arr);
          setIsLoading(false);
          if (data.length > 0) {
            const columns: GridColDef[] = [
              {
                field: "actions",
                headerClassName: "MuiDataGrid-colCell",
                headerName: t("text.Action"),
                width: 150,

                renderCell: (params) => {
                  console.log("Is Edit Allowed:", permissionData?.isEdit);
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
                        onClick={() => routeChangeEdit(params.row)}
                      />
                      {/* ) : (
                         "" 
                      )}  */}
                      {/* {permissionData?.isDel ? ( */}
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
                      {/* ) : ( 
                          "" 
                        )}  */}
                    </Stack>,
                  ];
                },
              },

              {
                field: "serialNo",
                headerName: t("text.SrNo"),
                flex: 1,
                headerClassName: "MuiDataGrid-colCell",
              },
              {
                field: "designationName",
                headerName: t("text.DesignationName"),
                flex: 1,
                headerClassName: "MuiDataGrid-colCell",
              },
              {
                field: "designationCode",
                headerName: t("text.DesignationCode"),
                flex: 1,
                headerClassName: "MuiDataGrid-colCell",
              },
            ];
            setColumns(columns as any);
          }
        });
      // setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      // setIsLoading(false);
    }
  };
  const validationSchema = Yup.object({
    designationName: Yup.string().test(
      "required",
      t("text.reqdesignname"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),
  });
  const [toaster, setToaster] = useState(false);
  const formik = useFormik({
    initialValues: {

      "designationId": -1,
      "designationName": "",
      "designationCode": "",
      "createdBy": "string",
      "updatedBy": "string",
      "createdOn": defaultValuestime,
      "updatedOn": defaultValuestime
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      values.designationId = editId;

      const response = await api.post(
        `Designation/AddUpdateDesignationmaster`,
        values
      );
      if (response.data.isSuccess) {
        setToaster(false);
        toast.success(response.data.mesg);
        formik.resetForm();
        getList();
        setEditId("-1");
      } else {
        setToaster(true);
        toast.error(response.data.mesg);
      }

    },
  });

  const requiredFields = ["designationName"];


  const routeChangeEdit = (row: any) => {
    formik.setFieldValue("designationName", row.designationName);
    formik.setFieldValue("designationCode", row.designationCode);
    setEditId(row.id);
  };

  const handleSubmitWrapper = async () => {
    await formik.handleSubmit();
  };

  const handleConversionChange = (params: any, text: string) => {
    formik.setFieldValue(params, text);
  };


  return (
    <Container>
      <Grid item lg={6} sm={6} xs={12} sx={{ marginTop: "3vh" }}>
        <Card
          style={{
            width: "100%",
            height: "50%",
            backgroundColor: "#E9FDEE",
            border: ".5px solid #2B4593 ",
            marginTop: "5px",
          }}
        >
          <Paper
            sx={{
              width: "100%",
              overflow: "hidden",

            }}
            style={{ padding: "10px" }}
          >
            <ConfirmDialog />

            <Grid item xs={12} container spacing={2}>
              <Grid item lg={10} md={10} xs={12}>
                <Typography
                  gutterBottom
                  variant="h5"
                  component="div"
                  sx={{ padding: "20px" }}
                  align="left"
                >
                  {t("text.DesignationMaster")}
                </Typography>
              </Grid>

              <Grid item lg={2} md={2} xs={12} marginTop={2}>
                <select
                  className="language-dropdown"
                // value={lang}
                // onChange={(e) => setLang(e.target.value as Language)}
                >
                  {Languages.map((l) => (
                    <option key={l.value} value={l.value}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </Grid>
            </Grid>

            <Divider />

            <Box height={10} />

            <form onSubmit={formik.handleSubmit}>
              <Grid item xs={12} container spacing={2}>
                <Grid item xs={5}>
                  <TranslateTextField
                    size="small"
                    label={t("text.enterDesName")}
                    value={formik.values.designationName}
                    onChangeText={(text: string) => handleConversionChange('designationName', text)}
                    InputLabelProps={{
                      shrink: !!formik.values.designationName || undefined, // floats only if there's text
                    }}
                    required={true}
                    lang={"lang"}a
                    error = {formik.touched.designationName && Boolean(formik.errors.designationName)}
                    helperText = {formik.touched.designationName && formik.errors.designationName}
                  />
                  
                </Grid>


                <Grid item xs={5}>
                  <TextField
                    id="designationCode"
                    name="designationCode"
                    label={<CustomLabel text={t("text.entershortCode")} />}
                    value={formik.values.designationName ? formik.values.designationCode : ""}
                    disabled={!formik.values.designationName}
                    placeholder={t("text.entershortCode")}
                    size="small"
                    fullWidth
                    style={{ backgroundColor: "white" }}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.designationCode && Boolean(formik.errors.designationCode)}
                    helperText = {formik.touched.designationCode && formik.errors.designationCode}
                  />
                </Grid>
                <Grid item xs={2} sx={{ m: -1 }}>
                  {editId === -1 && (
                    //{editId === -1 && permissionData?.isAdd && (
                    <ButtonWithLoader
                      buttonText={t("text.save")}
                      onClickHandler={handleSubmitWrapper}
                      fullWidth={true}
                      disabled={!formik.values.designationCode}
                    // sx={{
                    //   opacity: !formik.values.designationCode ? 0.5 : 1,
                    //   cursor: !formik.values.designationCode ? "not-allowed" : "pointer",
                    // }}

                    />
                  )}

                  {editId !== -1 && (
                    <ButtonWithLoader
                      buttonText={t("text.update")}
                      onClickHandler={handleSubmitWrapper}
                      fullWidth={true}

                    />
                  )}
                </Grid>
              </Grid>
            </form>

            <Grid item xs={12} md={4}>
              <UploadCSVButton onUpload={handleCSVUpload} />
            </Grid>


            {/* </Grid> */}
            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 1 }}
            ></Typography>
            {/* </Stack> */}
            {isLoading ? (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <CircularProgress />
              </div>
            ) : (
              <DataGrids
                isLoading={isLoading}
                rows={rows}
                columns={columns}
                pageSizeOptions={[5, 10, 25, 50, 100]}
                initialPageSize={5}
              />
            )}
          </Paper>
        </Card>
      </Grid>
      <ToastApp />
    </Container>
  );
}
