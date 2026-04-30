import * as React from "react";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import DownloadIcon from '@mui/icons-material/Download';
import CircularProgress from '@mui/material/CircularProgress';
import VisibilityIcon from '@mui/icons-material/Visibility';

import {
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  Stack,
  TextField,
  Tooltip,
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
import HOST_URL from '../../../utils/Url';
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
import api from "../../../utils/Url";
import { getApiErrorMessage } from "../../../api/errorMessage";
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import DataGrids from "../../../utils/Datagrids";
import dayjs from "dayjs";
import { getISTDate } from "../../../utils/Constant";
import UploadCSVButton from "../../../components/UI/UploadCSVButton";
import Papa from 'papaparse'
import { Cancel, CheckCircle } from "@mui/icons-material";
import moment from "moment";


interface MenuPermission {

  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;

}

export default function Empmaster() {
  const [item, setItem] = useState([]);
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lang, setLang] = useState<Language>("en");
  const { defaultValues } = getISTDate();
  let navigate = useNavigate();
  const { t } = useTranslation();
  const { defaultValuestime } = getISTDate();
  const [downloading, setDownloading] = useState(false);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [designations, setDesignations] = useState([])
  const [departments, setDepartments] = useState([])

  console.log('states:', states)




  useEffect(() => {
    fetchDataForCSV()
    fetchZonesData();

  }, [isLoading, status]);

  const fetchDataForCSV = async () => {
    try {

      // Country
      const countryRes = await api.post("/Country/GetCountryMaster", { "countryId": -1 });

      // State
      const stateRes = await api.post("/State/GetStateMaster", {
        stateId: -1,
        countryId: -1,
      });
      // City 
      const cityRes = await api.post("/M10_District/GetDistrictMaster", {

        cityId: -1,
        stateId: -1,
      });

      // Designation
      const desigRes = await api.post("/Designation/GetDesignationmaster", {
        "designationId": -1
      })
      // Department
      const departRes = await api.post("/Department/GetDepartmentmaster", {
        "departmentId": -1,
        "departmentName": ""
      })

      setCountries(countryRes?.data?.data || []);
      setStates(stateRes.data?.data || []);
      setCities(cityRes.data?.data || [])
      setDesignations(desigRes?.data?.data || [])
      setDepartments(departRes?.data?.data || [])
    } catch (err) {
      console.error("Failed to fetch country/state data", err);
    }
  };

  // downloadCsv
  const handleDownloadTemplate = async () => {
    try {
      setDownloading(true);

      const collectData = { pageNo: 0, pageSize: 0 };
      const response = await api.post(`Employee/GetEmployee`, collectData);
      const employees = response?.data?.data;

      if (!Array.isArray(employees) || employees.length === 0) {
        throw new Error("No employee data available.");
      }

      const excludedHeaders = ["_id", "empid", "userId", "roleId", "imageFile", "signatureFile"];

      const headerNameMap: Record<string, string> = {
        empCountryID: "Country",
        empStateId: "State",
        empCityId: "City",
        empDesignationId: "Designation",
        empDeptId: "Department",
      };

      const filteredHeaders = Object.keys(employees[0]).filter(
        (key) => !excludedHeaders.includes(key)
      );

      // Map keys to readable header names
      const csvHeaders = filteredHeaders.map((key) => headerNameMap[key] || key);

      const rows = employees.map((emp) =>
        filteredHeaders.map((header) => {
          if (header === "empCountryID") {
            const country = countries.find((c) => c.countryId === emp.empCountryID);
            return `"${country?.countryName || ""}"`;
          }
          if (header === "empStateId") {
            const state = states.find((s) => s.stateId === emp.empStateId);
            return `"${state?.stateName || ""}"`;
          }
          if (header === "empCityId") {
            const city = cities.find((c) => c.cityId === emp.empCityId);
            return `"${city?.cityName || ""}"`;
          }
          if (header === "empDesignationId") {
            const designation = designations.find((d) => d.designationId === emp.empDesignationId);
            return `"${designation?.designationName || ""}"`;
          }
          if (header === "empAddharNo") {
            return `"'\t${emp[header] ?? ""}"`; // Ensures it's treated as string in Excel
          }
          if (header === "empDob" || header === "empJoiningDate" || header === "empretirementDate") {
            return `"${emp[header] ? new Date(emp[header]).toLocaleDateString() : ""}"`; // Format date if not null
          }

          if (header === "empDeptId") {
            const department = departments.find((d) => d.departmentId === emp.empDeptId);
            return `"${department?.departmentName || ""}"`;
          }

          return `"${emp[header] ?? ""}"`;
        }).join(",")
      );

      const csvContent = [csvHeaders.join(","), ...rows].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "EmployeeData.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("📄 CSV file has been downloaded");
    } catch (error) {
      console.error("Failed to download template:", error);
      toast.error("Failed to download the CSV file.");
    } finally {
      setDownloading(false);
    }
  };
  //Upload CSV File
  const handleCSVUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    // initialization of files

    const file = event.target.files?.[0];

    // If files is not found
    if (!file) return;

    //file pass as parameter in Papa parse library
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false,

      complete: function (results: Papa.ParseResult<any>) {
        uploadCSVData(results.data);
      },
    });
  };

  // upload csv file
  const uploadCSVData = async (data: any[]) => {
    try {
      const formattedData = data.map(row => ({
        empName: row["empName"],
        empCode: row["empCode"],
        empFatherName: row["empFatherName"],
        empMotherName: row["empMotherName"],
        empMobileNo: row["empMobileNo"],
        empEmail: row["empEmail"],
        empPanNumber: row["empPanNumber"],
        empPerAddress: row["empPerAddress"],
        empLocalAddress: row["empLocalAddress"],
        empspauseName: "",
        empStatus: row["empStatus"],
        empAddharNo: row["empAddharNo"],
        empDob: parseDate(row["empDob"]),
        empJoiningDate: parseDate(row["empJoiningDate"]),
        empretirementDate: parseDate(row["empretirementDate"]),
        empDesignation: row["Designation"],
        empDepartment: row["Department"],
        empState: row["State"],
        empCountry: row["Country"],
        empCity: row["City"],
        empPincode: row["empPincode"],
        createdBy: "",
        updatedBy: "",
        createdOn: defaultValues,
        updatedOn: defaultValues,
        empImageFile: "",
        empSignatureFile: "",
        empDlno: row["dlno"],
        empGender: row["gender"],
        srno: 0,
      }));

      console.log('formattedData:', formattedData);
      const response = await api.post("Employee/ImportEmployee", formattedData);
      if (response?.data?.status === 1) {
        toast.success(response?.data?.message);
        fetchZonesData();
      }
    } catch (error: any) {
      toast.error(getApiErrorMessage(error, "Import failed"));
    }
  };

  // Utility: Convert DD-MM-YYYY to JS Date
  const parseDate = (value: string) => {
    const date = moment(value, ["DD-MM-YYYY", "YYYY-MM-DD"], true);
    return date.isValid() ? date.toDate() : null;
  };

  // Change Status of active and inactive
  const handleStatusChange = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "Active" ? "Inactive" : "Active";

    try {
      const response = await api.post("Employee/Empstatus", {
        id,
        status: newStatus,
      });


      if (response.data.status === 1) {
        toast.success(response.data.message);
        fetchZonesData();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Status update failed:", error);

    }
  };


  const routeChangeEdit = (row: any) => {
    console.log("row " + row);

    let path = `/employeeinfo/editempmaster`;
    navigate(path, {
      state: row,
    });
  };

  const routeChangeAdd = () => {
    let path = `/employeeinfo/creatempmaster`;
    navigate(path);
  };

  let delete_id = "";

  const accept = () => {
    const collectData = {
      empid: delete_id,
      "userId": ""

    };
    // console.log("collectData " + JSON.stringify(collectData));
    api
      .post(`Employee/DeleteEmployee`, collectData)
      .then((response) => {
        if (response.data.status === 1) {
          toast.success(response.data.message);
        } else {
          toast.error(response.data.message);
        }
        fetchZonesData();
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


  const fetchZonesData = async () => {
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
        "date1": defaultValues,
        "date2": defaultValues,
        "date3": defaultValues,
        "date4": defaultValues,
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
      const response = await api.post(
        `Employee/GetEmployee`,
        collectData
      );
      const data = response.data.data;
      console.log("Data:", data)
      const IndentWithIds = data.map((Item: any, index: any) => ({
        ...Item,
        serialNo: index + 1,
        id: Item.empid,
      }));
      setItem(IndentWithIds);
      setIsLoading(false);

      if (data.length > 0) {
        const columns: GridColDef[] = [

          {
            field: "serialNo",
            headerName: t("text.SrNo"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },

          {
            field: "imageFile",
            headerName: "Avatar",
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Avatar
                alt={params.row.name || "Avatar"}
                src={`data:image/jpeg;base64,${params.row.imageFile}`}
                sx={{ width: 32, height: 32 }}
              />
            ),
          },

          {
            field: "empName",
            headerName: t("text.Empname"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          // {
          //   field: "departmentName",
          //   headerName: t("text.Department"),
          //   flex: 1,
          //   headerClassName: "MuiDataGrid-colCell",
          // },
          // {
          //   field: "designationName",
          //   headerName: t("text.Designation"),
          //   flex: 1,
          //   headerClassName: "MuiDataGrid-colCell",
          // },
          {
            field: "empCode",
            headerName: t("text.Code"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "empMobileNo",
            headerName: t("text.Mobileno"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "empPerAddress",
            headerName: t("text.Address"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "empStatus",
            headerName: t("text.empStatus"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
            renderCell: (params) => {
              const status = params.value;
              const label = status === "Active" ? "Active" : "Sleep";
              const color = status === "Active" ? "success" : "default"; 
              const chipStyle = {
                cursor: "pointer",
              };

              return (
                <Chip
                  label={label}
                  color={color}
                  size="small"
                  onClick={() => handleStatusChange(params.row.id, status)}
                  sx={chipStyle}
                />
              );
            },
          }
          ,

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
                  <VisibilityIcon
                    style={{
                      fontSize: "20px",
                      color: "green",
                      cursor: "pointer",
                    }}
                    onClick={() => routeChangeEdit({ ...params.row, isViewModal: true })}
                  />
                  <EditIcon
                    style={{
                      fontSize: "20px",
                      color: "blue",
                      cursor: "pointer",
                    }}
                    className="cursor-pointer"
                    onClick={() => routeChangeEdit(params.row)}
                  />
                  {/* ) : ( */}
                  {/* "" */}
                  {/* )} */}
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
                </Stack>,
              ];
            },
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
    <Container>
      <Card
        style={{
          width: "100%",
          // height: "100%",
          backgroundColor: "#E9FDEE",
          border: ".5px solid #FF7722 ",
          marginTop: "7vh"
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
          <Grid item xs={12} container spacing={1}>
            <Grid item lg={10} md={10} xs={12}>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                sx={{ padding: "20px" }}
                align="left"
              >
                {t("text.Employee")}
              </Typography>
            </Grid>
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

          <Divider />

          <Box height={10} />

          <Stack direction="row" spacing={2} classes="my-2 mb-2">
            {/* {permissionData?.isAdd == true && ( */}
            <Button
              onClick={routeChangeAdd}
              variant="contained"
              endIcon={<AddCircleIcon />}
              size="large"
              style={{ backgroundColor: `var(--header-background)` }}
            >
              {t("text.add")}
            </Button>
            {/* ) } */}

          </Stack>
          {/* Upload Button */}
          <Grid item xs={12} md={4}>
            <UploadCSVButton onUpload={handleCSVUpload} />
          </Grid>
          {/*  */}
          <Box height={10} />

          <Grid item xs={12} md={4}>
            <Button
              variant="outlined"
              onClick={handleDownloadTemplate}
              startIcon={downloading ? <CircularProgress size={18} /> : <DownloadIcon />}
              disabled={downloading}
            >
              {downloading ? "Downloading..." : "CSV Template"}
            </Button>
          </Grid>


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

    </Container>
  );
}
