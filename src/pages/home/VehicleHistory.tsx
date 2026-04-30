import React, { useEffect, useRef, useState } from "react";
import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";import { useNavigate } from "react-router-dom";
import {
  Card,
  Grid,
  CardContent,
  Typography,
  Divider,
  Switch,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Stack,
  Paper,
  CircularProgress,
  Select,
  MenuItem,
  Radio,
  FormLabel,
  Autocomplete,
  Checkbox,
  ListItemText,
  RadioGroup,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import api from "../../utils/Url";
import Box from "@mui/material/Box";

import { toast } from "react-toastify";
import {
  GoogleMap,
  InfoWindow,
  LoadScript,
  Marker,
  Polyline,
} from "@react-google-maps/api";
import CustomLabel from "../../CustomLable";
import { styled } from "@mui/material/styles";;
import { useFormik } from "formik";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";




const containerStyle = {
  width: "100%",
  height: "500px",
};

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

const sppeddata = [
  { value: 1, label: "1x" },
  { value: 2, label: "2x" },
  { value: 3, label: "3x" },
  { value: 4, label: "4x" },
];

export default function VehicleHistory() {
  const { t } = useTranslation();

  const [isType, setType] = useState<any>([
    { value: "-1", label: t("text.VehicleType") },
  ]);

  const [isLoading, setIsLoading] = useState(true);

  const [isMap, setMap] = useState<any>(false);

  const [vNo, setVNo] = useState<any>("");

  const navigate = useNavigate();



  useEffect(() => {
    getVehicleNo();
  }, []);

  const [VehicleNos, setVehicleNos] = useState<any>([
    { value: "-1", label: t("text.VehicleNo") },
  ]);

  const getVehicleNo = () => {
    const collectData = {
      orderby: "",
      pageNo: 0,
      pageSize: 0,
      intnotnullvalue1: 0,
      userId: "",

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
      data: "",
      success: true,
      error: "",
      selectPerindex: 0,
      show: true,
    };
    api.post(`Dashboard/GetvVehicleNo`, collectData).then((res) => {
      const arr = res?.data?.data.map((item: any) => ({
        label: item.vehicleNo,
        value: item.vehicleNo,
      }));
      setVehicleNos(arr);
    });
  };

  const formatTrackTime = (tracktime: string) => {
    const trackTime = new Date(tracktime);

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

  // Fetch the vehicle data from API
  const getMapData = () => {
    const collectData = {
      where: vNo ? vNo : "",
      orderby: "",
      pageNo: 0,
      pageSize: 0,
      intnotnullvalue1: 0,
      userId: "",
      parameterValues: [""],
      str1: "",
      str2: "",
      str3: "",
      str4: formik.values.trackDate,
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
      data: "",
      success: true,
      error: "",
      selectPerindex: 0,
      show: true,
    };

    api
      .post(`vVehicletrackHis/GetvVehicletrackHis`, collectData)
      .then((res) => {
        const arr = res?.data?.data?.map((item: any) => ({
          vehicleNo: item?.vehicleNo,
          lat: item.lattitude,
          lng: item.longitude,
          id: item.id,
          speed: item.speed,
          tracktime: item.trackTime ? formatTrackTime(item.trackTime) : "__",
          empMobileNo: item.empMobileNo,
          empName: item.empName,
          // vehicleTypename: item.vehicleTypename,

          icon:
            item.speed === 0
              ? "https://png.pngtree.com/png-vector/20240128/ourmid/pngtree-red-truck-transportation-png-image_11507611.png"
              : "https://png.pngtree.com/png-vector/20240128/ourmid/pngtree-green-truck-transport-png-image_11508688.png",
        }));

        setIsLoading(false);
        setVehicles(arr);
        setCenter(calculateCenter(arr));

        if (arr?.length > 0) {
          adjustZoomLevel(arr);
        }
      });
  };

  const calculateCenter = (vehicles: any) => {
    if (vehicles?.length === 0 ) {
      return { lat: 26.447965, lng: 80.3432 }; // Default center if no vehicles
    }

    const latitudes = vehicles?.map((vehicle: any) => vehicle?.lat);
    const longitudes = vehicles?.map((vehicle: any) => vehicle?.lng);

    const avgLat =
      latitudes?.reduce((sum: any, lat: any) => sum + lat, 0) / latitudes?.length;
    const avgLng =
      longitudes?.reduce((sum: any, lng: any) => sum + lng, 0) /
      longitudes?.length;

    return { lat: avgLat, lng: avgLng }; // Return the center point
  };

  // Adjust the zoom level based on the spread of the vehicles
  const adjustZoomLevel = (vehicles: any) => {
    const bounds = new window.google.maps.LatLngBounds();

    vehicles.forEach((vehicle: any) => {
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

  const formik = useFormik({
    initialValues: {
      genderID: -1,
      genderName: "",
      genderCode: "",
      trackDate: new Date().toISOString().split("T")[0],
    },
    onSubmit: async (values) => {
      //   const response = await api.post(
      //     `Gender/AddUpdateGenderMaster`,
      //     values
      //   );
      //   try {
      //     setToaster(false);
      //     toast.success(response.data.mesg);
      //     navigate("/master/GenderMaster");
      //   } catch (error) {
      //     setToaster(true);
      //     toast.error(response.data.mesg);
      //   }
    },
  });

  return (
    <div >
      <Grid
        container
        spacing={2}
        style={{
          // backgroundColor:'red',
          marginTop: "2vh",
          justifyContent: "center",
        }}
      >
        <Grid xs={12} sm={3} md={3} item>
          <TextField
            type="date"
            id="trackDate"
            name="trackDate"
            label={
              <CustomLabel text={t("text.TrackingDate")} required={false} />
            }
            value={formik.values.trackDate}
            placeholder={t("text.TrackingDate")}
            size="small"
            fullWidth
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>
        <Grid xs={12} sm={3} md={3} item>
          <Autocomplete
            //multiple
            disablePortal
            id="combo-box-demo"
            options={VehicleNos}
            onChange={(event: any, newValue: any) => {
              console.log(newValue?.value);
              setVNo(newValue?.value);
            }}
            fullWidth
            size="small"
            //disableCloseOnSelect
            style={{ backgroundColor: "#ffff" }}
            renderInput={(params: any) => (
              <TextField
                {...params}
                label={<CustomLabel text={t("text.SelectVehicleNo")} />}
              />
            )}
          />
        </Grid>

        <Grid xs={12} sm={3} md={3} item>
          <Autocomplete
            // multiple
            disablePortal
            id="combo-box-demo"
            options={sppeddata}
            onChange={(event: any, newValue: any) => {
              console.log(newValue?.value);
            }}
            fullWidth
            size="small"
            // disableCloseOnSelect
            style={{ backgroundColor: "#ffff" }}
            renderInput={(params: any) => (
              <TextField
                {...params}
                label={<CustomLabel text={t("text.Speed")} />}
              />
            )}
          />
        </Grid>

        <Grid xs={12} sm={2} md={2} item>
          <Button
            type="submit"
            fullWidth
            startIcon={<PlayArrowIcon />}
            style={{
              backgroundColor: "var(--header-background)",
              color: "white",
            }}
            onClick={() => {
              getMapData();
              setMap(true);
            }}
          >
            Playback
          </Button>
        </Grid>

        {isMap && (
          <Grid item xs={12} sm={12} lg={12}>
            <div
              style={{
                border: "1px solid black",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
              }}
            >
              <LoadScript googleMapsApiKey="AIzaSyDxp8MamOh_0gBNHBq4m3bgCIgksc4YYgQ">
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
                <GoogleMap
                  mapContainerStyle={containerStyle}
                  center={center}
                  zoom={70} // Default zoom, will be adjusted by `fitBounds`
                  onLoad={(map: any) => (mapRef.current = map)}
                >
                  {vehicles?.map((vehicle: any, index: any) => (
                    <Marker
                      key={vehicle.id}
                      position={{ lat: vehicle.lat, lng: vehicle.lng }}
                      icon={{
                        url: vehicle.icon,
                        scaledSize: new window.google.maps.Size(50, 50),
                        origin: new window.google.maps.Point(0, 0),
                        anchor: new window.google.maps.Point(25, 25),
                      }}

                      label={{
                        text: `${index + 1}`, // Or display vehicle number, like `${vehicle.vehicleNo}`
                        fontSize: "14px", // Customize font size
                        fontWeight: "bold", // Customize font weight
                        color: "#fff", // Customize text color

                      }}
                      onMouseOver={() => handleMarkerMouseOver(vehicle)} // Show vehicle number on hover
                      onMouseOut={handleMarkerMouseOut} // Hide info window on hover out
                    >




                      {activeVehicle && activeVehicle.id === vehicle.id && (
                        <InfoWindow>
                          <div>

                            <div><strong>Serial No: </strong>{index + 1}</div>
                            <div>
                              <strong>Vehicle No: </strong>
                              {vehicle.vehicleNo}
                            </div>

                            <div>
                              <strong>Speed: </strong>
                              {vehicle.speed}
                            </div>

                            <div>
                              <strong>Date & Time: </strong>
                              {vehicle.tracktime}
                            </div>

                            <div>
                              <strong>Driver: </strong>
                              {vehicle.empName}
                            </div>

                            <div>
                              <strong>Mobile Number: </strong>
                              {vehicle.empMobileNo}
                            </div>
                          </div>
                        </InfoWindow>
                      )}



                    </Marker>
                  ))}


                  <Polyline
                    path={vehicles?.map((vehicle: any) => ({ lat: vehicle?.lat, lng: vehicle?.lng }))}
                    options={{
                      strokeColor: "#6190c9",
                      strokeOpacity: 1,
                      strokeWeight: 3,

                    }}
                  />
                </GoogleMap>
              )}
              </LoadScript>
            </div>
          </Grid>
        )}
      </Grid>
    </div>
  );
}
