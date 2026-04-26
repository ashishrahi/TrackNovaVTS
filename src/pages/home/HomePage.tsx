import {
  JSXElementConstructor,
  Key,
  ReactElement,
  ReactNode,
  ReactPortal,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Card,
  Grid,
  CardContent,
  Typography,
  Divider,
  Button,
  FormControlLabel,
  Checkbox,
  Tab,
  Tabs,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Skeleton,
} from "@mui/material";

import "./style.css";

import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";

// import { TableContainer, Table, TableHead, TableBody, TableRow, TableCell } from '@material-ui/core';

import { PieChart } from "@mui/x-charts/PieChart";
import api, { Node } from "../../utils/Url";
//import { IconButton, Progress, Table } from "rsuite";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { useTranslation } from "react-i18next";
import PrintIcon from "@mui/icons-material/Print";
import {
  GoogleMap,
  InfoWindow,
  LoadScript,
  Marker,
  Polyline,
} from "@react-google-maps/api";
import Tracking from "./Tracking";
import Geofacing from "./Geofacing";
import Kudaghar from "./Kudaghar";
import VehicleHistory from "./VehicleHistory";
import VehicleTravelled from "./VehicleTravelled";
import ProgressBar from "@ramonak/react-progress-bar";

import DashboardIcon from "@mui/icons-material/Dashboard";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import PlaceIcon from "@mui/icons-material/Place";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import CarCrashIcon from "@mui/icons-material/CarCrash";
import EmojiTransportationIcon from "@mui/icons-material/EmojiTransportation";
import { motion, progress, useSpring, useAnimation } from "framer-motion";
import CircularProgress from "@mui/material/CircularProgress";
import CloseIcon from "@mui/icons-material/Close";
import * as XLSX from "xlsx";

import {
  ListAlt,
  DirectionsCar,
  Work,
  DirectionsBike,
  CheckCircle,
} from "@mui/icons-material";
import PersonIcon from "@mui/icons-material/Person";
import { PieChartShimmer } from "../../components/shimmerUi/index.tsx";
import EmptyState from "../../components/ui/EmptyState";
import ListSkeleton from "../../components/ui/ListSkeleton";
import { SAAS_DATA_GRID_HEIGHT_PX } from "../../components/ui/dataGridDefaults";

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

const containerStyle = {
  width: "100%",
  height: "500px",
};

interface Department {
  dept_id: number;
  dept_name: string;
  session_year: string;
  // Add other properties here
}

const AnimatedNumber = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    controls.start({ value, transition: { duration: 2, ease: "easeOut" } });
  }, [value, controls]);

  return (
    <motion.span
      animate={controls}
      initial={{ value: 0 }}
      onUpdate={(latest) => setDisplayValue(Math.round(latest.value))}
      style={{ color: "#474d54", fontWeight: "bold" }}
    >
      {displayValue}
    </motion.span>
  );
};

export default function HomePage() {
  const [chartData, setChartData] = useState<any>([]);

  const [labelsData, setlabelsData] = useState<any>([]);

  const { t } = useTranslation();

  const [zones, setZones] = useState([]);
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [currentMap, setCurrentMap] = useState(false);

  const [isVisible, setVisible] = useState(false);

  const [zones1, setZones1] = useState([]);
  const [columns1, setColumns1] = useState<any>([]);
  const [isLoading1, setIsLoading1] = useState(true);

  const [zones2, setZones2] = useState([]);
  const [columns2, setColumns2] = useState<any>([]);
  const [isLoading2, setIsLoading2] = useState(true);

  const [zones3, setZones3] = useState([]);
  const [columns3, setColumns3] = useState<any>([]);
  const [isLoading3, setIsLoading3] = useState(true);

  const [zones4, setZones4] = useState([]);
  const [columns4, setColumns4] = useState<any>([]);
  const [isLoading4, setIsLoading4] = useState(true);

  // const [isLoading6, setIsLoading6] = useState(true);

  const [zones5, setZones5] = useState([]);
  const [columns5, setColumns5] = useState<any>([]);
  const [isLoading5, setIsLoading5] = useState(true);

  const [zones9, setZones9] = useState([]);
  const [columns9, setColumns9] = useState<any>([]);
  const [isLoading9, setIsLoading9] = useState(true);

  const [getTop, setGetTop] = useState(false);

  const [getTop1, setGetTop1] = useState(false);

  const [isRunn, setRunn] = useState<any>(0);

  const [isIdle, setIdle] = useState<any>(0);
  const [isStop, setStop] = useState<any>(0);
  const [totalVeh, setTotalVeh] = useState<any>(0);
  const [onRoadVeh, setOnRoadVeh] = useState<any>(0);
  const [gpsStatus, setGpsStatus] = useState<any>(0);
  const [totalDistance, setTotalDistance] = useState<any>(0);
  const [isModal, setModal] = useState<any>(false);

  const [isModal1, setModal1] = useState<any>(false);
  const [runningProgress, setRunningProgress] = useState(0);
  const [idleProgress, setIdleProgress] = useState(0);
  const [stopProgress, setStopProgress] = useState(0);

  useEffect(() => {
    // Animate all progress bars first to 100%, then to actual value
    setRunningProgress(100);
    setIdleProgress(100);
    setStopProgress(100);

    const timeout = setTimeout(() => {
      // setRunningProgress(Math.round((isRunn / totalVeh) * 100));
      // setIdleProgress(Math.round((isIdle / totalVeh) * 100));
      // setStopProgress(Math.round((isStop / totalVeh) * 100));
      setRunningProgress(
        typeof isRunn === 'number' && typeof totalVeh === 'number' && totalVeh > 0
          ? Math.round((isRunn / totalVeh) * 100)
          : 0
      );
      
      setIdleProgress(
        typeof isIdle === 'number' && typeof totalVeh === 'number' && totalVeh > 0
          ? Math.round((isIdle / totalVeh) * 100)
          : 0
      );
      
      setStopProgress(
        typeof isStop === 'number' && typeof totalVeh === 'number' && totalVeh > 0
          ? Math.round((isStop / totalVeh) * 100)
          : 0
      );
      
    }, 1000); // Animation delay

    return () => clearTimeout(timeout);
  }, [isRunn, isIdle, isStop, totalVeh]);


  // const [vehicleDrawer, setVehicleDrawer] = useState(false);

  // const [itemId, setItemId] = useState<any>();

  const [accordionExpanded, setAccordionExpanded] = useState<any>({});
  const handleAccordionToggle = (index: any, isExpanded: any) => {
    setAccordionExpanded((prev: any) => ({
      ...prev,
      [index]: !prev[index],
    }));

    if (isExpanded) {
      if (index === 0) {
        FuelconsData();
      } else if (index === 1) {
        IdleData();
      } else if (index === 2) {
        TodayVData();
      } else if (index === 3) {
        fetchZonesData();
      }
    } else {
      console.log("function is not working");
    }
  };

  const [value, setValue] = useState<any>(
    parseInt(localStorage.getItem("dash") || "0", 10)
  );

  useEffect(() => {
    localStorage.setItem("dash", value.toString() || "0");
  }, [value]);

  // const [isTable, setTable] = useState([]);
  const [isPrint, setPrint] = useState([]);
  const [isPrint1, setPrint1] = useState([]);

  const [isLabel, setlabel] = useState("");
  const [isStatus, setStatus] = useState("");
  const [isStatus1, setStatus1] = useState("");

  const downloadExcel = () => {
    if (!isPrint || isPrint.length === 0) {
      console.error("No data to export to Excel.");
      return;
    }

    const ws = XLSX.utils.json_to_sheet(isPrint);

    const headers = Object.keys(isPrint[0]);

    headers.forEach((header, index) => {
      const cellAddress = `${String.fromCharCode(65 + index)}1`;
    });

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "vehicles");

    XLSX.writeFile(wb, "FuelConsumed.xlsx");
  };

  const downloadExcel1 = () => {
    if (!isPrint1 || isPrint1.length === 0) {
      console.error("No data to export to Excel.");
      return;
    }

    const ws = XLSX.utils.json_to_sheet(isPrint1);

    const headers = Object.keys(isPrint1[0]);

    headers.forEach((header, index) => {
      const cellAddress = `${String.fromCharCode(65 + index)}1`;
    });

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "vehicles");

    XLSX.writeFile(wb, "Long_Idle.xlsx");
  };

  // const handleTabChange = (event: React.ChangeEvent<{}>, newValue: number) => {
  //     setValue(newValue);
  // };

  const handleTab = (event: any, newValue: any) => {
    console.log(newValue);
    setValue(newValue);
  };

  const items = [
    {
      id: 0,
      text: <strong>{t("text.Dashboard")}</strong>,
      icon: <DashboardIcon sx={{ color: "#1976d2" }} />, // Blue
    },
    {
      id: 1,
      text: <strong>{t("text.Tracking")}</strong>,
      icon: <GpsFixedIcon sx={{ color: "#388e3c" }} />, // Green
    },
    {
      id: 2,
      text: <strong>{t("text.GeofacingCreate")}</strong>,
      icon: <PlaceIcon sx={{ color: "#f57c00" }} />, // Orange
    },
    {
      id: 3,
      text: <strong>{t("text.KudagharLocation")}</strong>,
      icon: <DeleteForeverIcon sx={{ color: "#d32f2f" }} />, // Red
    },
    {
      id: 4,
      text: <strong>{t("text.VehicleHistory")}</strong>,
      icon: <CarCrashIcon sx={{ color: "#7b1fa2" }} />, // Purple
    },
    {
      id: 5,
      text: <strong>{t("text.VehicleTravelled")}</strong>,
      icon: <EmojiTransportationIcon sx={{ color: "#0288d1" }} />, // Light Blue
    },
  ];




  const formatTrackTime = (tracktime: string) => {
    const trackTime = new Date(tracktime);

    // Check if the date is valid
    if (isNaN(trackTime.getTime())) {
      return "Invalid Date"; // Return a fallback message or handle it as needed
    }

    const day = trackTime.getDate().toString().padStart(2, "0");
    const month = (trackTime.getMonth() + 1).toString().padStart(2, "0");
    const year = trackTime.getFullYear();
    const hours = trackTime.getHours().toString().padStart(2, "0");
    const minutes = trackTime.getMinutes().toString().padStart(2, "0");
    const seconds = trackTime.getSeconds().toString().padStart(2, "0");

    return `${day}-${month}-${year} (Time:- ${hours}:${minutes}:${seconds})`;
  };

  const [vehicles, setVehicles] = useState<any>([]);
  const [activeVehicle, setActiveVehicle] = useState<any>(null);
  const [center, setCenter] = useState({ lat: 26.447965, lng: 80.3432 });
  const mapRef: any = useRef(null);
  const variants = {
    open: { opacity: 1, height: "auto", transition: { duration: 0.3 } },
    closed: { opacity: 0, height: 0, transition: { duration: 0.3 } },
  };

  // useEffect(() => {
  //   if (window.google && window.google.maps) {
  //     console.log("Google Maps API loaded");
  //   } else {
  //     console.error("Google Maps API not loaded");
  //   }
  // }, []);
  // Fetch the vehicle data from API
  const getCurrentData = (row: any) => {
    const collectData = {
      where: "VehicleNo=(@0)",
      orderby: "",
      pageNo: 0,
      pageSize: 0,
      intnotnullvalue1: 0,
      userId: "string",
      parameterValues: [row.vehicleNo],
      str1: "",
      str2: "",
      str3: "",
      str4: "",
      str5: "",
      intvalue1: 0,
      intvalue2: 0,
      intvalue3: 0,
      intvalue4: 0,
      intnotnullvalue2: 0,
      intnotnullvalue3: 0,
      date1: new Date().toISOString(),
      date2: new Date().toISOString(),
      date3: new Date().toISOString(),
      date4: new Date().toISOString(),
      dec1: 0,
      dec2: 0,
      dec3: 0,
      dec4: 0,
      flag: true,
      data: "string",
      success: true,
      error: "string",
      selectPerindex: 0,
      show: true,
    };

    api.post(`Dashboard/GetVehileCurrentDay`, collectData).then((res) => {

      const arr = res?.data?.data?.map((item: any) => ({
        //vehicleNo: item.vehicleno || "No ID",
        lat: item.lattitude,
        lng: item.longitude,
        id: item.id,
        speed: item.speed,
        tracktime: formatTrackTime(item.trackTime),
        distance: item.distance,
        nearme: item?.nearme,
        vehicleNo: item?.vehicleNo,

        icon:
          item.speed === 0
            ? "https://png.pngtree.com/png-vector/20240128/ourmid/pngtree-red-truck-transportation-png-image_11507611.png"
            : "https://png.pngtree.com/png-vector/20240128/ourmid/pngtree-green-truck-transport-png-image_11508688.png",
      }));
      setVehicles(arr);
      setCenter(calculateCenter(arr));
      setCurrentMap(true);
      if (arr.length > 0) {
        adjustZoomLevel(arr);
      }
    });
  };

  const calculateCenter = (vehicles: any) => {
    if (vehicles.length === 0) {
      return { lat: 26.447965, lng: 80.3432 }; // Default center if no vehicles
    }
    const latitudes = vehicles.map((vehicle: any) => vehicle.lat);
    const longitudes = vehicles.map((vehicle: any) => vehicle.lng);

    const avgLat =
      latitudes.reduce((sum: any, lat: any) => sum + lat, 0) / latitudes.length;
    const avgLng =
      longitudes.reduce((sum: any, lng: any) => sum + lng, 0) /
      longitudes.length;

    return { lat: avgLat, lng: avgLng }; // Return the center point
  };

  // Adjust the zoom level based on the spread of the vehicles
  const adjustZoomLevel = (vehicles: any) => {
    const bounds = new window.google.maps.LatLngBounds();

    vehicles?.length > 0 && vehicles.forEach((vehicle: any) => {
      bounds.extend(new window.google.maps.LatLng(vehicle.lat, vehicle.lng));
    });

    if (mapRef.current) {
      mapRef.current.fitBounds(bounds); // Fit the map to the bounds of all vehicles
    }
  };

  const handleMarkerMouseOver = (vehicle: any) => {
    setActiveVehicle(vehicle);
  };

  const handleMarkerMouseOut = () => {
    setActiveVehicle(null);
  };

  useEffect(() => {
    getZoneData();

    const interval = setInterval(() => {
      getZoneData();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleClose = () => {
    setModal(false);
  };

  const handleClose1 = () => {
    setModal1(false);
  };

  const handleClose2 = () => {
    setVisible(false);
  };

  // const modalAnimation = useSpring({
  //   opacity: isVisible ? 1 : 0, // Fades in and out
  //   transform: isVisible ? "translateY(0)" : "translateY(-100%)", // Slides in from top
  //   config: { tension: 250, friction: 30 },
  // });

  // const zoneModal = (Zone: any) => {
  //   api.get(`NTRead/GetTopFuelConsNTS/zone=${Zone.label}`).then((res: any) => {
  //     setlabel(Zone.label);
  //     const data = res?.data?.data;

  //     console.log("ZoneModal", data);

  //     const tableData = data.map((item: any, index: any) => ({
  //       //id: index + 1,
  //       vehicleNo: item?.vehicleNo,
  //       empName: item?.empName,
  //       departmentName: item?.departmentName,
  //       vehicleTypename: item?.vehicleTypename,
  //       flag: item?.flag,
  //       speed: item?.speed,
  //       fuelConsumed: item?.fuelConsumed,
  //       empMobileNo: item?.empMobileNo,
  //     }));

  //     setTable(tableData);

  //     setIsLoading6(false);
  //   });
  // };




  const zoneModal = async (Zone: any) => {

    setlabel(Zone.label);
    //console.log('Zone.label',Zone.label)
    try {
      const response = await api.get(`NTRead/GetTopFuelConsNTS/zone=${Zone.label}`);
      const data = response.data.data;

      const zonesWithIds = data.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: index + 1,
      }));
      setZones9(zonesWithIds);

      // setSelectedRows(zonesWithIds.map((zone: any) => zone.id));
      setIsLoading9(false);

      if (data.length > 0) {
        const columns9: GridColDef[] = [
          {
            field: "serialNo",
            headerName: t("text.SrNo"),
            flex: 0.5,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
          },
          {
            field: "vehicleNo",
            headerName: t("text.VehicleNo"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
            // renderCell: (params) => (
            //   <span
            //     onClick={() => {
            //       getCurrentData(params?.row);
            //     }}
            //     style={{
            //       color: "blue",
            //       textDecoration: "underline",
            //       cursor: "pointer",
            //     }}
            //   >
            //     {params.value}
            //   </span>
            // ),
          },

          {
            field: "driver", // You can use any name for the field
            headerName: (
              <>
                <PersonIcon
                  style={{ marginRight: 8, verticalAlign: "middle" }}
                />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.Driver")}
                </span>
              </>
            ),
            flex: 1.5,
            renderCell: (params) => {
              // Assuming params.row has empName and empMobileNo
              const { empName, empMobileNo } = params.row;
              return `${empName} (${empMobileNo})`; // Concatenate name and mobile number
            },
          },
          {
            field: "departmentName",
            headerName: t("text.DepartmentName"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
          },

          {
            field: "vehicleTypename",
            headerName: t("text.VehicleTypeName"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
          },

          {
            field: "flag",
            headerName: t("text.Status"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",

            align: "center",
            headerAlign: "center",
            //valueFormatter: ({ value }) => (value ? value.toFixed(2) : ""),
          },

          {
            field: "speed",
            headerName: t("text.Speed"),
            flex: 0.5,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",

          },

          {
            field: "fuel",
            headerName: "Fuel",
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            align: "center",
            headerAlign: "center",
            valueFormatter: ({ value }) => (value ? value.toFixed(2) : ""),
            cellClassName: "wrap-text",
          },
        ];
        setColumns9(columns9 as any);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const adjustedColumns10 = columns9.map((column: any) => ({
    ...column,
  }));

  // console.log('vehstatus',isStatus);

  const IgnitionData = async (value: boolean) => {
    setModal1(true);
    try {
      console.log("Check value", value);
      value === true ? setStatus("On") : setStatus("Off");
      const response = await api.get(
        `NTRead/GetTopFuelConsNTOnOff/onoff=${value}`
      );
      const data = response.data.data;
      // setStatus(data[0]?.ignition);

      const zonesWithIds = data.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: index + 1,
      }));
      setZones5(zonesWithIds);

      // setSelectedRows(zonesWithIds.map((zone: any) => zone.id));
      setIsLoading5(false);

      if (data.length > 0) {
        const columns2: GridColDef[] = [
          {
            field: "serialNo",
            headerName: (
              <>
                <ListAlt style={{ marginRight: 8, verticalAlign: "middle" }} />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.SrNo")}
                </span>
              </>
            ),

            cellClassName: "wrap-text",
            flex: 0.3,
          },
          {
            field: "vehicleNo",
            headerName: (
              <>
                <DirectionsCar
                  style={{ marginRight: 8, verticalAlign: "middle" }}
                />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.VehicleNo")}
                </span>
              </>
            ),
            cellClassName: "wrap-text",
            flex: 1,
          },

          {
            field: "vehicleTypename",
            headerName: (
              <>
                <DirectionsBike
                  style={{ marginRight: 8, verticalAlign: "middle" }}
                />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.VehicleTypeName")}
                </span>
              </>
            ),

            cellClassName: "wrap-text",
            flex: 1.5,
          },

          {
            field: "driver", // You can use any name for the field

            cellClassName: "wrap-text",
            headerName: (
              <>
                <PersonIcon
                  style={{ marginRight: 8, verticalAlign: "middle" }}
                />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.Driver")}
                </span>
              </>
            ),
            flex: 1.5,
            renderCell: (params) => {
              // Assuming params.row has empName and empMobileNo
              const { empName, empMobileNo } = params.row;
              return `${empName} (${empMobileNo})`; // Concatenate name and mobile number
            },
          },
          {
            field: "flag",
            headerName: (
              <>
                <CheckCircle
                  style={{ marginRight: 8, verticalAlign: "middle" }}
                />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.Status")}
                </span>
              </>
            ),

            cellClassName: "wrap-text",
            flex: 0.5,
          },
          // {
          //   field: "ignition",
          //   headerName: t("text.Ignition"),
          //   flex: 0.5,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
        ];
        setColumns5(columns2 as any);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const adjustedColumns5 = columns5.map((column: any) => ({
    ...column,
  }));

  const runningData = async (value: any) => {
    setStatus1(value);
    setModal(true);
    try {
      const response = await api.get(`NTRead/GetRunningStatus/stat=${value}`);
      const data = response && response?.data?.data;

      const zonesWithIds = data.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: index + 1,
      }));
      setZones4(zonesWithIds);

      // setSelectedRows(zonesWithIds.map((zone: any) => zone.id));
      setIsLoading4(false);

      if (data.length > 0) {
        const columns2: GridColDef[] = [
          {
            field: "serialNo",
            headerName: (
              <>
                <ListAlt style={{ marginRight: 8, verticalAlign: "middle" }} />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.SrNo")}
                </span>
              </>
            ),
            flex: 0.5,
          },
          {
            field: "vehicleNo",
            headerName: (
              <>
                <DirectionsCar
                  style={{ marginRight: 8, verticalAlign: "middle" }}
                />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.VehicleNo")}
                </span>
              </>
            ),
            flex: 1,
          },

          {
            field: "driver", // You can use any name for the field
            headerName: (
              <>
                <PersonIcon
                  style={{ marginRight: 8, verticalAlign: "middle" }}
                />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.Driver")}
                </span>
              </>
            ),
            flex: 1.5,
            renderCell: (params) => {
              // Assuming params.row has empName and empMobileNo
              const { empName, empMobileNo } = params.row;
              return `${empName} (${empMobileNo})`; // Concatenate name and mobile number
            },
          },
          {
            field: "departmentName",
            headerName: (
              <>
                <Work style={{ marginRight: 8, verticalAlign: "middle" }} />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.DepartmentName")}
                </span>
              </>
            ),
            flex: 1,
          },
          {
            field: "vehicleTypename",
            headerName: (
              <>
                <DirectionsBike
                  style={{ marginRight: 8, verticalAlign: "middle" }}
                />
                <span style={{ verticalAlign: "middle" }}>
                  {t("text.VehicleTypeName")}
                </span>
              </>
            ),
            flex: 1,
          },

          // {
          //   field: "flag",
          //   headerName: t("text.Status"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
        ];
        setColumns4(columns2 as any);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const adjustedColumns4 = columns4.map((column: any) => ({
    ...column,
  }));

  const getZoneData = () => {
    // Make sure to replace the URL with your actual API endpoint
    api
      .get("NTRead/VehCurrStat")
      .then((res) => {
        const data = res?.data?.data;

        setRunn(data?.runningveh);
        setIdle(data?.idleveh);
        setStop(data?.stopveh);
        setTotalVeh(data?.vehtotal);
        setOnRoadVeh(
          data.totalveh
          //data.onRoadZone.reduce((sum: number, value: number) => sum + value, 0)
        ); // Example for total on-road vehicles
        setGpsStatus(data?.vehtotal);
        setTotalDistance(data?.totDistance);

        // Ensure that the lengths of coT3 and labels3 match
        if (
          data?.coT3 &&
          data?.labels3 &&
          data?.coT3?.length === data?.labels3?.length
        ) {
          const chartData = data?.coT3.map((value: any, index: any) => ({
            value: value,
            label: data.labels3[index],
          }));

          const sortedChartData = chartData.sort((a: any, b: any) => {
            const zoneA = parseInt(a.label.split(" ")[1], 10);
            const zoneB = parseInt(b.label.split(" ")[1], 10);

            // console.log({zoneA,zoneB})
            return zoneA - zoneB;
          });

          setChartData(sortedChartData);
        } else {
          console.error("Data arrays have different lengths.");
        }

        // Process labels1 data to extract numeric values for PieChart
        if (data.labels1) {
          let onCount = 0;
          let offCount = 0;

          data.labels1.forEach((label: string) => {
            const parts = label.split(" - ");
            const count = parseInt(parts[0]);
            const status = parts[1];

            if (status === "On") {
              onCount += count;
            } else if (status === "Off") {
              offCount += count;
            }
          });

          if (onCount === 0 && offCount === 0) {
            setlabelsData([]);
            //console.log("No data found");
          } else {
            const pieChartData = [
              { id: 1, value: onCount, label: "On" },
              { id: 2, value: offCount, label: "Off" },
            ];

            setlabelsData(pieChartData);
            console.log("Pie Chart Data:", pieChartData);
          }
        } else {
          console.error("Labels1 data is missing or incorrect.");
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };

  const getRandomColor = () => {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
  };

  const formatDate = (date: any) => {
    const month = ("0" + (date.getMonth() + 1)).slice(-2); // Add leading zero if needed
    const day = ("0" + date.getDate()).slice(-2); // Add leading zero if needed
    const year = date.getFullYear();

    return `${month}-${day}-${year}`;
  };

  // Get the current date and format it
  const formattedDate = formatDate(new Date());

  const fetchZonesData = async () => {
    try {
      const response = await api.get(
        `NTRead/ProbWireTamp/date=${formattedDate}`

        //`NTRead/ProbWireTamp?date=${"03-12-2024"}`
      );


      // const response: any = await Node.get(`v1/data/data?date=${"12-03-2024"}`);
      const data = response?.data?.data;
      // console.log("Response is : ", response);
      // const { encryptedData, iv } = response?.data?.data;
      // console.log("Decription is started");
      // const data = decryptData(encryptedData, iv);

      // console.log("findData is this", data);

      // const zonesWithIds = data?.recordset?.map((zone: any, index: any) => ({
      const zonesWithIds = data?.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: index + 1,
      }));
      setZones(zonesWithIds);

      setIsLoading(false);

      if (data.length > 0) {
        const columns: GridColDef[] = [
          {
            field: "serialNo",
            headerName: t("text.SrNo"),
            flex: 0.5,
            // headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "vehicleNo",
            headerName: t("text.VehicleNo"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            // renderCell: (params) => (
            //   <span
            //     onClick={() => {
            //       setVehicleDrawer(true);
            //       setItemId(params?.row?.ItemMasterId);
            //     }}
            //     style={{
            //       color: "blue",
            //       textDecoration: "underline",
            //       cursor: "pointer",
            //     }}
            //   >
            //     {params.value}
            //   </span>
            // ),
          },
          {
            field: "departmentName",
            headerName: t("text.DepartmentName"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },

          {
            field: "date",
            headerName: t("text.Date"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            valueGetter: (params) => {
              const date = new Date(params.value);
              const formattedDate = `${String(date.getDate()).padStart(
                2,
                "0"
              )}-${String(date.getMonth() + 1).padStart(
                2,
                "0"
              )}-${date.getFullYear()}`;
              const time = `${String(date.getHours()).padStart(
                2,
                "0"
              )}:${String(date.getMinutes()).padStart(2, "0")}:${String(
                date.getSeconds()
              ).padStart(2, "0")}`;
              return `${formattedDate} (Time: ${time})`;
            },
          },

          {
            field: "devid",
            headerName: t("text.Devid"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
        ];
        setColumns(columns as any);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const adjustedColumns = columns.map((column: any) => ({
    ...column,
  }));

  useEffect(() => {
    FuelconsData();
  }, [getTop]);

  useEffect(() => {
    IdleData();
  }, [getTop1]);

  const FuelconsData = async () => {
    try {
      const recordsCount = getTop ? 10 : 50;
      console.log("recordsCount", getTop);
      const response = await api.get(
        `NTRead/GetTopFuelCons/nos=${recordsCount}`
      );
      const data = response.data.data;


      setPrint(data);

      const zonesWithIds = data.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: index + 1,
      }));
      console.log("zonesWithIds", zonesWithIds)
      setZones1(zonesWithIds);

      // setSelectedRows(zonesWithIds.map((zone: any) => zone.id));
      setIsLoading1(false)
      // const timer = setTimeout(() =>  setIsLoading1(false), 1000);
      // return () => clearTimeout(timer);

      if (data.length > 0) {
        const columns1: GridColDef[] = [
          {
            field: "serialNo",
            headerName: t("text.SrNo"),
            flex: 0.5,
            // headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "vehicleNo",
            headerName: t("text.VehicleNo"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "departmentname",
            headerName: t("text.DepartmentName"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },

          {
            field: "fuelConsumed",
            headerName: t("text.FuelConsumed"),
            flex: 1,
            align: "right",
            headerAlign: "right",
            valueFormatter: ({ value }) => (value ? value.toFixed(2) : ""),
          },
        ];
        setColumns1(columns1 as any);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const adjustedColumns1 = columns1.map((column: any) => ({
    ...column,
  }));

  const IdleData = async () => {
    try {
      const recordsCount = getTop1 ? 10 : 50;
      //console.log("recordsCount", recordsCount);
      const response = await api.get(
        `NTRead/GetLongIdleVeh/nos=${recordsCount}`
      );
      const data = response?.data?.data;

      setPrint1(data);

      const zonesWithIds = data.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: index + 1,
      }));
      setZones2(zonesWithIds);

      // setSelectedRows(zonesWithIds.map((zone: any) => zone.id));
      setIsLoading2(false);

      if (data.length > 0) {
        const columns2: GridColDef[] = [
          {
            field: "vehicleNo",
            headerName: t("text.VehicleNo"),
            flex: 1,
            cellClassName: "wrap-text",
          },
          {
            field: "vehicleTypename",
            headerName: t("text.VehicleType"),
            flex: 2,
            cellClassName: "wrap-text",
          },
          {
            field: "idleTime",
            headerName: t("text.Duration"),
            flex: 1,
            cellClassName: "wrap-text",
          },
          {
            field: "departmentname",
            headerName: t("text.DepartmentName"),
            flex: 1,
            cellClassName: "wrap-text",
          },
          {
            field: "empName",
            headerName: t("text.Driver"),
            flex: 1.5,
            cellClassName: "wrap-text",

            renderCell: (params) => {
              // Assuming params.row has empName and empMobileNo
              const { empName, empMobileNo } = params.row;
              return `${empName} (${empMobileNo})`; // Concatenate name and mobile number
            },
          },
        ];
        setColumns2(columns2 as any);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const adjustedColumns2 = columns2.map((column: any) => ({
    ...column,
  }));

  const styles = `
  .wrap-text {
    white-space: normal !important;
    word-wrap: break-word !important;
    overflow-wrap: break-word !important;
  }
`;

  document.head.insertAdjacentHTML("beforeend", `<style>${styles}</style>`);

  const TodayVData = async () => {
    try {
      const response = await api.get(`NTRead/GetNTDashboard`);
      const data = response.data.data;

      const zonesWithIds = data.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: index + 1,
      }));
      setZones3(zonesWithIds);

      // setSelectedRows(zonesWithIds.map((zone: any) => zone.id));
      setIsLoading3(false);

      if (data.length > 0) {
        const columns2: GridColDef[] = [
          {
            field: "serialNo",
            headerName: t("text.SrNo"),
            flex: 0.5,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
          },
          {
            field: "vehicleNo",
            headerName: t("text.VehicleNo"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
            renderCell: (params) => (
              <span
                onClick={() => {
                  getCurrentData(params?.row);
                }}
                style={{
                  color: "blue",
                  textDecoration: "underline",
                  cursor: "pointer",
                }}
              >
                {params.value}
              </span>
            ),
          },

          {
            field: "trackTime",
            headerName: t("text.TrackTime"),
            flex: 2,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
            valueGetter: (params) => {
              const date = new Date(params.value);
              const formattedDate = `${String(date.getDate()).padStart(
                2,
                "0"
              )}-${String(date.getMonth() + 1).padStart(
                2,
                "0"
              )}-${date.getFullYear()}`;
              const time = `${String(date.getHours()).padStart(
                2,
                "0"
              )}:${String(date.getMinutes()).padStart(2, "0")}:${String(
                date.getSeconds()
              ).padStart(2, "0")}`;
              return `${formattedDate} (Time: ${time})`;
            },
          },
          {
            field: "departmentName",
            headerName: t("text.DepartmentName"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
          },

          {
            field: "vehicleTypename",
            headerName: t("text.VehicleTypeName"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
          },

          {
            field: "kmPerLitre",
            headerName: t("text.kmPerLitre"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",

            align: "right",
            headerAlign: "right",
            valueFormatter: ({ value }) => (value ? value.toFixed(2) : ""),
          },

          {
            field: "ignition",
            headerName: t("text.Ignition"),
            flex: 0.5,
            // headerClassName: "MuiDataGrid-colCell",
            cellClassName: "wrap-text",
            renderCell: (params) => (
              <span
                onClick={() => {
                  if (params.row.ignition === "On") {
                    IgnitionData(true);
                  } else if (params.row.ignition === "Off") {
                    IgnitionData(false);
                  }
                }}
                style={{
                  color: "blue",
                  textDecoration: "underline",
                  cursor: "pointer",
                }}
              >
                {params.value}
              </span>
            ),
          },

          {
            field: "distance",
            headerName: t("text.Distance"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
            align: "right",
            headerAlign: "right",
            valueFormatter: ({ value }) => (value ? value.toFixed(2) : ""),
            cellClassName: "wrap-text",
          },
        ];
        setColumns3(columns2 as any);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const adjustedColumns3 = columns3.map((column: any) => ({
    ...column,
  }));

  return (
    <div style={{ maxWidth: '100%' }}>

      <Box maxWidth="100%" marginTop={10}>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ width: "100%" }}
        >
          {isLoading1 ? (
            <Skeleton
              variant="rectangular"
              height={70}
              sx={{
                bgcolor: "rgba(235, 242, 245, 0.5)",
                borderRadius: "5px",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
                width: "100%",
              }}
            />
          ) : (
            <Card
              sx={{
                backgroundColor: "rgba(235, 242, 245, 0.8)",
                overflowX: "auto",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                borderRadius: "5px",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
                position: "relative",
                top: 0,
              }}
            >
              <CardContent
                sx={{
                  width: "100%",
                  overflowX: "auto",
                  display: "flex",
                  flexWrap: "nowrap",
                }}
              >
                <motion.div
                  initial={{ opacity: 0.8, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ width: "100%" }}
                >
                  <Box
                    sx={{
                      overflowX: "auto",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: "100%",
                      flexWrap: "nowrap",
                    }}
                  >
                    {isLoading1 ? (
                      <Skeleton variant="rectangular" width="100%" height={40} />
                    ) : (
                      <Tabs
                        value={value}
                        onChange={handleTab}
                        indicatorColor="primary"
                        textColor="primary"
                        variant="scrollable"
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: "20px",
                          maxWidth: "max-content",
                        }}
                      >
                        {items.map((item) => (
                          <Tab
                            key={item.id}
                            icon={item.icon}
                            label={
                              isLoading2 ? (
                                <Skeleton variant="text" width={60} />
                              ) : (
                                <span style={{ fontWeight: 200 }}>{item.text}</span>
                              )
                            }
                            iconPosition="start"
                            sx={{
                              fontWeight: 500,
                              fontSize: "15px",
                              whiteSpace: "nowrap",
                              flexShrink: 0,
                            }}
                          />
                        ))}
                      </Tabs>
                    )}
                  </Box>
                </motion.div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </Box>

      <div
        style={{
          padding: "-5px 5px",
          backgroundColor: "#ffffff",
          borderRadius: "5px",
          border: "1 px solid red",
          marginTop: "5px",
        }}
      >
        <CardContent>
          {value === 1 && <Tracking />}
          {value === 2 && <Geofacing />}
          {value === 3 && <Kudaghar />}
          {value === 4 && <VehicleHistory />}
          {value === 5 && <VehicleTravelled />}
        </CardContent>
      </div>

      {/* /////////////////////////////////////    Zone   ////////////////////////////////////////////// */}

      {value === 0 && (
        <div >
          <Grid
            container
            spacing={2}
            style={{
              // backgroundColor:'red',
              marginTop: "1vh",
            }}
          >
            <Grid xs={12} sm={4} md={4} item>
              <motion.div
                initial="hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card
                  elevation={4}
                  style={{
                    marginLeft: "1%",
                    border: ".5px solid transparent",
                    borderRadius: "10px",
                  }}
                >


                  <Grid
                    style={{
                      width: "100%",
                      height: "50vh",
                      backgroundColor: "#e9f4f7",

                    }}
                  >
                    <Box sx={{
                      width: "100%",
                      height: "40vh",
                      // justifyContent: "center",
                      alignItems: "center",
                      // backgroundColor: "green",
                      // backgroundColor: "#e9f4f7",
                      display: "flex",
                      flexDirection: "column",
                    }}>

                      <Typography
                        variant="h6"

                        component="div"
                        sx={{
                          width: "100%",
                          padding: "17px",
                          background: "#7fd1eb",
                          marginBottom: "6.5%",
                          textAlign: 'center',
                        }}
                      >
                        Zone
                      </Typography>

                      {/* <Box
                      sx={{
                        display: "flex",
                        backgroundColor:'red',
                        justifyContent: "center",
                        alignItems: "center",
                        flexGrow: 1,
                        marginBottom: '8%',
                      }}
                    > */}

                      {/* {chartData && chartData.length > 0 ? ( */}
                      <PieChart

                        series={[
                          {
                            data: chartData && chartData.length > 0 ?
                              chartData.map((item: any) => ({
                                id: item.id, // Ensure each item has a unique identifier
                                value: item.value, // Assuming each data item has a value field
                                label: item.label, // Label for the chart item
                              })) : [
                                {
                                  id: "no-data",
                                  value: 1,
                                  label: "No Data",
                                },
                              ],
                            // highlightScope: {
                            //   faded: "global",
                            //   highlighted: "item",
                            // },
                            // faded: {
                            //   innerRadius: 30,
                            //   additionalRadius: -30,
                            //   color: "gray",
                            // },
                          },
                        ]}
                        height={225}
                        onItemClick={(e: any, d: any) => {
                          const clickedData = chartData[d.dataIndex]; // Get the clicked data item
                          zoneModal(clickedData);
                          setVisible(true);
                        }}
                      />
                      {/* ) : (
                        <PieChartShimmer />
                        // <Typography variant="body2" color="textSecondary" >
                        //   No data found
                        // </Typography>
                      )} */}
                      {/* </Box> */}

                    </Box>
                  </Grid>
                </Card>
              </motion.div>
            </Grid>
            {/* /////////////////////////////////////    Vehicles Ignition Status   ////////////////////////////////////////////// */}

            <Grid item xs={12} sm={4} md={4}>
              <motion.div initial="hidden" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Card
                  elevation={4}
                  sx={{
                    marginLeft: "1%",
                    border: "0.5px solid transparent",
                    borderRadius: "10px",
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      height: "50vh",
                      backgroundColor: "#e9f4f7",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Title */}
                    <Typography
                      variant="h6"
                      component="div"
                      sx={{
                        padding: "17px",
                        background: "#7fd1eb",
                        // marginBottom: "4.5%",
                        textAlign: "center",
                      }}
                    >
                      Vehicles Ignition Status
                    </Typography>

                    {/* Chart */}
                    <Box
                      sx={{
                        display: "flex",
                        // backgroundColor:'red',
                        justifyContent: "center",
                        alignItems: "center",
                        flexGrow: 1,
                        marginBottom: '11%',
                      }}
                    >
                      {/* {labelsData && labelsData.length > 0 ? ( */}
                      <PieChart
                        series={[{
                          data: chartData && chartData.length > 0 ? labelsData : [{
                            id: "no-data",
                            value: 1,
                            label: "No Data",
                          },]
                        }]}
                        // width={300}
                        height={220}

                        onItemClick={(e: any, d: any) => {
                          const clickedData = labelsData[d.dataIndex];
                          if (clickedData.label === "On") {
                            IgnitionData(true);
                          } else if (clickedData.label === "Off") {
                            IgnitionData(false);
                          }
                        }}
                      />
                      {/* ) : (
                        <PieChartShimmer />
                        // <Typography variant="body2" color="textSecondary" >
                        //   No data found
                        // </Typography>
                      )} */}
                    </Box>
                  </Box>
                </Card>
              </motion.div>
            </Grid>

            {/* /////////////////////////////////////    Vehicles Running Status   ////////////////////////////////////////////// */}

            <Grid xs={12} sm={4} md={4} item>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card
                  elevation={4}
                  sx={{
                    marginLeft: "1%",
                    border: { xs: "0.03125rem solid transparent", sm: "0.0625rem solid transparent" },
                    borderRadius: { xs: "0.3125rem", sm: "0.5rem", md: "0.625rem", lg: "0.75rem" },

                  }}
                >
                  <Grid
                    sx={{
                      width: "100%",
                      height: "50vh",
                      backgroundColor: "#e9f4f7",
                      // backgroundColor: "red",
                      overflow: "auto",
                    }}
                  >
                    <Typography
                      variant="h6"
                      component="div"
                      sx={{
                        padding: "17px",
                        background: "#7fd1eb",
                        textAlign: "center",
                      }}
                    >
                      Vehicles Running Status
                    </Typography>

                    <div style={{ padding: "5px" }}>
                      {isLoading1 ? (
                        <>
                          <Skeleton variant="text" height={30} width="50%" />
                          <Skeleton variant="rectangular" height={20} width="100%" />
                          <Skeleton variant="text" height={30} width="50%" />
                          <Skeleton variant="rectangular" height={20} width="100%" />
                          <Skeleton variant="text" height={30} width="50%" />
                          <Skeleton variant="rectangular" height={20} width="100%" />
                          <Skeleton variant="rectangular" height={20} width="100%" />
                          <Skeleton variant="rectangular" height={20} width="100%" />
                        </>
                      ) : (
                        <>
                          {/* Running Status */}
                          <Typography
                            variant="h5"
                            sx={{
                              color: "green",
                              cursor: "pointer",
                              transition: "color 0.3s ease-in-out, transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                              "&:hover": { color: "darkgreen" },
                              "&:active": {
                                transform: "scale(0.95)",
                                boxShadow: "0px 4px 10px rgba(0, 128, 0, 0.4)",
                              },
                            }}
                            onClick={() => runningData("running")}
                          >
                            Running: {isRunn} (
                            {isRunn && totalVeh
                              ? Math.round((isRunn / totalVeh) * 100)
                              : 0
                            }%)

                          </Typography>
                          <ProgressBar
                            completed={runningProgress}
                            bgColor="green"
                            animateOnRender
                            labelAlignment="left"
                            labelColor="black"
                          //  style={{minWidth:'30px'}}
                          />

                          {/* Idle Status */}
                          <Typography
                            variant="h5"
                            sx={{
                              color: "#e3be29",
                              cursor: "pointer",
                              "&:hover": { color: "#d4a721" },
                            }}
                            onClick={() => runningData("idle")}
                          >
                            Idle: {isIdle} (
                            {totalVeh > 0
                              ? Math.round((isIdle / totalVeh) * 100)
                              : 0
                            }%)

                          </Typography>
                          <ProgressBar
                            completed={idleProgress}
                            bgColor="#e3be29"
                            animateOnRender
                            labelAlignment="left"
                            labelColor="black"
                          />

                          {/* Stop Status */}
                          <Typography
                            variant="h5"
                            sx={{
                              color: "#f04848",
                              cursor: "pointer",
                              "&:hover": { color: "#d13030" },
                            }}
                            onClick={() => runningData("stop")}
                          >
                            Stop: {isStop} (
                            {totalVeh > 0
                              ? Math.round((isStop / totalVeh) * 100)
                              : 0
                            }%)

                          </Typography>
                          <ProgressBar
                            completed={stopProgress}
                            bgColor="#f04848"
                            animateOnRender
                            labelAlignment="left"
                            labelColor="black"
                          />

                          {/* Additional Info */}
                          <Typography variant="h6" fontWeight="bold" sx={{ color: "blue" }}>
                            Total Vehicle: <AnimatedNumber value={totalVeh} />
                          </Typography>

                          <Typography variant="h6" fontWeight="bold" sx={{ color: "blue" }}>
                            Total Vehicles on Road: <AnimatedNumber value={onRoadVeh} /> out of{" "}
                            <AnimatedNumber value={totalVeh} />
                          </Typography>

                          <Typography variant="h6" fontWeight="bold" sx={{ color: "blue" }}>
                            GPS Installation Status: <AnimatedNumber value={gpsStatus} /> out of{" "}
                            <AnimatedNumber value={totalVeh} />
                          </Typography>

                          <Typography variant="h6" fontWeight="bold" sx={{ color: "blue" }}>
                            Total Distance Today: <AnimatedNumber value={totalDistance} /> Km
                          </Typography>
                        </>
                      )}
                    </div>
                  </Grid>
                </Card>
              </motion.div>
            </Grid>
            {/* /////////////////////////////////////   Fuel Consumed   ////////////////////////////////////////////// */}

            <Grid xs={12} lg={6} sm={6} item style={{ marginBottom: "2px" }}>
              <Accordion
                expanded={accordionExpanded[0]}
                onChange={(e, expended) => {
                  handleAccordionToggle(0, expended);
                  // FuelconsData();
                }}
                sx={{
                  overflow: "hidden",
                  transition: "all 0.3s ease-in-out",
                }}
              >
                <AccordionSummary
                  expandIcon={<ArrowDropDownIcon />}
                  aria-controls="panel2-content"
                  id="panel2-header"
                  sx={{ backgroundColor: "#3492eb", color: "#fff" }}
                >
                  <div
                  // animate={accordionExpanded[0] ? "open" : "closed"}
                  // variants={variants}
                  // style={{ overflow: "hidden" }}
                  >

                    <Typography sx={{ fontWeight: 600, fontSize: "16px", textAlign: 'center' }}>
                      Fuel Consumed
                    </Typography>
                  </div>
                </AccordionSummary>
                <AccordionDetails style={{ background: "#f2f8fa" }}>
                  <Grid
                    item
                    xs={12}
                    container
                    spacing={2}
                    sx={{ marginTop: "5px" }}
                  >
                    <Grid item xs={12} sm={2} lg={2}>
                      <PrintIcon
                        fontSize="large"
                        sx={{ color: "blue" }}
                        onClick={() => {
                          downloadExcel();
                        }}
                      />
                    </Grid>

                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={getTop}
                          onChange={(e) => {
                            setGetTop(e.target.checked);
                            setTimeout(() => { }, 500);
                          }}
                        />
                      }
                      label="Get Top 10 Records"
                    />

                    <Grid item xs={12} sm={12} lg={12}>
                      {isLoading1 ? (
                        <ListSkeleton rows={5} />
                      ) : (
                        <>
                          {zones1 && zones1.length > 0 ? (

                            <DataGrid
                              rows={zones1}
                              columns={adjustedColumns1}
                              rowSpacingType="border"
                              disableRowSelectionOnClick
                              autoHeight={false}
                              slots={{
                                toolbar: GridToolbar,
                              }}
                              pageSizeOptions={[5, 10, 25, 50, 100].map(
                                (size) => ({
                                  value: size,
                                  label: `${size}`,
                                })
                              )}
                              initialState={{
                                pagination: {
                                  paginationModel: { pageSize: 5 },
                                },
                              }}
                              slotProps={{
                                toolbar: {
                                  showQuickFilter: true,
                                },
                              }}
                              sx={{
                                border: 0,
                                height: SAAS_DATA_GRID_HEIGHT_PX,
                                "& .MuiDataGrid-columnHeaders": {
                                  backgroundColor: "#42b6f5", // Header background color
                                  color: "white", // Header text color
                                },
                                "& .MuiDataGrid-columnHeaderTitle": {
                                  color: "white", // Header title text color
                                },
                              }}
                            />
                          ) : (
                            <EmptyState
                              title="No data"
                              description="Try adjusting filters or refreshing the dashboard."
                            />
                          )}
                        </>
                      )}
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
              <br />
            </Grid>

            {/* /////////////////////////////////////   Long Idle Vehicle   ////////////////////////////////////////////// */}


            <Grid xs={12} lg={6} sm={6} item style={{ marginBottom: "2px" }} >
              <Accordion
                expanded={accordionExpanded[1]}
                onChange={(e, expended) => {
                  handleAccordionToggle(1, expended);
                  // IdleData();
                }}
              >
                <AccordionSummary
                  expandIcon={<ArrowDropDownIcon />}
                  aria-controls="panel2-content"
                  id="panel2-header"
                  sx={{ backgroundColor: "#3492eb", color: "#fff" }}
                >
                  <Typography sx={{ fontWeight: 600, fontSize: "16px", textAlign: 'center' }}>
                    Long Idle Vehicle
                  </Typography>
                </AccordionSummary>
                <AccordionDetails style={{ background: "#f2f8fa" }}>
                  <Grid
                    item
                    xs={12}
                    container
                    spacing={2}
                    sx={{ marginTop: "5px" }}
                  >
                    <Grid item xs={12} sm={2} lg={2}>
                      <PrintIcon
                        fontSize="large"
                        sx={{ color: "blue" }}
                        onClick={() => {
                          downloadExcel1();
                        }}
                      />
                    </Grid>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={getTop1}
                          onChange={(e) => {
                            setGetTop1(e.target.checked);
                            //FuelconsData();
                          }}
                        />
                      }
                      label="Get Top 10 Records"
                    />

                    <Grid item xs={12} sm={12} lg={12}>
                      {isLoading2 ? (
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
                        <>
                          {zones2 && zones2.length > 0 ? (

                            <DataGrid
                              rows={zones2}
                              columns={adjustedColumns2}
                              rowSpacingType="border"
                              disableRowSelectionOnClick
                              autoHeight={false}
                              slots={{
                                toolbar: GridToolbar,
                              }}
                              pageSizeOptions={[5, 10, 25, 50, 100].map(
                                (size) => ({
                                  value: size,
                                  label: `${size}`,
                                })
                              )}
                              initialState={{
                                pagination: {
                                  paginationModel: { pageSize: 5 },
                                },
                              }}
                              slotProps={{
                                toolbar: {
                                  showQuickFilter: true,
                                },
                              }}
                              sx={{
                                border: 0,
                                "& .MuiDataGrid-columnHeaders": {
                                  backgroundColor: `var(--grid-headerBackground)`,
                                  color: `var(--grid-headerColor)`,
                                  position: "sticky",
                                  top: 0,
                                  zIndex: 1,
                                },
                                "& .MuiDataGrid-columnHeaderTitle": {
                                  color: "white",
                                },
                                "& .MuiDataGrid-cell": {
                                  whiteSpace: "normal",
                                  wordWrap: "break-word",
                                  overflowWrap: "break-word",
                                },
                                height: SAAS_DATA_GRID_HEIGHT_PX,
                                // width:450,
                                //overflowX: "auto",
                              }}
                            />
                          ) : (
                            <EmptyState
                              title="No data"
                              description="Try adjusting filters or refreshing the dashboard."
                            />
                          )}
                        </>
                      )}
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
              <br />
            </Grid>

            {/* /////////////////////////////////////    Today Vehicle Status   ////////////////////////////////////////////// */}


            <Grid xs={12} lg={12} sm={12} item style={{ marginBottom: "0" }}>
              <Accordion
                expanded={accordionExpanded[2]}
                onChange={(e, expended) => {
                  handleAccordionToggle(2, expended);
                  //TodayVData();
                }}
              >
                <AccordionSummary
                  expandIcon={<ArrowDropDownIcon />}
                  aria-controls="panel2-content"
                  id="panel2-header"
                  sx={{ backgroundColor: "#3492eb", color: "#fff" }}
                >
                  <Typography style={{ fontWeight: 600, fontSize: "16px" }}>
                    Today Vehicle Status
                  </Typography>
                </AccordionSummary>
                <AccordionDetails style={{ background: "#f2f8fa" }}>
                  <Grid
                    item
                    xs={12}
                    container
                    spacing={2}
                    sx={{ marginTop: "5px" }}
                  >
                    <Grid item xs={12} sm={12} lg={12}>
                      {isLoading3 ? (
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
                        <>
                          {zones3 && zones3.length > 0 ? (
                            <DataGrid
                              rows={zones3}
                              columns={adjustedColumns3}
                              rowSpacingType="border"
                              disableRowSelectionOnClick
                              autoHeight={false}
                              slots={{
                                toolbar: GridToolbar,
                              }}
                              pageSizeOptions={[5, 10, 25, 50, 100].map(
                                (size) => ({
                                  value: size,
                                  label: `${size}`,
                                })
                              )}
                              initialState={{
                                pagination: {
                                  paginationModel: { pageSize: 5 },
                                },
                              }}
                              slotProps={{
                                toolbar: {
                                  showQuickFilter: true,
                                },
                              }}
                              sx={{
                                border: 0,
                                height: SAAS_DATA_GRID_HEIGHT_PX,
                                "& .MuiDataGrid-columnHeaders": {
                                  backgroundColor: "#42b6f5", // Header background color
                                  color: "white", // Header text color
                                },
                                "& .MuiDataGrid-columnHeaderTitle": {
                                  color: "white", // Header title text color
                                },
                                "& .MuiDataGrid-cell": {
                                  whiteSpace: "normal", // Ensure text wraps inside the cell
                                  wordWrap: "break-word", // Break words to avoid overflow
                                  overflowWrap: "break-word", // Ensure long words wrap correctly
                                },
                              }}
                            />
                          ) : (
                            <EmptyState
                              title="No data"
                              description="Try adjusting filters or refreshing the dashboard."
                            />
                          )}
                        </>
                      )}
                    </Grid>

                    {currentMap && (
                      <Grid item xs={12} sm={12} lg={12}>
                        <div
                          style={{
                            border: "1px solid black",
                            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
                          }}
                        >
                          <LoadScript googleMapsApiKey="AIzaSyDxp8MamOh_0gBNHBq4m3bgCIgksc4YYgQ">
                            <GoogleMap
                              mapContainerStyle={containerStyle}
                              center={center}
                              zoom={70} // Default zoom, will be adjusted by `fitBounds`
                              onLoad={(map: any) => (mapRef.current = map)}
                            >
                              {vehicles && Array.length > 0 && vehicles.map((vehicle: any, index: any) => (
                                <Marker
                                  key={vehicle?.id}
                                  position={{
                                    lat: vehicle?.lat,
                                    lng: vehicle?.lng,
                                  }}
                                  icon={{
                                    url: vehicle?.icon,
                                    scaledSize: new window.google.maps.Size(
                                      50,
                                      50
                                    ),
                                    origin: new window.google.maps.Point(0, 0),
                                    anchor: new window.google.maps.Point(25, 25),
                                  }}

                                  label={{
                                    text: `${index + 1}`, // Or display vehicle number, like `${vehicle.vehicleNo}`
                                    fontSize: "14px", // Customize font size
                                    fontWeight: "bold", // Customize font weight
                                    color: "#fff", // Customize text color

                                  }}
                                  onMouseOver={() =>
                                    handleMarkerMouseOver(vehicle)
                                  } // Show vehicle number on hover
                                  onMouseOut={handleMarkerMouseOut} // Hide info window on hover out
                                >
                                  {activeVehicle &&
                                    activeVehicle.id === vehicle.id && (
                                      <InfoWindow>
                                        <div>
                                          <div>
                                            <strong>Speed: </strong>
                                            {vehicle.speed}
                                          </div>

                                          <div>
                                            <strong>Near By: </strong>
                                            {vehicle.nearme}
                                          </div>

                                          <div>
                                            <strong>Vehicle No: </strong>
                                            {vehicle.vehicleNo}
                                          </div>

                                          <div>
                                            <strong>Distance: </strong>
                                            {vehicle.distance}
                                          </div>

                                          <div>
                                            <strong>Date & Time: </strong>
                                            {vehicle.tracktime}
                                          </div>
                                        </div>
                                      </InfoWindow>
                                    )}
                                </Marker>
                              ))}

                              <Polyline
                                path={vehicles.map((vehicle: any) => ({ lat: vehicle.lat, lng: vehicle.lng }))}
                                options={{
                                  strokeColor: "#6190c9",
                                  strokeOpacity: 1,
                                  strokeWeight: 3,

                                }}
                              />
                            </GoogleMap>
                          </LoadScript>
                        </div>
                      </Grid>
                    )}
                  </Grid>
                </AccordionDetails>
              </Accordion>

              <br />
            </Grid>

            {/* /////////////////////////////////////   Probable Wire Tempering   ////////////////////////////////////////////// */}


            <Grid xs={12} lg={6} sm={6} item style={{ marginBottom: "0px" }}>
              <Accordion
                expanded={accordionExpanded[3]}
                onChange={(e, expended) => {
                  handleAccordionToggle(3, expended);
                  //fetchZonesData();
                }}
              >
                <AccordionSummary
                  expandIcon={<ArrowDropDownIcon />}
                  aria-controls="panel2-content"
                  id="panel2-header"
                  sx={{ backgroundColor: "#3492eb", color: "#fff" }}
                >
                  <Typography style={{ fontWeight: 600, fontSize: "16px" }}>
                    Probable Wire Tempering
                  </Typography>
                </AccordionSummary>
                <AccordionDetails style={{ background: "#f2f8fa" }}>
                  <Grid
                    item
                    xs={12}
                    container
                    spacing={2}
                    sx={{ marginTop: "5px" }}
                  >
                    <Grid item xs={12} sm={12} lg={12}>
                      {isLoading ? (
                        <ListSkeleton rows={4} />
                      ) : (
                        <>
                          {zones && zones.length > 0 ? (
                            <DataGrid
                              rows={zones}
                              columns={adjustedColumns}
                              rowSpacingType="border"
                              disableRowSelectionOnClick
                              autoHeight={false}
                              slots={{
                                toolbar: GridToolbar,
                              }}
                              pageSizeOptions={[5, 10, 25, 50, 100].map(
                                (size) => ({
                                  value: size,
                                  label: `${size}`,
                                })
                              )}
                              initialState={{
                                pagination: {
                                  paginationModel: { pageSize: 5 },
                                },
                              }}
                              slotProps={{
                                toolbar: {
                                  showQuickFilter: true,
                                },
                              }}
                              sx={{
                                border: 0,
                                height: SAAS_DATA_GRID_HEIGHT_PX,
                                "& .MuiDataGrid-columnHeaders": {
                                  backgroundColor: "#42b6f5", // Header background color
                                  color: "white", // Header text color
                                },
                                "& .MuiDataGrid-columnHeaderTitle": {
                                  color: "white", // Header title text color
                                },
                              }}
                            />
                          ) : (
                            <EmptyState
                              title="No data"
                              description="Try adjusting filters or refreshing the dashboard."
                            />
                          )}
                        </>
                      )}
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
              <br />
            </Grid>

            {/* /////////////////////////////////////   Vehicle Status   ////////////////////////////////////////////// */}

            <Grid xs={12} lg={12} sm={12} item>

              <Dialog
                open={isModal}
                onClose={handleClose}
                fullWidth
                maxWidth="lg"
                sx={{
                  "& .MuiDialogContent-root": {
                    padding: "20px",
                    height: "400px",
                    overflow: "hidden",
                  },
                }}
              >
                <DialogTitle
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px",
                    backgroundColor: `var(--grid-headerBackground)`,
                    color: `var(--grid-headerColor)`,
                  }}
                >
                  <Typography variant="h6" style={{ color: "#ffff" }}>
                    Vehicle Status :{" "}
                    <span style={{ color: "#474d54", fontWeight: "bold" }}>
                      {isStatus1}
                    </span>
                  </Typography>
                  <IconButton
                    edge="end"
                    onClick={handleClose}
                    sx={{
                      color: `var(--grid-headerColor)`,
                    }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent>
                  <Grid
                    item
                    xs={12}
                    container
                    spacing={2}
                    sx={{
                      padding: "20px",
                      height: "400px",
                      // overflow: "hidden",
                    }}
                  >
                    <Grid item sm={12} lg={12} xs={12}>
                      {isLoading4 ? (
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
                        <>
                          {zones4 && zones4.length > 0 ? (
                            <DataGrid
                              rows={zones4}
                              columns={adjustedColumns4}
                              rowSpacingType="border"
                              disableRowSelectionOnClick
                              autoHeight={false}
                              slots={{
                                toolbar: GridToolbar,
                              }}
                              pageSizeOptions={[5, 10, 25, 50, 100].map(
                                (size) => ({
                                  value: size,
                                  label: `${size}`,
                                })
                              )}
                              initialState={{
                                pagination: { paginationModel: { pageSize: 5, page: 0 } },
                              }}
                              slotProps={{
                                toolbar: {
                                  showQuickFilter: true,
                                },
                              }}
                              sx={{
                                border: 0,
                                "& .MuiDataGrid-columnHeaders": {
                                  backgroundColor: `var(--grid-headerBackground)`,
                                  color: `var(--grid-headerColor)`,
                                  position: "sticky",
                                  top: 0,
                                  zIndex: 1,
                                },
                                "& .MuiDataGrid-columnHeaderTitle": {
                                  color: "white",
                                },
                                "& .MuiDataGrid-cell": {
                                  whiteSpace: "normal",
                                  wordWrap: "break-word",
                                  overflowWrap: "break-word",
                                },

                                height: SAAS_DATA_GRID_HEIGHT_PX,

                              }}
                            />
                          ) : (
                            <EmptyState
                              title="No data"
                              description="Try adjusting filters or refreshing the dashboard."
                            />
                          )}
                        </>
                      )}
                    </Grid>
                  </Grid>
                </DialogContent>
              </Dialog>
            </Grid>

            {/* /////////////////////////////////////   Vehicle Ignition   ////////////////////////////////////////////// */}


            <Grid xs={12} lg={12} sm={12} item>
              <Dialog
                open={isModal1}
                onClose={handleClose1}
                fullWidth
                maxWidth="lg"
                sx={{
                  "& .MuiDialogContent-root": {
                    // padding: "20px",


                    overflow: "hidden",
                    // marginBottom: "2vh"
                  },
                  height: "90%",
                  // backgroundColor: "red"
                  // maxHeight: "500px",
                }}

              >
                <DialogTitle
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px",
                    backgroundColor: `var(--grid-headerBackground)`,
                    // backgroundColor: "yellow",
                    color: `var(--grid-headerColor)`,
                    overflow: "hidden",



                  }}
                >
                  <Typography variant="h6" style={{ color: "#ffff", display: "flex", alignItems: "center", fontWeight: 400 }}>
                    Vehicle Ignition :{" "}
                    &nbsp;
                    <span style={isStatus === "On" ? { color: "green", fontWeight: 600 } : { color: "red", fontWeight: 600 }}>
                      {isStatus}
                    </span>
                  </Typography>
                  <IconButton
                    edge="end"
                    onClick={handleClose1}
                    sx={{
                      color: `var(--grid-headerColor)`,
                    }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent>
                  <Grid
                    item
                    xs={12}
                    container
                    spacing={2}
                    sx={{
                      padding: "20px",
                      height: "400px",
                      overflow: "hidden",
                    }}
                  >
                    <Grid item sm={12} lg={12} xs={12}>
                      {isLoading5 ? (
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
                        <>
                          {zones5 && zones5.length > 0 ? (
                            <DataGrid
                              rows={zones5}
                              columns={adjustedColumns5}
                              rowSpacingType="border"
                              disableRowSelectionOnClick
                              autoHeight={false}
                              slots={{
                                toolbar: GridToolbar,
                              }}
                              pageSizeOptions={[5, 10, 25, 50, 100].map(
                                (size) => ({
                                  value: size,
                                  label: `${size}`,
                                })
                              )}
                              initialState={{
                                pagination: { paginationModel: { pageSize: 5, page: 0 } },
                              }}
                              slotProps={{
                                toolbar: {
                                  showQuickFilter: true,
                                },
                              }}
                              sx={{
                                border: 0,
                                "& .MuiDataGrid-columnHeaders": {
                                  backgroundColor: `var(--grid-headerBackground)`,
                                  color: `var(--grid-headerColor)`,
                                  position: "sticky",
                                  top: 0,
                                  zIndex: 1,
                                },
                                "& .MuiDataGrid-columnHeaderTitle": {
                                  color: "white",
                                },
                                "& .MuiDataGrid-cell": {
                                  whiteSpace: "normal",
                                  wordWrap: "break-word",
                                  overflowWrap: "break-word",
                                },
                                height: SAAS_DATA_GRID_HEIGHT_PX,
                                overflowY: "hidden",
                              }} />
                          ) : (
                            <EmptyState
                              title="No data"
                              description="Try adjusting filters or refreshing the dashboard."
                            />
                          )}
                        </>
                      )}
                    </Grid>
                  </Grid>
                </DialogContent>
              </Dialog>
            </Grid>

            {/* /////////////////////////////////////      ////////////////////////////////////////////// */}


            <Grid xs={12} lg={12} sm={12} item>
              <Dialog
                open={isVisible}
                onClose={handleClose2}
                fullWidth
                maxWidth="lg"
                sx={{
                  "& .MuiDialogContent-root": {
                    // padding: "20px",


                    overflow: "hidden",
                    // marginBottom: "2vh"
                  },
                  height: "90%",
                  // backgroundColor: "red"
                  // maxHeight: "500px",
                }}
              >
                <DialogTitle
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px",
                    backgroundColor: `var(--grid-headerBackground)`,

                    color: `var(--grid-headerColor)`,
                  }}
                >
                  <Typography variant="h6" style={{ color: "#ffff" }}>
                    <span style={{ color: "#474d54", fontWeight: "bold" }}>
                      {isLabel}
                    </span>
                  </Typography>
                  <IconButton
                    edge="end"
                    onClick={handleClose2}
                    sx={{
                      color: `var(--grid-headerColor)`,
                    }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent>
                  <Grid
                    item
                    xs={12}
                    container
                    spacing={2}

                    sx={{
                      padding: "20px",
                      height: "400px",
                      overflow: "hidden",
                    }}
                  //sx={{ marginTop: "2%" }}
                  >
                    <Grid item sm={12} lg={12} xs={12}>
                      {isLoading9 ? (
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
                        <>
                          {zones9 && zones9.length > 0 ? (
                            <DataGrid
                              rows={zones9}
                              columns={adjustedColumns10}
                              rowSpacingType="border"
                              disableRowSelectionOnClick
                              autoHeight={false}
                              slots={{
                                toolbar: GridToolbar,
                              }}
                              pageSizeOptions={[5, 10, 25, 50, 100].map(
                                (size) => ({
                                  value: size,
                                  label: `${size}`,
                                })
                              )}
                              initialState={{
                                pagination: { paginationModel: { pageSize: 5, page: 0 } },
                              }}
                              slotProps={{
                                toolbar: {
                                  showQuickFilter: true,
                                },
                              }}
                              sx={{
                                border: 0,
                                "& .MuiDataGrid-columnHeaders": {
                                  backgroundColor: `var(--grid-headerBackground)`,
                                  color: `var(--grid-headerColor)`,
                                  position: "sticky",
                                  top: 0,
                                  zIndex: 1,
                                },
                                "& .MuiDataGrid-columnHeaderTitle": {
                                  color: "white",
                                },
                                "& .MuiDataGrid-cell": {
                                  whiteSpace: "normal",
                                  wordWrap: "break-word",
                                  overflowWrap: "break-word",
                                },
                                height: SAAS_DATA_GRID_HEIGHT_PX,
                                overflowY: "auto",
                              }}
                            />
                          ) : (
                            <EmptyState
                              title="No data"
                              description="Try adjusting filters or refreshing the dashboard."
                            />
                          )}
                        </>
                      )}
                    </Grid>
                  </Grid>
                </DialogContent>
              </Dialog>
            </Grid>

            {/* <Grid xs={12} lg={12} sm={12} item>
              <VehicleComponent
                open={vehicleDrawer}
                onClose={() => {
                  setVehicleDrawer(false);
                }}
                itemId={itemId}
              />
            </Grid> */}
          </Grid>
        </div>
      )}
    </div>
  );
}