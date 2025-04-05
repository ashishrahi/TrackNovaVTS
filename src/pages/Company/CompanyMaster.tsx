import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../ToastApp";
import VisibilityIcon from '@mui/icons-material/Visibility';
import {
  GridColDef,
} from "@mui/x-data-grid";
import api from "../../utils/Url";
import Languages from "../../Languages";
import { Language } from "react-transliterate";
import DataGrids from "../../utils/Datagrids";
import { getISTDate } from "../../utils/Constant";
import { useDispatch } from "react-redux";
import { addCompanies } from "../../redux/features/companySlice";
import { addAuthData } from "../../redux/features/authSlice";

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function CompanyMaster() {
  const [item, setItem] = useState([]);
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lang, setLang] = useState<Language>("en");
  const { defaultValues } = getISTDate();
  let navigate = useNavigate();
  const dispatch = useDispatch();

  const { t } = useTranslation();

  useEffect(() => {
    fetchCompanyData();
  }, []);


  const routeChangeEdit = (row: any) => {

    let path = `/company/edit`;
    navigate(path, {
      state: row,
    });
  };

  const routeChangeView = (row: any) => {
    console.log("row " + row);

    let path = `/company/view`;
    navigate(path, {
      state: row,
    });
  };

  const routeChangeAdd = () => {
    let path = "/company/create";
    navigate(path);
  };

  let delete_id = "";


  // Delete Employee
  const accept = () => {
    const collectData = {
      empid: delete_id,
      "userId": ""

    };
    api
      .post(`Employee/DeleteEmployee`, collectData)
      .then((response) => {
        if (response.data.status === 1) {
          toast.success(response.data.message);
        } else {
          toast.error(response.data.message);
        }
        fetchCompanyData();
      });
  };

  // Reject Employee
  const reject = () => {
    // toast.warn({summary: 'Rejected', detail: 'You have rejected', life: 3000 });
    toast.warn("Rejected: You have rejected", { autoClose: 3000 });
  };

  const handledeleteClick = (del_id: any) => {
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

  const fetchCompanyData = async () => {
    try {
      setIsLoading(true);;
      const response = await api.get(
        "/v2/company",
      );
      const company = response?.data?.data;
      const IndentWithIds = company.map((Item: any, index: any) => ({
        ...Item,
        serialNo: index + 1,
        id: Item._id,
      }));
      setItem(IndentWithIds);

      dispatch(addCompanies(IndentWithIds));
      if (company.length > 0) {
        const columns: GridColDef[] = [


          {
            field: "serialNo",
            headerName: t("text.SrNo"),
            width: 70,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "companyName",
            headerName: t("text.companyName"),
            width: 190,
            headerClassName: "MuiDataGrid-colCell",
            renderCell: (params) => (
              <span
                style={{ cursor: "pointer", color: "blue", fontWeight: "500", textDecoration: "underline" }} // Indicates clickability
                onClick={() => {
                  handleCompanyNameClick(params.row.database?.dbName, params.row?._id, params.row?.admin?.name);
                }}
              >
                {params.value}
              </span>
            ),
          },
          {
            field: "industryType",
            headerName: t("text.industryType"),
            width: 150,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "companyPhone",
            headerName: t("text.companyPhone"),
            width: 150,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "companyAddress",
            headerName: t("text.companyAddress"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "fromDate",
            headerName: t("text.startSubscription"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "toDate",
            headerName: t("text.endSubscription"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "actions",
            headerClassName: "MuiDataGrid-colCell",
            headerName: t("text.Action"),
            width: 150,

            renderCell: (params) => {
              console.log("params", params)
              return [
                <Stack
                  spacing={1}
                  direction="row"
                  sx={{ alignItems: "center", marginTop: "5px" }}
                >
                  {/* For Edit Company */}
                  <EditIcon
                    style={{
                      fontSize: "20px",
                      color: "blue",
                      cursor: "pointer",
                    }}
                    className="cursor-pointer"
                    onClick={() => routeChangeEdit(params.row._id)}
                  />

                  {/* Only for viewing company */}
                  <VisibilityIcon

                    sx={{
                      fontSize: "20px",
                      color: "primary",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      routeChangeView(params.row.id);
                    }}
                  />
                  {/* For deleting company */}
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
      setIsLoading(false);


    } catch (error) {
      setIsLoading(false);

      console.error("Error fetching data:", error);
      // setLoading(false);
    }
  };


  async function handleCompanyNameClick(dbName: string, ownerId:string, adminName:string) {
    const values = {
      dbName: dbName,
      ownerId: ownerId,
      adminName: adminName,
    }
    console.log(values);
    
    const response:any = await api.post("/v2/company/switchCompany", values);
   
    if (response.status === 200) {
      const userData:any = {
        username: response?.data?.data?.username,
        password: "dummy",
        // dbName: response?.data?.data?.dbName,
      }
      const loginResponse = await api.post("/auth/login", userData);

      localStorage.setItem("loginSuccessStatus", "true");
      localStorage.setItem("isLoggedIn", "true");
      dispatch(addAuthData(loginResponse?.data?.data));

      // Handle "Remember Me"
      // if (values.rememberMe) {
      //   localStorage.setItem("rememberedUsername", values.username);
      // } else {
      //   localStorage.removeItem("rememberedUsername");
      // }

      // Navigate and reset
      navigate("/home");
    }
  }

  const adjustedColumns = columns.map((column: any) => ({
    ...column,
  }));


  return (
    <div className="wrapper">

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
                sx={{ marginLeft: "10px", paddingY: "20px" }}
                align="left"
              >
                {t("text.companyList")}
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

          <Stack direction="row" classes="my-2 mb-2" sx={{
            marginLeft: "10px",
          }}>
            {/* {permissionData?.isAdd == true && ( */}
            <Button
              onClick={routeChangeAdd}
              variant="contained"
              endIcon={<AddCircleIcon />}
              size="large"
            // style={{ backgroundColor: `var(--header-background)` }}
            >
              {t("text.addCompany")}
              {/* Add Company */}
            </Button>
            {/* ) } */}

          </Stack>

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

    </div>
  );
}
