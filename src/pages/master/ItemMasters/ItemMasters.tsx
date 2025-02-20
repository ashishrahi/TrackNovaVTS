import React, { useEffect, useState } from "react";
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
  Autocomplete,
  TextField,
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

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function Itemmaster() {
  const { t } = useTranslation();
  const Userid = getId();
  const [editId, setEditId] = useState(-1);
  const [zones, setZones] = useState([]);
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  // const [lang, setLang] = useState<Language>("en");
  const [permissionData, setPermissionData] = useState<MenuPermission>({
    isAdd: false,
    isEdit: false,
    isPrint: false,
    isDel: false,
  });
  const [option, setOption] = useState([
    { value: "-1", label: t("text.SelectItemType") },
  ]);
  const [taxOptions, setTaxOptions] = useState([
    { value: "-1", label: t("text.SelectTaxId") },
  ]);
  const [itemCategoryOptions, setitemCategoryOptions] = useState([
    { value: "-1", label: t("text.itemCategory") },
  ]);
  const [unitOptions, setUnitOptions] = useState([
    { value: "-1", label: t("text.SelectUnitId") },
  ]);


  useEffect(() => {
    GetitemCategoryData();
    fetchZonesData();
    GetItemTypeData();
    GetTaxData();
    GetUnitData()
  }, []);
  //   }, [isLoading]);


  const GetItemTypeData = async () => {
    const collectData = {
      itemTypeMasterId: -1,
    };
    const response = await api.post(`ItemType/GetItemTypeMaster`, collectData);
    const data = response.data.data;
    const arr = [];
    for (let index = 0; index < data.length; index++) {
      arr.push({
        label: data[index]["itemType"],
        value: data[index]["itemTypeMasterId"],
      });
    }
    setOption(arr);
  };

  
  const GetitemCategoryData = async () => {
    const collectData = {
      itemCategoryId: -1,
    };
    const response = await api.post(`ItemCategory/GetItemCategoryMaster`, collectData);
    const data = response.data.data;
    const arr = [];
    for (let index = 0; index < data.length; index++) {
      arr.push({
        label: data[index]["itemCategory"],
        value: data[index]["itemCategoryId"],
      });
    }
    setitemCategoryOptions(arr);
  };

  const handleConversionChange = (params: any, text: string) => {
    formik.setFieldValue(params, text);
  };


  const GetTaxData = async () => {
    const collectData = {
      taxId: -1,
    };
    const response = await api.post(`TaxMaster/GetTaxMaster`, collectData);
    const data = response.data.data;
    const arr = [];
    for (let index = 0; index < data.length; index++) {
      arr.push({
        label: data[index]["taxName"],
        value: data[index]["taxId"],
      });
    }
    setTaxOptions(arr);
  };



  const GetUnitData = async () => {
    const collectData = {
      unitId: -1,
    };
    const response = await api.post(`UnitMaster/GetUnitMaster`, collectData);
    const data = response.data.data;
    const arr = [];
    for (let index = 0; index < data.length; index++) {
      arr.push({
        label: data[index]["unitName"],
        value: data[index]["unitId"],
      });
    }
    setUnitOptions(arr);
  };



  const handleSwitchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    value: any
  ) => {
    const collectData = {
      itemMasterId: value.itemTypeMasterId,
      itemName: value.itemType,
      itemCode: value.itemTypecode,
      itemFlag: value.itemFlag,
      itemTypeId: value.itemTypeId,
      empId: value.empId,
      taxId: value.taxId,
      purchaseYear: value.purchaseYear,
      unitId: value.unitId,
      modelNo: value.modelNo,
      serialNo: value.serialNo,
      vehicleNo: value.vehicleNo,
      chesisNo: value.chesisNo,
      qcApplicable: value.qcApplicable,
      hsnCode: value.hsnCode,
      itemWeight: value.itemWeight,
      depreciationRate: value.depreciationRate,
      isActive: event.target.checked,
      createdBy: "",
      updatedBy: Userid,
      createdOn: new Date().toISOString(),
      updatedOn: new Date().toISOString(),
    };
    console.log("collect Data addUpdate", collectData)
    api.post(`ItemMaster/AddUpdateItemMaster`, collectData).then((response) => {
      if (response.data.isSuccess) {
        toast.success(response.data.mesg);
        fetchZonesData();
      } else {
        toast.error(response.data.mesg);
      }
    });
  };

  const routeChangeEdit = (row: any) => {
    formik.setFieldValue("itemMasterId", row.itemMasterId);
    formik.setFieldValue("itemName", row.itemName);
    formik.setFieldValue(" itemCode", row.itemCode);
    formik.setFieldValue("  itemFlag", row.itemFlag);
    formik.setFieldValue(" itemTypeId", row.itemTypeId);
    formik.setFieldValue(" empId", row.empId);
    formik.setFieldValue(" taxId", row.taxId);
    formik.setFieldValue(" purchaseYear", row.purchaseYear);
    formik.setFieldValue(" unitId", row.unitId);
    formik.setFieldValue("  modelNo", row.modelNo);
    formik.setFieldValue(" serialNo", row.serialNo);
    formik.setFieldValue("vehicleNo", row.vehicleNo);
    formik.setFieldValue("  chesisNo", row.chesisNo);
    formik.setFieldValue("  qcApplicable", row.qcApplicable);
    formik.setFieldValue("  hsnCode", row.hsnCode);
    formik.setFieldValue("  itemWeight", row.itemWeight);
    formik.setFieldValue("   depreciationRate", row.depreciationRate);
    formik.setFieldValue("isActive", row.isActive);
    setEditId(row.id);
  };


  let delete_id = "";

  const accept = () => {
    const collectData = {
      itemMasterId: delete_id
    };
    console.log("collectData " + JSON.stringify(collectData));
    api
      .delete(`ItemMaster/DeleteItemMaster`, { data: collectData })
      .then((response) => {
        if (response.data.isSuccess) {
          toast.success(response.data.mesg);
        } else {
          toast.error(response.data.mesg);
        }
        fetchZonesData();
      });
  };

  const reject = () => {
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

  const fetchZonesData = async () => {
    try {
      const collectData = {
        itemMasterId: -1,
      };
      const response = await api.post(`ItemMaster/GetItemMaster`, collectData);
      const data = response.data.data;
      console.log("🚀 ~ fetchZonesData ~ response.data.data:", response.data.data)
      const zonesWithIds = data.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: zone.itemMasterId,
      }));
      setZones(zonesWithIds);
      setIsLoading(false);

      if (data.length > 0) {
        const columns: GridColDef[] = [
          {
            field: "actions",
            // headerClassName: "MuiDataGrid-colCell",
            headerName: t("text.Action"),
            width: 120,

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
                  {/* ) : (
                    ""
                  )}
                  {permissionData?.isDel ? ( */}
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
            field: "serialNo",
            headerName: t("SrNo"),
            flex: 1,

          },
          {
            field: "itemName",
            headerName: t("text.itemName"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "itemCode",
            headerName: t("text.itemCode"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          // {
          //   field: "itemCategoryId",
          //   headerName: t("text.itemCategoryId"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
          // {
          //   field: "itemFlag",
          //   headerName: t("itemFlag"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
          // {
          //   field: "itemTypeId",
          //   headerName: t("text.itemTypeId"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
          // {
          //   field: "empId",
          //   headerName: t("text.empId"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
          // {
          //   field: "taxId",
          //   headerName: t("text.taxId"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
          {
            field: "purchaseYear",
            headerName: t("text.purchaseYear"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          // {
          //   field: "unitId",
          //   headerName: t("unitId"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
          {
            field: "modelNo",
            headerName: t("text.modelNo"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "serialNo",
            headerName: t("text.serialNo"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "vehicleNo",
            headerName: t("text.vehicleNo"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          // {
          //   field: "chesisNo",
          //   headerName: t("text.chesisNo"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
          // {
          //   field: "qcApplicable",
          //   headerName: t("text.qcApplicable"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
          {
            field: "hsnCode",
            headerName: t("text.hsnCode"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "itemWeight",
            headerName: t("text.itemWeight"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          // {
          //   field: "depreciationRate",
          //   headerName: t("text.depreciationRate"),
          //   flex: 1,
          //   // headerClassName: "MuiDataGrid-colCell",
          // },
          //   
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

  // const validationSchema = Yup.object({
  //     itemType: Yup.string().required("require item Type"),
  // });



  // const requiredFields = ["zoneName"];

  const formik = useFormik({
    initialValues: {
      itemMasterId: -1,
      itemName: "",
      itemCode: "",
      itemCategoryId: "",
      itemFlag: "",
      itemTypeId: "",
      empId: "",
      taxId: "",
      purchaseYear: "",
      unitId: "",
      modelNo: "",
      serialNo: "",
      vehicleNo: "",
      chesisNo: "",
      qcApplicable: true,
      hsnCode: "",
      itemWeight: "",
      depreciationRate: "",
      createdBy: Userid,
      updatedBy: Userid,
      createdOn: new Date().toISOString(),
      updatedOn: new Date().toISOString(),
    },

    // validationSchema: validationSchema,
    onSubmit: async (values) => {
      const response = await api.post("ItemMaster/AddUpdateItemMaster", values);
      if (response.data.isSuccess) {
        formik.resetForm();
        fetchZonesData();
        toast.success(response.data.mesg);
        setEditId(-1);
      } else {
        toast.error(response.data.mesg);
      }
    },
  });



  const handleSubmitWrapper = async () => {
    await formik.handleSubmit();
  };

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
            // backgroundColor:"lightseagreen"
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
                {t("text.ItemMaster")}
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
            {/* <Grid container spacing={2}> */}
            {/* First Row */}
            <Grid container item xs={12} spacing={2}>
              <Grid item xs={12} sm={4} lg={4}>
                <TranslateTextField
                  label={t("text.enteritemName")}
                  value={formik.values.itemName}
                  onChangeText={(text) => handleConversionChange("itemName", text)}
                  required={true}
                  lang={"lang"}
                />
              </Grid>
              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enteritemCode")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="itemCode"
                  id="itemCode"
                  value={formik.values.itemCode}
                  placeholder={t("text.enteritemCode")}
                  onChange={formik.handleChange}
                />
              </Grid>
              {/* <Grid item xs={12} sm={4} lg={4}>
          <TextField
            label={
              <CustomLabel
                text={t("text.enteritemFlag")}
                required={false}
              />
            }
            variant="outlined"
            fullWidth
            size="small"
            name="itemFlag"
            id="itemFlag"
            value={formik.values.itemFlag}
            placeholder={t("text.enteritemFlag")}
            onChange={formik.handleChange}
          />
        </Grid> */}


              <Grid item xs={12} sm={4} lg={4}>
                {/* <TextField
                  label={
                    <CustomLabel
                      text={t("text.enteritemTypeId")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="itemTypeId"
                  id="itemTypeId"
                  value={formik.values.itemTypeId}
                  placeholder={t("text.enteritemTypeId")}
                  onChange={formik.handleChange}
                /> */}
                <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  options={option}
                  fullWidth
                  size="small"
                  onChange={(event, newValue) => {
                    console.log(newValue?.value);
                    formik.setFieldValue("itemTypeId", newValue?.value);
                  }}
                  value={
                    option.find(
                      (opt) => opt.value === formik.values.itemTypeId
                    ) || null
                  }
                  // value={}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={
                        <CustomLabel
                          text={t("text.enteritemTypeId")}
                        />
                      }
                    />
                  )}
                />
              </Grid>


              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enterempId")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="empId"
                  id="empId"
                  value={formik.values.empId}
                  placeholder={t("text.enterempId")}
                  onChange={formik.handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
              <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  options={taxOptions}
                  fullWidth
                  size="small"
                  onChange={(event, newValue) => {
                    console.log(newValue?.value);
                    formik.setFieldValue("taxId", newValue?.value);
                  }}
                  value={
                    taxOptions.find(
                      (opt) => opt.value === formik.values.taxId
                    ) || null
                  }
                  // value={}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={
                        <CustomLabel
                          text={t("text.entertaxId")}
                        />
                      }
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
              <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  options={itemCategoryOptions}
                  fullWidth
                  size="small"
                  onChange={(event, newValue) => {
                    console.log(newValue?.value);
                    formik.setFieldValue("itemCategoryId", newValue?.value);
                  }}
                  value={
                    itemCategoryOptions.find(
                      (opt) => opt.value === formik.values.itemCategoryId
                    ) || null
                  }
                  // value={}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={
                        <CustomLabel
                          text={t("text.itemCategory")}
                        />
                      }
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enterpurchaseYear")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="purchaseYear"
                  id="purchaseYear"
                  value={formik.values.purchaseYear}
                  placeholder={t("text.enterpurchaseYear")}
                  onChange={formik.handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
              <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  options={unitOptions}
                  fullWidth
                  size="small"
                  onChange={(event, newValue) => {
                    console.log(newValue?.value);
                    formik.setFieldValue("unitId", newValue?.value);
                  }}
                  value={
                    unitOptions.find(
                      (opt) => opt.value === formik.values.unitId
                    ) || null
                  }
                  // value={}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={
                        <CustomLabel
                          text={t("text.enterunitId")}
                        />
                      }
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.entermodelNo")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="modelNo"
                  id="modelNo"
                  value={formik.values.modelNo}
                  placeholder={t("text.entermodelNo")}
                  onChange={formik.handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enterserialNo")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="serialNo"
                  id="serialNo"
                  value={formik.values.serialNo}
                  placeholder={t("text.enterserialNo")}
                  onChange={formik.handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.entervehicleNo")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="vehicleNo"
                  id="vehicleNo"
                  value={formik.values.vehicleNo}
                  placeholder={t("text.entervehicleNo")}
                  onChange={formik.handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enterchesisNo")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="chesisNo"
                  id="chesisNo"
                  value={formik.values.chesisNo}
                  placeholder={t("text.enterchesisNo")}
                  onChange={formik.handleChange}
                />
              </Grid>

              {/* <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enterqcApplicable")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="qcApplicable"
                  id="qcApplicable"
                  value={formik.values.qcApplicable}
                  placeholder={t("text.enterqcApplicable")}
                  onChange={formik.handleChange}
                />
              </Grid> */}

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enterhsnCode")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="hsnCode"
                  id="hsnCode"
                  value={formik.values.hsnCode}
                  placeholder={t("text.enterhsnCode")}
                  onChange={formik.handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enteritemWeight")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="itemWeight"
                  id="itemWeight"
                  value={formik.values.itemWeight}
                  placeholder={t("text.enteritemWeight")}
                  onChange={formik.handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enterdepreciationRate")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="depreciationRate"
                  id="depreciationRate"
                  value={formik.values.depreciationRate}
                  placeholder={t("text.enterdepreciationRate")}
                  onChange={formik.handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={4} lg={4}></Grid>

              <Grid container item xs={4}>
                {editId === -1 && (
                  // {editId === -1 && permissionData?.isAdd && (
                  <ButtonWithLoader
                    buttonText={t("text.save")}
                    onClickHandler={handleSubmitWrapper}
                    fullWidth={true}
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
            <CustomDataGrid
              isLoading={isLoading}
              rows={zones}
              columns={adjustedColumns}
              pageSizeOptions={[5, 10, 25, 50, 100]}
              initialPageSize={5}
            />
          )}
        </Paper>
      </Card>
      <ToastApp />
    </>
  );
};