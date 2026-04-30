import * as React from "react";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Divider,
  Stack,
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
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
import {
  GridColDef,
} from "@mui/x-data-grid";
import DataGrids from "../../../utils/Datagrids";
import api from "../../../utils/Url";
import UploadCSVButton from "../../../components/UI/UploadCSVButton";
import { getISTDate } from "../../../utils/Constant";
import Papa from 'papaparse'

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}
export default function BrandMaster() {
  const [item, setItem] = useState([]);
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  let navigate = useNavigate();
  const { defaultValuestime } = getISTDate();
  const { t } = useTranslation();
  useEffect(() => {
    fetchbrandData();

  }, [isLoading]);
  const routeChangeEdit = (row: any) => {
    // console.log("row " + row);

    let path = `/Admin/masters/BrandMasterEdit`;
    navigate(path, {
      state: row,
    });
  };
  const routeChangeAdd = () => {
    let path = `/Admin/masters/BrandMasterAdd`;
    navigate(path);
  };
  let delete_id = "";
  const accept = () => {
    const collectData = {
      brandId: delete_id
    };
    // console.log("collectData " + JSON.stringify(collectData));
    api
      .delete(`Brand/DeleteBrand`, {
        headers: {
          'Content-Type': 'application/json',
          brandId: delete_id,
        },
        data: {
          brandId: delete_id,
        }
      })
      .then((response) => {
        if (response.data.isSuccess) {
          toast.success(response.data.msg);
        } else {
          toast.error(response.data.msg);
        }
        fetchbrandData();
      });
  };
  const reject = () => {
    toast.warn("Rejected: You have rejected", { autoClose: 3000 });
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

// upload csv file
const uploadCSVData = async (data: any[]) => {
  try {
    // updated values of Data
    const formattedData = data.map(row => ({
      brandName: row['Brand Name'],
      brandCode: row['Brand Code'],
      brandShortname: row['Short Name'],
      createdBy: "", // or logged-in user
      updatedBy: "",
      createdOn: defaultValuestime,
      updatedOn: defaultValuestime,
    }));
    console.log('formattedData:',formattedData)
    // Post updated Data to 
    const response = await api.post("Brand/ImportBrands", formattedData);
    // Data posted successfully
    if (response?.data?.isSuccess) {
    // response message
      toast.success(response.data.mesg);
      fetchbrandData();
    } else {
      toast.error(response.data.mesg);
    }
  } catch (err) {
    console.error("Upload failed", err);
    toast.error("Something went wrong while uploading CSV.");
  }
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
  const fetchbrandData = async () => {
    try {
      const collectData = {
        "brandId": -1,
        "brandname": "",
        "brandshortname": "",
        "brandCode": "",
        "createdBy": ""
      };
      const response = await api.post(`Brand/GetBrand`, collectData);
      const data = response?.data?.data;
      // console.log("🚀 ~ fetchbrandData ~ response.data.data:", response.data.data)
      const brandWithIds = data.map((brand: any, index: any) => ({
        ...brand,
        serialNo: index + 1,
        id: brand.brandId,
      }));
      setItem(brandWithIds);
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
          {
            field: "brandname",
            headerName: t("text.BrandNames"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "brandCode",
            headerName: t("text.BrandCodes"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "brandshortname",
            headerName: t("text.BrandShortNames"),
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
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{ padding: "20px" }}
            align="left"
          >
            {t("text.BrandMaster")}
          </Typography>
          <Divider />
          <Box height={10} />
          <Stack direction="row" spacing={2} classes="my-2 mb-2">
            <Button
              onClick={routeChangeAdd}
              variant="contained"
              endIcon={<AddCircleIcon />}
              size="large"
              style={{ backgroundColor: `var(--header-background)` }}
            >
              {t("text.add")}
            </Button>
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
