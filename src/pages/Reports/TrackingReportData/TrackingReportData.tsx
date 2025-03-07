import React, { useEffect, useRef, useState } from "react";
import AddCircleIcon from "@mui/icons-material/AddCircle";

import { GridColDef } from "@mui/x-data-grid";
import api from "../../../utils/Url";
import Card from "@mui/material/Card";
import {
    Box,
    Divider,
    Stack,
    Grid,
    Typography,
    Input,
    Button,
    TextField,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    Drawer,
    TableBody,
    Modal,
    Autocomplete,
    FormControl,
    RadioGroup,
    FormControlLabel,
    Radio,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import Switch from "@mui/material/Switch";
import { useNavigate, useLocation } from "react-router-dom";
import Chip from "@mui/material/Chip";
import { useTranslation } from "react-i18next";
import Paper from "@mui/material/Paper";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import DeleteIcon from "@mui/icons-material/Delete";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import CircularProgress from "@mui/material/CircularProgress";
import { useFormik } from "formik";
import * as Yup from "yup";
import { getId } from "../../../utils/Constant";
import ButtonWithLoader from "../../../utils/ButtonWithLoader";
import CustomLabel from "../../../CustomLable";
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
// import CustomDataGrids from "../../../utils/CustomDataGrids";
import CustomDataGrid from "../../../utils/CustomDatagrid";
import DataGrids from "../../../utils/Datagrids";
import { format } from 'date-fns';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import {
    GoogleMap,
    InfoWindow,
    LoadScript,
    Marker,
} from "@react-google-maps/api";

import PrintIcon from '@mui/icons-material/Print';
import nopdf from '../../../assets/images/imagepreview.jpg';


import jsPDF from "jspdf";
import * as XLSX from "xlsx";



interface MenuPermission {
    isAdd: boolean;
    isEdit: boolean;
    isPrint: boolean;
    isDel: boolean;
}


const containerStyle = {
    width: "100%",
    height: "450px",
};


const style = {
    position: "absolute" as "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "95%",
    height: "85%",
    bgcolor: "#f5f5f5",
    border: "1px solid #000",
    boxShadow: 24,
    p: 4,
    borderRadius: 10,
};

export default function TrackingReportData() {
    const Userid = getId();
    let navigate = useNavigate();
    const [IsShow, setShow] = useState(false);
    const [zones, setZones] = useState([]);
    const [columns, setColumns] = useState<any>([]);
    const [isLoading, setIsLoading] = useState(true);

  

    const [swipModal, setSwipModal] = useState(false);
    const { t } = useTranslation();

    const [swipData, setSwipData] = useState<any>([]);
  

    //const [FromDate, setFromDate] = useState<string>(new Date().toISOString().slice(0, 10)); 
    //const [ToDate, setToDate] = useState<any>(new Date().toISOString().slice(0, 10)); 
    var FromDate = "";
    var ToDate = "";


    useEffect(() => {
      // fetchZonesData();
        fetchZonesData();
        
        FromDate=   (new Date().toISOString().slice(0, 10));
        ToDate =(new Date().toISOString().slice(0, 10));

        console.log(" use effect FromDate",FromDate)
    }, []);

    // useEffect(() => {

    // }, [FromDate, ToDate])

    // Fetch the vehicle data from API





    const getSwipDataPole = async (Id: any) => {
        //setSwipModal(true);
        console.log("Selected FromDate:", FromDate);
        console.log("Selected ToDate:", ToDate);

        const collectData = {
            "id": -1,
            "deviceid": Id,
            "fromDate": FromDate,
            "toDate": ToDate
        };

        try {
            const response = await api.post(
                `Trackerdata/Gettc_positions`, collectData
            );
            const data = response.data.data;
            setSwipData(data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };



    const handleFromDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        FromDate = e.target.value;
 console.log("Selected FromDate:", FromDate); // Debugging
      //  FromDate = selectedDate;
        //setFromDate(selectedDate); // Update FromDate state
       
    };

    // Handle ToDate change
    const handleToDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        ToDate = e.target.value;
        //ToDate = selectedDate;
        //setToDate(selectedDate); // Update ToDate state
        console.log("Selected ToDate:", ToDate); // Debugging
    };

    const fetchZonesData = async () => {
        setShow(true);
        try {
            const collectData = {
                "id": -1,

            };
            const response = await api.post(
                `Trackerdata/Gettc_devices`,
                collectData
            );
            const data = response.data.data;




            const IndentWithIds = data.map((Item: any, index: any) => ({
                ...Item,
                serialNo: index + 1,
                id: Item.id,
            }));
            setZones(IndentWithIds);
            setIsLoading(false);

            if (data.length > 0) {
                const columns: GridColDef[] = [


                    // {
                    //     field: "serialNo",
                    //     headerName: t("text.SrNo"),
                    //     flex: 1,
                    //     headerClassName: "MuiDataGrid-colCell",
                    // },
                    {
                        field: "name",
                        headerName: t("text.Name"),
                        flex: 1,
                        headerClassName: "MuiDataGrid-colCell",
                    },
                    {
                        field: "uniqueid",
                        headerName: t("text.UniqueId"),
                        flex: 1,
                        renderCell: (params) => {
                            params.row.id&&console.log(FromDate,params);
                            return params.row.id&&(
                                <div
                                    style={{ cursor: 'pointer', color: "blue" }}
                                    onClick={() =>{ getSwipDataPole(params.row.id)}}
                                >
                                    {params.value}
                                </div>
                            );
                        },

                        headerClassName: "MuiDataGrid-colCell",
                    },
                    {
                        field: "lastupdate",
                        headerName: t("text.Lastupdate"),
                        flex: 1,
                        valueFormatter: (params) => {
                            const date = new Date(params.value);
                            return date ? format(date, 'dd-MM-yyyy') : '__';
                        },
                        headerClassName: "MuiDataGrid-colCell",
                    },
                    {
                        field: "positionid",
                        headerName: t("text.PositionId"),
                        flex: 1,
                        headerClassName: "MuiDataGrid-colCell",

                    },
                    {
                        field: "status",
                        headerName: t("text.Status"),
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
                    backgroundColor: "lightgreen",
                    border: ".5px solid #2B4593",
                    marginTop: "3vh",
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

                    <Grid item xs={12} container spacing={1}>
                        <Grid item lg={10} md={10} xs={12}>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{ padding: "20px" }}
                                align="left"
                            >
                                {t("text.TrackerData")}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Divider />

                    <Box height={10} />

                    <Stack direction="row" spacing={2} classes="my-2 mb-2">

                        {/* <Button
                onClick={routeChangeAdd}
                variant="contained"
                endIcon={<AddCircleIcon />}
                size="large"
                style={{backgroundColor:`var(--header-background)`}}
              >
                {t("text.add")}
              </Button> */}

                    </Stack>


                    <Grid
                        item
                        xs={12}
                        container
                        spacing={2}
                        sx={{ marginTop: "1%" }}
                    >
                        <Grid item sm={6} lg={6} xs={12}>
                            <TextField
                                label={<CustomLabel text={t("text.FromDate")} />}
                                value={FromDate}
                                name="fromDate"
                                id="fromDate"
                                placeholder={t("text.FromDate")}
                                size="small"
                                fullWidth
                                type="date"
                                style={{ backgroundColor: "white" }}
                                // onChange={(e) => {
                                //     setFromDate(e.target.value);
                                //     console.log('fromDate', e.target.value)
                                //     console.log("IsFromDate ",IsFromDate);

                                // }}
                                onChange={handleFromDateChange}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>

                        <Grid item sm={6} lg={6} xs={12}>
                            <TextField
                                label={<CustomLabel text={t("text.ToDate")} />}
                                value={ToDate}
                                name="toDate"
                                id="toDate"
                                placeholder={t("text.ToDate")}
                                type="date"
                                size="small"
                                fullWidth
                                style={{ backgroundColor: "white" }}
                                // onChange={(e) => {
                                //     setToDate(e.target.value);
                                //     // console.log('fromDate', e.target.value)

                                // }}

                                onChange={handleToDateChange}

                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                    </Grid>





                    {IsShow && (

                        <Grid xs={12} lg={12} sm={12} item>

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
                                    rows={zones}
                                    columns={adjustedColumns}
                                    pageSizeOptions={[5, 10, 25, 50, 100]}
                                    initialPageSize={5}
                                />
                            )}

                        </Grid>
                    )}



                    <Grid xs={12} lg={12} sm={12} item>
                        <Drawer
                            anchor="right"
                            style={{ zIndex: 1400 }}
                            open={swipModal}
                            onClose={() => setSwipModal(false)}
                        >
                            {/* Drawer content */}
                            <div style={{ width: '700px', padding: '20px', backgroundColor: '#f4f7fc' }}>
                                {/* Header with color */}
                                <div
                                    style={{
                                        backgroundColor: '#1976D2', // Blue color for header
                                        color: '#fff',
                                        padding: '15px 20px',
                                        borderRadius: '8px 8px 0 0',
                                        textAlign: 'center',
                                        fontSize: '18px',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    Tracker Data Position
                                    
                                </div>

                                {/* Table container with better padding and spacing */}
                                <TableContainer style={{ marginTop: '20px' }}>
                                    <Table style={{ minWidth: 650 }}>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell
                                                    style={{
                                                        backgroundColor: '#e3f2fd', // Light blue for header background
                                                        fontWeight: 'bold',
                                                        color: '#1976D2', // Blue text color
                                                        textAlign: 'center',
                                                        whiteSpace: 'nowrap', // Prevent text wrapping in header
                                                    }}
                                                >
                                                    Protocol
                                                </TableCell>
                                                <TableCell
                                                    style={{
                                                        backgroundColor: '#e3f2fd',
                                                        fontWeight: 'bold',
                                                        color: '#1976D2',
                                                        textAlign: 'center',
                                                        whiteSpace: 'nowrap',
                                                    }}
                                                >
                                                    Server Time
                                                </TableCell>
                                                <TableCell
                                                    style={{
                                                        backgroundColor: '#e3f2fd',
                                                        fontWeight: 'bold',
                                                        color: '#1976D2',
                                                        textAlign: 'center',
                                                        whiteSpace: 'nowrap',
                                                    }}
                                                >
                                                    Device Time
                                                </TableCell>
                                                <TableCell
                                                    style={{
                                                        backgroundColor: '#e3f2fd',
                                                        fontWeight: 'bold',
                                                        color: '#1976D2',
                                                        textAlign: 'center',
                                                        whiteSpace: 'nowrap',
                                                    }}
                                                >
                                                    Fix Time
                                                </TableCell>





                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {swipData.map((item: any) => (
                                                <TableRow key={item.poleInstChildId}>
                                                    <TableCell style={{ textAlign: 'left' }}>{item.protocol}</TableCell>
                                                    <TableCell style={{ textAlign: 'right' }}>
                                                        {item.servertime.slice(0, 10)}
                                                    </TableCell>
                                                    <TableCell style={{ textAlign: 'right' }}>{item.devicetime.slice(0, 10)}</TableCell>
                                                    <TableCell style={{ textAlign: 'right' }}>{item.fixtime.slice(0, 10)}</TableCell>




                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </div>
                        </Drawer>
                    </Grid>






                </Paper>
            </Card>
            <ToastApp />
        </>
    );
}
