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
import AreaWardMaster from "../AreaWardMaster/AreaWardMaster";

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function BinKudaghar() {
  const [item, setItem] = useState([]);
 
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  let navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    fetchBinKudagharData();
  }, [isLoading]);

  const routeChangeEdit = (row: any) => {
    // console.log("row " + row);
    let path = `/Admin/masters/BinKudagharEdit`;
    navigate(path, {
      state: row,
    });
  };
  const routeChangeAdd = () => {
    let path = `/Admin/masters/BinKudagharAdd`;
    navigate(path);
  };


  let delete_id = "";
  const accept = () => {
    const collectData = {
      binLocID: delete_id,
      areaID: delete_id
    }
    // console.log("collectData " + JSON.stringify(collectData));
    api
      .post(`BinLocation/DeleteBinLocation`, collectData)
      .then((response) => {
        if (response?.data?.isSuccess) {
          toast.success(response?.data?.message);
        } else {
          toast.success(response?.data?.message);
        }
        fetchBinKudagharData();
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
  }


  const fetchBinKudagharData = async () => {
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
        "date1": "2024-11-18T10:52:38.261Z",
        "date2": "2024-11-18T10:52:38.261Z",
        "date3": "2024-11-18T10:52:38.261Z",
        "date4": "2024-11-18T10:52:38.261Z",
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
      const response = await api.post(`BinLocation/GetBinLocation`, collectData);
      const data = response.data.data;
      // console.log("🚀 ~ fetchBinKudagharData ~ response.data.data:", response.data.data)
      const BinWithIds = data.map((bin: any, index: any) => ({
        ...bin,
        serialNo: index + 1,
        id: bin.binLocID,
        areaName: bin.areaWardMaster.areaName,
        wardNumber: bin.areaWardMaster.wardNumber,
        zoneName: bin.zoneMaster.zoneName
      }));
      setItem(BinWithIds);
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
                  {/* permissionData?.isEdit ? () */}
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
          //   field: "binSrNo",
          //   headerName: t("text.BinSrNo"),
          //   flex: 1,
          //   headerClassName: "MuiDataGrid-colCell",
          // },
          {
            field: "binLocName",
            headerName: t("text.BinName"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "binLocCode",
            headerName: t("text.BinCode"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "rfid",
            headerName: t("text.BinRFID"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "areaName",
            headerName: t("text.BinArea"),
            flex: 1.5,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "wardNumber",
            headerName: t("text.WardNumber"),
            flex: 1.2,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "zoneName",
            headerName: t("text.BinZone"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "latitude",
            headerName: t("text.BinLatitude"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "longitude",
            headerName: t("text.BinLongitude"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
          },


        ];
        setColumns(columns as any);
      }

    } catch (error) {
      console.error("Error fetching data:", error);
      setIsLoading(false);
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
            {t("text.BinKudaghar")}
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
