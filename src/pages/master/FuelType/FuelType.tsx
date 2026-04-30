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
import UploadCSVButton from "../../../components/UI/UploadCSVButton";
import { getISTDate } from "../../../utils/Constant";
import Papa from 'papaparse'

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function FuelType() {
  const [item, setItem] = useState([]);
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  let navigate = useNavigate();
  const { defaultValuestime } = getISTDate();
  const { t } = useTranslation();
  useEffect(() => {
    fetchfuelData();
  }, [isLoading]);
  const routeChangeEdit = (row: any) => {
    // console.log("row " + row);
    let path = `/Admin/masters/FuelTypeEdit`;
    navigate(path, {
      state: row,
    });
  };
  const routeChangeAdd = () => {
    let path = `/Admin/masters/FuelTypeAdd`;
    navigate(path);
  };


  let delete_id = "";
  const accept = () => {
    console.log('heelo')
    const collectData = {
      fuelTypeId: delete_id
    };
    // console.log("collectData " + JSON.stringify(collectData));
    api
      .delete(`FuelType/DeleteFuelType`, {
        // headers: {
        //   'Content-Type': 'application/json',
        //   fuelTypeId: delete_id,
        // },
        data: {
          fuelTypeId: delete_id,
        }
      })
      .then((response) => {
        if (response?.data?.isSuccess) {
          toast.success(response?.data?.msg);
        } else {
          toast.error(response?.data?.msg);
        }
        fetchfuelData();
      });
  };
  const reject = () => {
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
    complete: function (results: Papa.ParseResult<any>) {
      uploadCSVData(results.data);
    },
  });
};
const uploadCSVData = async (data: any[]) => {
  try {
    // updated values of Data
    const formattedData = data.map(row => ({
      fueltypeName: row['Fuel Type Name'],
      fuelCode: row['Fuel Code'],
      fuelShortname: row['Fuel ShortName'],
      createdBy: "", // or logged-in user
      updatedBy: "",
      createdOn: defaultValuestime,
      updatedOn: defaultValuestime,
    }));
    console.log('formattedData:',formattedData)
    // Post updated Data to 
    const response = await api.post("FuelType/ImportFuelType", formattedData);
    // Data posted successfully
    if (response?.data?.isSuccess) {
    // response message
      toast.success(response.data.mesg);
      fetchfuelData();
    } else {
      toast.error(response.data.mesg);
    }
  } catch (err) {
    console.error("Upload failed", err);
    toast.error("Something went wrong while uploading CSV.");
  }
};


  const fetchfuelData = async () => {
    try {
      const collectData = {
        "fuelTypeId": -1,
        "fuelTypename": ""
      };
      const response = await api.post(`FuelType/GetFuelType`, collectData);
      const data = response?.data?.data;
      // console.log("🚀 ~ fetchfuelData ~ response.data.data:", response.data.data)
      const fuelWithIds = data.map((fuel: any, index: any) => ({
        ...fuel,
        serialNo: index + 1,
        id: fuel.fuelTypeId,
      }));
      setItem(fuelWithIds);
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
                    onClick={() => routeChangeEdit(params.row)}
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
            field: "fuelTypename",
            headerName: t("text.FuelTypeNames"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "fuelCode",
            headerName: t("text.FuelCodes"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "shortName",
            headerName: t("text.FuelShortNames"),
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
    <Container>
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
            {t("text.FuelTypes")}
          </Typography>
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
          <Grid item xs={12} md={4}>
          <UploadCSVButton onUpload={handleCSVUpload} />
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
