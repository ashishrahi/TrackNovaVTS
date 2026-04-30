import {
   Autocomplete,
   Button,
   Card,
   CardContent,
   Grid,
   Divider,
   MenuItem,
   TextField,
   Typography,
   TextareaAutosize,
   Table,
} from "@mui/material";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useEffect, useState } from "react";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
import DeleteIcon from "@mui/icons-material/Delete";import { Navigate, useNavigate, useLocation } from "react-router-dom";
import HOST_URL from "../../../utils/Url";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import CustomLabel from "../../../CustomLable";
import api from "../../../utils/Url";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { getISTDate } from "../../../utils/Constant";
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
type Props = {};
const RosterPlanEdit = (props: Props) => {
   let navigate = useNavigate();
   const { t } = useTranslation();
   const { defaultValuestime } = getISTDate();
   const [toaster, setToaster] = useState(false);
   const [lang, setLang] = useState<Language>("en");
   const location = useLocation();
   const initialRowData = {
      "rosterID": location.state.rosterID,
      "rosterNo": location.state.rosterNo,
      "rosterDate": location.state.rosterDate,
      "fromDate": location.state.fromDate,
      "todate": location.state.todate,
      "createdBy": "",
      "updatedBy": "",
      "createdOn": defaultValuestime,
      "updatedOn": defaultValuestime,
      "rosterPlanDetail": [
         {
            "activeClass": "",
            "all": true,
            "showExisting": true,
            "isSuccess": true,
            "message": "",
            "srno": 0,
            "eScarp": true,
            "eScarpPrevValue": "string",
            "css": "string",
            "rosterDetailID": 0,
            "rosterID": 0,
            "empId": 0,
            "vehicleID": 0,
            "handheldID": 0,
            "routeID": 0,
            "createdBy": "",
            "updatedBy": "",
            "createdOn": defaultValuestime,
            "updatedOn": defaultValuestime,
            "empMaster": {
               "empid": 0,
               "empName": "",
               "empCode": "",
               "empPerAddress": "",
               "empLocalAddress": "",
               "empFatherName": "",
               "empspauseName": "",
               "empMotherName": "",
               "empMobileNo": "",
               "empStatus": "",
               "empPanNumber": "",
               "empAddharNo": "",
               "empDob": defaultValuestime,
               "empJoiningDate": defaultValuestime,
               "empretirementDate": defaultValuestime,
               "empDesignationId": 0,
               "empDeptId": 0,
               "empStateId": 0,
               "empCountryID": 0,
               "empCityId": 0,
               "empPincode": 0,
               "createdBy": "",
               "updatedBy": "",
               "createdOn": defaultValuestime,
               "updatedOn": defaultValuestime,
               "userId": "",
               "roleId": "",
               "imageFile": "",
               "signatureFile": "",
               "email": "",
               "dlno": "",
               "gender": "",
               "departmentName": "",
               "designationName": "",
               "empStateName": "",
               "empCountryName": "",
               "empCityName": "",
               "srno": 0,
               "empDepName": "",
               "registerModel": {
                  "id": "",
                  "username": "",
                  "email": "user@example.com",
                  "password": "12345678",
                  "role": ""
               },
               "userPermission": [
                  {
                     "userId": "",
                     "menuId": 0,
                     "parentId": 0,
                     "isAdd": true,
                     "isEdit": true,
                     "isDel": true,
                     "isView": true,
                     "isPrint": true,
                     "isExport": true,
                     "isRelease": true,
                     "isPost": true,
                     "menuName": "",
                     "parentMenuName": "",
                     "path": "",
                     "icon": "",
                     "displayNo": 0,
                     "parentDisplayNo": 0
                  }
               ],
               "checked": true
            },
            "itemMaster": {
               "activeClass": "",
               "all": true,
               "showExisting": true,
               "isSuccess": true,
               "message": "",
               "srno": 0,
               "eScarp": true,
               "eScarpPrevValue": "",
               "css": "",
               "itemMasterId": 0,
               "itemName": "aa",
               "itemCode": "",
               "itemTypeId": 0,
               "itemFlag": "",
               "itemCategoryId": 0,
               "unitId": 0,
               "empId": 0,
               "taxId": 0,
               "purchaseYear": 0,
               "modelNo": "",
               "serialNo": "",
               "vehicleNo": "UP78AA0001",
               "vZoneID": 0,
               "hsnCode": "",
               "chesisNo": "",
               "qcApplicable": true,
               "depreciationRate": 0,
               "createdBy": "",
               "updatedBy": "",
               "devid": "",
               "existDevid": "",
               "simNo": "",
               "simCompany": "",
               "simType": "",
               "deviceTypeId": 0,
               "existSimNo": "",
               "devidRemark": "",
               "simNoRemark": "",
               "seviceEnggCode": "",
               "simContactNo": "",
               "gpsType": "",
               "gpsid": "",
               "workType": "",
               "replacement": "",
               "repair": true,
               "zoneName": "",
               "createdOn": defaultValuestime,
               "updatedOn": defaultValuestime,
               "mileage": 0,
               "litrePerHr": 0,
               "kmPerLitre": 0,
               "fuelAlloted": 0,
               "srn": 0,
               "vehicleTypeId": 0,
               "brandTypeId": 0,
               "fuelTypeId": 0,
               "ntRecord": "",
               "vehicleWeight": 0,
               "departmentName": "",
               "designationName": "",
               "rfid": "",
               "rfid2": "",
               "deptId": 0,
               "desigId": 0,
               "speedLimit": 0,
               "contractorid": 0
            },
            "handheldMaster": {
               "activeClass": "",
               "all": true,
               "showExisting": true,
               "isSuccess": true,
               "message": "",
               "srno": 0,
               "eScarp": true,
               "eScarpPrevValue": "",
               "css": "",
               "id": 0,
               "handheldName": "",
               "handheldCode": "",
               "createdBy": "",
               "updatedBy": "",
               "createdOn": defaultValuestime,
               "updatedOn": defaultValuestime
            },
            "route": {
               "activeClass": "",
               "all": true,
               "showExisting": true,
               "isSuccess": true,
               "message": "",
               "srno": 0,
               "eScarp": true,
               "eScarpPrevValue": "",
               "css": "",
               "routeID": 0,
               "routeName": "",
               "description": "",
               "routeDate": defaultValuestime,
               "createdBy": "",
               "updatedBy": "",
               "createdOn": defaultValuestime,
               "updatedOn": defaultValuestime,
               "routeAreaDetail": [
                  {
                     "activeClass": "",
                     "all": true,
                     "showExisting": true,
                     "isSuccess": true,
                     "message": "",
                     "srno": 0,
                     "eScarp": true,
                     "eScarpPrevValue": "",
                     "css": "",
                     "routeDetailId": 0,
                     "routeID": 0,
                     "areaID": 0,
                     "createdBy": "",
                     "updatedBy": "",
                     "createdOn": defaultValuestime,
                     "updatedOn": defaultValuestime,
                     "areaWardMaster": {
                        "activeClass": "",
                        "all": true,
                        "showExisting": true,
                        "isSuccess": true,
                        "message": "",
                        "eScarp": true,
                        "eScarpPrevValue": "",
                        "css": "",
                        "areaID": 0,
                        "areaName": "",
                        "wardNumber": "",
                        "zoneID": 0,
                        "createdBy": "",
                        "updatedBy": "",
                        "createdOn": defaultValuestime,
                        "updatedOn": defaultValuestime,
                        "zoneMaster": {
                           "zoneID": 0,
                           "zoneName": "",
                           "zoneAbbrevation": "",
                           "createdBy": "",
                           "updatedBy": "",
                           "createdOn": defaultValuestime,
                           "updatedOn": defaultValuestime,
                           "srno": 0,
                           "checked": true
                        },
                        "srno": 0
                     },
                     "routeAreaBinDetail": {
                        "activeClass": "",
                        "all": true,
                        "showExisting": true,
                        "isSuccess": true,
                        "message": "",
                        "eScarp": true,
                        "eScarpPrevValue": "",
                        "css": "",
                        "routeDetailBinId": 0,
                        "routeDetailId": 0,
                        "binID": 0,
                        "routeID": 0,
                        "areaID": 0,
                        "serialNo": 0,
                        "timing": "00:00:00",
                        "createdBy": "",
                        "updatedBy": "",
                        "createdOn": defaultValuestime,
                        "updatedOn": defaultValuestime,
                        "binSelect": true,
                        "binLocation": {
                           "activeClass": "",
                           "all": true,
                           "showExisting": true,
                           "isSuccess": true,
                           "message": "",
                           "srno": 0,
                           "eScarp": true,
                           "eScarpPrevValue": "",
                           "css": "",
                           "binLocID": 0,
                           "binLocName": "",
                           "binLocCode": "",
                           "zoneID": 0,
                           "areaID": 0,
                           "rfid": "",
                           "latitude": 0,
                           "longitude": 0,
                           "locationName": "",
                           "locImage": "",
                           "description": "",
                           "createdBy": "",
                           "updatedBy": "",
                           "createdOn": "2024-11-23T13:11:06.189Z",
                           "updatedOn": "2024-11-23T13:11:06.189Z",
                           "areaWardMaster": {
                              "activeClass": "",
                              "all": true,
                              "showExisting": true,
                              "isSuccess": true,
                              "message": "",
                              "eScarp": true,
                              "eScarpPrevValue": "",
                              "css": "",
                              "areaID": 0,
                              "areaName": "",
                              "wardNumber": "",
                              "zoneID": 0,
                              "createdBy": "",
                              "updatedBy": "",
                              "createdOn": "2024-11-23T13:11:06.189Z",
                              "updatedOn": "2024-11-23T13:11:06.189Z",
                              "zoneMaster": {
                                 "zoneID": 0,
                                 "zoneName": "",
                                 "zoneAbbrevation": "",
                                 "createdBy": "",
                                 "updatedBy": "",
                                 "createdOn": "2024-11-23T13:11:06.189Z",
                                 "updatedOn": "2024-11-23T13:11:06.189Z",
                                 "srno": 0,
                                 "checked": true
                              },
                              "srno": 0
                           },
                           "zoneMaster": {
                              "zoneID": 0,
                              "zoneName": "",
                              "zoneAbbrevation": "",
                              "createdBy": "",
                              "updatedBy": "",
                              "createdOn": "2024-11-23T13:11:06.189Z",
                              "updatedOn": "2024-11-23T13:11:06.189Z",
                              "srno": 0,
                              "checked": true
                           }
                        },
                        "srno": 0
                     }
                  }
               ],
               "routeAreaBinDetail": [
                  {
                     "activeClass": "",
                     "all": true,
                     "showExisting": true,
                     "isSuccess": true,
                     "message": "",
                     "eScarp": true,
                     "eScarpPrevValue": "",
                     "css": "",
                     "routeDetailBinId": 0,
                     "routeDetailId": 0,
                     "binID": 0,
                     "routeID": 0,
                     "areaID": 0,
                     "serialNo": 0,
                     "timing": "00:00:00",
                     "createdBy": "",
                     "updatedBy": "",
                     "createdOn": "2024-11-23T13:11:06.189Z",
                     "updatedOn": "2024-11-23T13:11:06.189Z",
                     "binSelect": true,
                     "binLocation": {
                        "activeClass": "",
                        "all": true,
                        "showExisting": true,
                        "isSuccess": true,
                        "message": "",
                        "srno": 0,
                        "eScarp": true,
                        "eScarpPrevValue": "",
                        "css": "",
                        "binLocID": 0,
                        "binLocName": "",
                        "binLocCode": "",
                        "zoneID": 0,
                        "areaID": 0,
                        "rfid": "",
                        "latitude": 0,
                        "longitude": 0,
                        "locationName": "",
                        "locImage": "",
                        "description": "",
                        "createdBy": "",
                        "updatedBy": "",
                        "createdOn": "2024-11-23T13:11:06.189Z",
                        "updatedOn": "2024-11-23T13:11:06.189Z",
                        "areaWardMaster": {
                           "activeClass": "",
                           "all": true,
                           "showExisting": true,
                           "isSuccess": true,
                           "message": "",
                           "eScarp": true,
                           "eScarpPrevValue": "",
                           "css": "",
                           "areaID": 0,
                           "areaName": "",
                           "wardNumber": "",
                           "zoneID": 0,
                           "createdBy": "",
                           "updatedBy": "",
                           "createdOn": "2024-11-23T13:11:06.189Z",
                           "updatedOn": "2024-11-23T13:11:06.189Z",
                           "zoneMaster": {
                              "zoneID": 0,
                              "zoneName": "",
                              "zoneAbbrevation": "",
                              "createdBy": "",
                              "updatedBy": "",
                              "createdOn": "2024-11-23T13:11:06.189Z",
                              "updatedOn": "2024-11-23T13:11:06.189Z",
                              "srno": 0,
                              "checked": true
                           },
                           "srno": 0
                        },
                        "zoneMaster": {
                           "zoneID": 0,
                           "zoneName": "",
                           "zoneAbbrevation": "",
                           "createdBy": "",
                           "updatedBy": "",
                           "createdOn": "2024-11-23T13:11:06.189Z",
                           "updatedOn": "2024-11-23T13:11:06.189Z",
                           "srno": 0,
                           "checked": true
                        }
                     },
                     "srno": 0
                  }
               ],
               "time": "00:00:00",
               "interval": 0
            }
         }
      ],
      "srno": 0,
      "copyRoster": true
   };
   useEffect(() => {
      console.log(location.state);
   }, []);

   const formik = useFormik({
      initialValues: {
         "rosterID": location.state.rosterID,
         "rosterNo": location.state.rosterNo,
         "rosterDate": location.state.rosterDate,
         "fromDate": location.state.fromDate,
         "todate": location.state.todate,
         "createdBy": "",
         "updatedBy": "",
         "createdOn": defaultValuestime,
         "updatedOn": defaultValuestime,
         "rosterPlanDetail": [
            {
               "activeClass": "",
               "all": true,
               "showExisting": true,
               "isSuccess": true,
               "message": "",
               "srno": 0,
               "eScarp": true,
               "eScarpPrevValue": "string",
               "css": "string",
               "rosterDetailID": 0,
               "rosterID": 0,
               "empId": 0,
               "vehicleID": 0,
               "handheldID": 0,
               "routeID": 0,
               "createdBy": "",
               "updatedBy": "",
               "createdOn": defaultValuestime,
               "updatedOn": defaultValuestime,
               "empMaster": {
                  "empid": 0,
                  "empName": "",
                  "empCode": "",
                  "empPerAddress": "",
                  "empLocalAddress": "",
                  "empFatherName": "",
                  "empspauseName": "",
                  "empMotherName": "",
                  "empMobileNo": "",
                  "empStatus": "",
                  "empPanNumber": "",
                  "empAddharNo": "",
                  "empDob": defaultValuestime,
                  "empJoiningDate": defaultValuestime,
                  "empretirementDate": defaultValuestime,
                  "empDesignationId": 0,
                  "empDeptId": 0,
                  "empStateId": 0,
                  "empCountryID": 0,
                  "empCityId": 0,
                  "empPincode": 0,
                  "createdBy": "",
                  "updatedBy": "",
                  "createdOn": defaultValuestime,
                  "updatedOn": defaultValuestime,
                  "userId": "",
                  "roleId": "",
                  "imageFile": "",
                  "signatureFile": "",
                  "email": "",
                  "dlno": "",
                  "gender": "",
                  "departmentName": "",
                  "designationName": "",
                  "empStateName": "",
                  "empCountryName": "",
                  "empCityName": "",
                  "srno": 0,
                  "empDepName": "",
                  "registerModel": {
                     "id": "",
                     "username": "",
                     "email": "user@example.com",
                     "password": "12345678",
                     "role": ""
                  },
                  "userPermission": [
                     {
                        "userId": "",
                        "menuId": 0,
                        "parentId": 0,
                        "isAdd": true,
                        "isEdit": true,
                        "isDel": true,
                        "isView": true,
                        "isPrint": true,
                        "isExport": true,
                        "isRelease": true,
                        "isPost": true,
                        "menuName": "",
                        "parentMenuName": "",
                        "path": "",
                        "icon": "",
                        "displayNo": 0,
                        "parentDisplayNo": 0
                     }
                  ],
                  "checked": true
               },
               "itemMaster": {
                  "activeClass": "",
                  "all": true,
                  "showExisting": true,
                  "isSuccess": true,
                  "message": "",
                  "srno": 0,
                  "eScarp": true,
                  "eScarpPrevValue": "",
                  "css": "",
                  "itemMasterId": 0,
                  "itemName": "aa",
                  "itemCode": "",
                  "itemTypeId": 0,
                  "itemFlag": "",
                  "itemCategoryId": 0,
                  "unitId": 0,
                  "empId": 0,
                  "taxId": 0,
                  "purchaseYear": 0,
                  "modelNo": "",
                  "serialNo": "",
                  "vehicleNo": "UP78AA0001",
                  "vZoneID": 0,
                  "hsnCode": "",
                  "chesisNo": "",
                  "qcApplicable": true,
                  "depreciationRate": 0,
                  "createdBy": "",
                  "updatedBy": "",
                  "devid": "",
                  "existDevid": "",
                  "simNo": "",
                  "simCompany": "",
                  "simType": "",
                  "deviceTypeId": 0,
                  "existSimNo": "",
                  "devidRemark": "",
                  "simNoRemark": "",
                  "seviceEnggCode": "",
                  "simContactNo": "",
                  "gpsType": "",
                  "gpsid": "",
                  "workType": "",
                  "replacement": "",
                  "repair": true,
                  "zoneName": "",
                  "createdOn": defaultValuestime,
                  "updatedOn": defaultValuestime,
                  "mileage": 0,
                  "litrePerHr": 0,
                  "kmPerLitre": 0,
                  "fuelAlloted": 0,
                  "srn": 0,
                  "vehicleTypeId": 0,
                  "brandTypeId": 0,
                  "fuelTypeId": 0,
                  "ntRecord": "",
                  "vehicleWeight": 0,
                  "departmentName": "",
                  "designationName": "",
                  "rfid": "",
                  "rfid2": "",
                  "deptId": 0,
                  "desigId": 0,
                  "speedLimit": 0,
                  "contractorid": 0
               },
               "handheldMaster": {
                  "activeClass": "",
                  "all": true,
                  "showExisting": true,
                  "isSuccess": true,
                  "message": "",
                  "srno": 0,
                  "eScarp": true,
                  "eScarpPrevValue": "",
                  "css": "",
                  "id": 0,
                  "handheldName": "",
                  "handheldCode": "",
                  "createdBy": "",
                  "updatedBy": "",
                  "createdOn": defaultValuestime,
                  "updatedOn": defaultValuestime
               },
               "route": {
                  "activeClass": "",
                  "all": true,
                  "showExisting": true,
                  "isSuccess": true,
                  "message": "",
                  "srno": 0,
                  "eScarp": true,
                  "eScarpPrevValue": "",
                  "css": "",
                  "routeID": 0,
                  "routeName": "",
                  "description": "",
                  "routeDate": defaultValuestime,
                  "createdBy": "",
                  "updatedBy": "",
                  "createdOn": defaultValuestime,
                  "updatedOn": defaultValuestime,
                  "routeAreaDetail": [
                     {
                        "activeClass": "",
                        "all": true,
                        "showExisting": true,
                        "isSuccess": true,
                        "message": "",
                        "srno": 0,
                        "eScarp": true,
                        "eScarpPrevValue": "",
                        "css": "",
                        "routeDetailId": 0,
                        "routeID": 0,
                        "areaID": 0,
                        "createdBy": "",
                        "updatedBy": "",
                        "createdOn": defaultValuestime,
                        "updatedOn": defaultValuestime,
                        "areaWardMaster": {
                           "activeClass": "",
                           "all": true,
                           "showExisting": true,
                           "isSuccess": true,
                           "message": "",
                           "eScarp": true,
                           "eScarpPrevValue": "",
                           "css": "",
                           "areaID": 0,
                           "areaName": "",
                           "wardNumber": "",
                           "zoneID": 0,
                           "createdBy": "",
                           "updatedBy": "",
                           "createdOn": defaultValuestime,
                           "updatedOn": defaultValuestime,
                           "zoneMaster": {
                              "zoneID": 0,
                              "zoneName": "",
                              "zoneAbbrevation": "",
                              "createdBy": "",
                              "updatedBy": "",
                              "createdOn": defaultValuestime,
                              "updatedOn": defaultValuestime,
                              "srno": 0,
                              "checked": true
                           },
                           "srno": 0
                        },
                        "routeAreaBinDetail": {
                           "activeClass": "",
                           "all": true,
                           "showExisting": true,
                           "isSuccess": true,
                           "message": "",
                           "eScarp": true,
                           "eScarpPrevValue": "",
                           "css": "",
                           "routeDetailBinId": 0,
                           "routeDetailId": 0,
                           "binID": 0,
                           "routeID": 0,
                           "areaID": 0,
                           "serialNo": 0,
                           "timing": "00:00:00",
                           "createdBy": "",
                           "updatedBy": "",
                           "createdOn": defaultValuestime,
                           "updatedOn": defaultValuestime,
                           "binSelect": true,
                           "binLocation": {
                              "activeClass": "",
                              "all": true,
                              "showExisting": true,
                              "isSuccess": true,
                              "message": "",
                              "srno": 0,
                              "eScarp": true,
                              "eScarpPrevValue": "",
                              "css": "",
                              "binLocID": 0,
                              "binLocName": "",
                              "binLocCode": "",
                              "zoneID": 0,
                              "areaID": 0,
                              "rfid": "",
                              "latitude": 0,
                              "longitude": 0,
                              "locationName": "",
                              "locImage": "",
                              "description": "",
                              "createdBy": "",
                              "updatedBy": "",
                              "createdOn": "2024-11-23T13:11:06.189Z",
                              "updatedOn": "2024-11-23T13:11:06.189Z",
                              "areaWardMaster": {
                                 "activeClass": "",
                                 "all": true,
                                 "showExisting": true,
                                 "isSuccess": true,
                                 "message": "",
                                 "eScarp": true,
                                 "eScarpPrevValue": "",
                                 "css": "",
                                 "areaID": 0,
                                 "areaName": "",
                                 "wardNumber": "",
                                 "zoneID": 0,
                                 "createdBy": "",
                                 "updatedBy": "",
                                 "createdOn": "2024-11-23T13:11:06.189Z",
                                 "updatedOn": "2024-11-23T13:11:06.189Z",
                                 "zoneMaster": {
                                    "zoneID": 0,
                                    "zoneName": "",
                                    "zoneAbbrevation": "",
                                    "createdBy": "",
                                    "updatedBy": "",
                                    "createdOn": "2024-11-23T13:11:06.189Z",
                                    "updatedOn": "2024-11-23T13:11:06.189Z",
                                    "srno": 0,
                                    "checked": true
                                 },
                                 "srno": 0
                              },
                              "zoneMaster": {
                                 "zoneID": 0,
                                 "zoneName": "",
                                 "zoneAbbrevation": "",
                                 "createdBy": "",
                                 "updatedBy": "",
                                 "createdOn": "2024-11-23T13:11:06.189Z",
                                 "updatedOn": "2024-11-23T13:11:06.189Z",
                                 "srno": 0,
                                 "checked": true
                              }
                           },
                           "srno": 0
                        }
                     }
                  ],
                  "routeAreaBinDetail": [
                     {
                        "activeClass": "",
                        "all": true,
                        "showExisting": true,
                        "isSuccess": true,
                        "message": "",
                        "eScarp": true,
                        "eScarpPrevValue": "",
                        "css": "",
                        "routeDetailBinId": 0,
                        "routeDetailId": 0,
                        "binID": 0,
                        "routeID": 0,
                        "areaID": 0,
                        "serialNo": 0,
                        "timing": "00:00:00",
                        "createdBy": "",
                        "updatedBy": "",
                        "createdOn": "2024-11-23T13:11:06.189Z",
                        "updatedOn": "2024-11-23T13:11:06.189Z",
                        "binSelect": true,
                        "binLocation": {
                           "activeClass": "",
                           "all": true,
                           "showExisting": true,
                           "isSuccess": true,
                           "message": "",
                           "srno": 0,
                           "eScarp": true,
                           "eScarpPrevValue": "",
                           "css": "",
                           "binLocID": 0,
                           "binLocName": "",
                           "binLocCode": "",
                           "zoneID": 0,
                           "areaID": 0,
                           "rfid": "",
                           "latitude": 0,
                           "longitude": 0,
                           "locationName": "",
                           "locImage": "",
                           "description": "",
                           "createdBy": "",
                           "updatedBy": "",
                           "createdOn": "2024-11-23T13:11:06.189Z",
                           "updatedOn": "2024-11-23T13:11:06.189Z",
                           "areaWardMaster": {
                              "activeClass": "",
                              "all": true,
                              "showExisting": true,
                              "isSuccess": true,
                              "message": "",
                              "eScarp": true,
                              "eScarpPrevValue": "",
                              "css": "",
                              "areaID": 0,
                              "areaName": "",
                              "wardNumber": "",
                              "zoneID": 0,
                              "createdBy": "",
                              "updatedBy": "",
                              "createdOn": "2024-11-23T13:11:06.189Z",
                              "updatedOn": "2024-11-23T13:11:06.189Z",
                              "zoneMaster": {
                                 "zoneID": 0,
                                 "zoneName": "",
                                 "zoneAbbrevation": "",
                                 "createdBy": "",
                                 "updatedBy": "",
                                 "createdOn": "2024-11-23T13:11:06.189Z",
                                 "updatedOn": "2024-11-23T13:11:06.189Z",
                                 "srno": 0,
                                 "checked": true
                              },
                              "srno": 0
                           },
                           "zoneMaster": {
                              "zoneID": 0,
                              "zoneName": "",
                              "zoneAbbrevation": "",
                              "createdBy": "",
                              "updatedBy": "",
                              "createdOn": "2024-11-23T13:11:06.189Z",
                              "updatedOn": "2024-11-23T13:11:06.189Z",
                              "srno": 0,
                              "checked": true
                           }
                        },
                        "srno": 0
                     }
                  ],
                  "time": "00:00:00",
                  "interval": 0
               }
            }
         ],
         "srno": 0,
         "copyRoster": true
      },
      onSubmit: async (values) => {
         const response = await api.post(`RosterPlan/AddUpdateRosterPlan`, values);
         if (response.data.status === 1) {
            setToaster(false);
            toast.success(response.data.message);
            navigate("/master/RosterPlan");
         } else {
            setToaster(true);
            toast.error(response.data.message);
            //navigate("/master/RosterPlan");
         }
      },
   });
   const back = useNavigate();

   return (
      <div>
         <div
            style={{
               padding: "-5px 5px",
               backgroundColor: "#ffffff",
               borderRadius: "5px",
               border: ".5px solid #FF7722",
               marginTop: "3vh",
            }}
         >
            <CardContent>
               <Typography
                  variant="h5"
                  textAlign="center"
                  style={{ fontSize: "18px", fontWeight: 500 }}
               >
                  {t("text.EditRosterPlan")}
               </Typography>
               <Grid container justifyContent="flex-end">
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
               <Grid item sm={4} xs={12}>
                  <Typography style={{ marginTop: "-75px" }}>
                     <Button
                        type="submit"
                        onClick={() => back(-1)}
                        variant="contained"
                        style={{
                           marginBottom: 15,
                           marginTop: "45px",
                           backgroundColor: `var(--header-background)`,
                           width: 20,
                        }}
                     >
                        <ArrowBackSharpIcon />
                     </Button>
                  </Typography>
               </Grid>
               <Divider />
               <br />
               <form onSubmit={formik.handleSubmit}>
                  {toaster === false ? "" : <ToastApp />}
                  <Grid item xs={12} container spacing={2}>


                     <Grid item xs={12} sm={6} lg={6}>
                        <TextField
                           label={
                              <CustomLabel
                                 text={t("text.EnterRosterNumber")}
                                 required={true}
                              />
                           }
                           variant="outlined"
                           fullWidth
                           size="small"
                           name="rosterNo"
                           id="rosterNo"
                           value={formik.values.rosterNo}
                           placeholder={t("text.EnterRosterNumber")}
                           onChange={formik.handleChange}
                        />
                        {formik.touched.rosterNo && formik.errors.rosterNo ? (
                           <div style={{ color: "red", margin: "5px" }}>
                              {/* {formik.errors.rosterNo} */}
                           </div>
                        ) : null}
                     </Grid>

                     <Grid item xs={12} sm={6} lg={6}>
                        <TextField
                           label={
                              <CustomLabel
                                 text={t("text.EnterRosterDate")}
                                 required={false}
                              />
                           }
                           variant="outlined"
                           fullWidth
                           size="small"
                           name="rosterDate"
                           id="rosterDate"
                           type="date"
                           value={formik.values.rosterDate}
                           onChange={formik.handleChange}
                           InputLabelProps={{ shrink: true }}
                        />
                        {formik.touched.rosterDate && formik.errors.rosterDate ? (
                           <div style={{ color: "red", margin: "5px" }}>
                              {/* {formik.errors.rosterDate} */}
                           </div>
                        ) : null}
                     </Grid>
                     <Grid item xs={12} sm={6} lg={6}>
                        <TextField
                           label={
                              <CustomLabel
                                 text={t("text.EnterRosterFromDate")}
                                 required={false}
                              />
                           }
                           variant="outlined"
                           fullWidth
                           size="small"
                           name="fromDate"
                           id="fromDate"
                           type="date"
                           value={formik.values.fromDate}
                           onChange={formik.handleChange}
                           InputLabelProps={{ shrink: true }}
                        />
                        {formik.touched.fromDate && formik.errors.fromDate ? (
                           <div style={{ color: "red", margin: "5px" }}>
                              {/* {formik.errors.fromDate} */}
                           </div>
                        ) : null}
                     </Grid>

                     <Grid item xs={12} sm={6} lg={6}>
                        <TextField
                           label={
                              <CustomLabel
                                 text={t("text.EnterRosterToDate")}
                                 required={false}
                              />
                           }
                           variant="outlined"
                           fullWidth
                           size="small"
                           name="todate"
                           id="todate"
                           type="date"
                           value={formik.values.todate}
                           onChange={formik.handleChange}
                           InputLabelProps={{ shrink: true }}
                        />
                        {formik.touched.todate && formik.errors.todate ? (
                           <div style={{ color: "red", margin: "5px" }}>
                              {/* {formik.errors.todate} */}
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
            </CardContent>
         </div>
      </div>
   );
};

export default RosterPlanEdit;