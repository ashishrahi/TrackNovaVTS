import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  Grid,
  Divider, Table,
  MenuItem,
  TextField,
  Typography,
  TextareaAutosize,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";import { Navigate, useNavigate, useLocation } from "react-router-dom";
import HOST_URL from "../../../utils/Url";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import CustomLabel from "../../../CustomLable";
import api from "../../../utils/Url";
import { Language } from "react-transliterate";
import Languages from "../../../Languages";
import DeleteIcon from '@mui/icons-material/Delete';
import { getISTDate } from "../../../utils/Constant";
import dayjs from "dayjs";

type Props = {};

const unitOptions = [
  { value: 'grams', label: 'Grams' },
  { value: 'kilograms', label: 'Kilograms' },
  { value: 'liters', label: 'Liters' },
  { value: 'pieces', label: 'Pieces' },
];

const EditIndentForm = (props: Props) => {
  let navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
//   const [lang, setLang] = useState<Language>("en");
  const {defaultValues} = getISTDate();
  const [toaster, setToaster] = useState(false);
  const [tableData, setTableData] = useState([{
      indentID: -1,
      itemID: -1,
      id:1,
      itemName: '',
      unit: '',
      qty: 0,
      rate: 0,
      amount: 0
  }]);
  console.log("🚀 ~ CreateIndentForm ~ tableData:", tableData)

  useEffect(() => {
    getTransDataById(location.state.id)
  }, []);

  const getTransDataById = async (id:any)=>{
    const collectData = {
      "indentID": id
  };
    try {
      const result = await api.post(`indentParent/GetindentParent`, collectData);
      const data = result.data.data;

      console.log("🚀 ~ getTransDataById ~ data:", data);

      if (data.length > 0) {
          const formattedData = data[0]['indentinv'].map((item: any, index: number) => ({
              indentID: item.indentID,
              itemID: item.itemID, 
              id: index +1,
              itemName: item.itemName, 
              unit: item.unit ,
              qty: item.qty,
              rate: item.rate,
              amount: item.amount 
          }));
          setTableData(formattedData); 
      }
  } catch (error) {
      console.error("Error fetching data:", error);
  }
  }

  const validateRow = (row: any) => {
      return row.itemName && row.unit && row.qty >= 1 && row.rate > 0;
  };

  const formik = useFormik({
      initialValues: {
          "indentID": location.state.indentID,
          "indentNo": location.state.indentNo,
          "indentDate": dayjs(location.state.indentDate).format("YYYY-MM-DD"),
          "reqBefDate": dayjs(location.state.reqBefDate).format("YYYY-MM-DD"),
          "deptID": location.state.deptID,
          "emp_name": location.state.emp_name,
          "remark": location.state.remark,
          "instID": location.state.instID,
          "sessionID": location.state.sessionID,
          "approve": location.state.approve,
          "user_id": location.state.user_id,
          "divisionId": location.state.divisionId,
          "forward_Status": location.state.forward_Status,
          "forward_By": location.state.forward_By,
          "forward_On": defaultValues,
          "storeId": location.state.storeId,
          "l3_Status": location.state.l3_Status,
          "l3_By": location.state.l3_By,
          "l3_On": defaultValues,
          "mode": location.state.mode,
          "estimateNo": location.state.estimateNo,
          "workType": location.state.workType,
          "proposalNo": location.state.proposalNo,
          "patCodeNo": location.state.patCodeNo,
          "toStoreId": location.state.toStoreId,
          "toDivisionId": location.state.toDivisionId,
          "is_PMN": location.state.is_PMN,
          "stage": location.state.stage,
          "indentinv": []
      },
      onSubmit: async (values) => {

          const validTableData = tableData.filter(validateRow);

          if (validTableData.length === 0) {
              toast.error(t("text.noValidRows"));
              return;
          }

          const response = await api.post(
              `indentParent/AddUpdateindentParent`,
              { ...values, indentinv: validTableData }
          );
          if (response.data.isSuccess) {
              setToaster(false);
              toast.success(response.data.mesg);
              navigate("/Inventory/IndentForm");
          } else {
              setToaster(true);
              toast.error(response.data.mesg);
          }
      },
  });

  const back = useNavigate();

  const handleInputChange = (index: any, field: any, value: any) => {
      const newData:any = [...tableData];
      newData[index][field] = value;
  
       
if (field === 'qty' && value < 1) {
  newData[index].qty = 1;
  value = 1; 
}


if (field === 'qty' || field === 'rate' || field === 'unit') {
  // Calculate the amount directly
  if (newData[index].unit === 'liters' || newData[index].unit === 'pieces') {
    newData[index].amount = newData[index].qty * newData[index].rate; 
  } else if (newData[index].unit === 'kilograms') {
    newData[index].amount = (newData[index].qty * 1000) * newData[index].rate / 1000;
  } else if (newData[index].unit === 'grams') {
    newData[index].amount = (newData[index].qty * newData[index].rate) / 1000; 
  }
}
      setTableData(newData);
      
      if (newData[index].itemName && newData[index].unit && newData[index].qty >= 1 && newData[index].rate > 0) {
          if (index === tableData.length - 1) {
            addRow();
          }
        }
    };

  const addRow = () => {
      setTableData([...tableData, {indentID: -1, itemID: -1, id: tableData.length + 1, itemName: '', unit: '', qty: 0, rate: 0, amount: 0 }]);
  };

  const deleteRow = (index:any) => {
      const newData = tableData.filter((_, i) => i !== index);
      setTableData(newData);
  };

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

                  <Grid item xs={12} container spacing={2} >
                      <Grid item lg={2} md={2} xs={2} marginTop={2}>
                          <Button
                              type="submit"
                              onClick={() => back(-1)}
                              variant="contained"
                              style={{
                                  backgroundColor: "blue",
                                  width: 20,
                              }}
                          >
                              <ArrowBackSharpIcon />
                          </Button>
                      </Grid>
                      <Grid item lg={7} md={7} xs={7} alignItems="center" justifyContent="center">
                          <Typography
                              gutterBottom
                              variant="h5"
                              component="div"
                              sx={{ padding: "20px" }}
                              align="center"
                          >
                              {t("text.EditIndent")}
                          </Typography>
                      </Grid>

                      <Grid item lg={3} md={3} xs={3} marginTop={3}>
                          <select
                              className="language-dropdown"
                            //   value={lang}
                            //   onChange={(e) => setLang(e.target.value as Language)}
                          >
                              {Languages.map((l: any) => (
                                  <option key={l.value} value={l.value}>
                                      {l.label}
                                  </option>
                              ))}
                          </select>
                      </Grid>
                  </Grid>
                  <Divider />
                  <br />
                  <form onSubmit={formik.handleSubmit}>
                      {toaster === false ? "" : <ToastApp />}
                      <Grid item xs={12} container spacing={2}>
                          <Grid item lg={4} xs={12}>
                              <TextField
                                  id="ASIN"
                                  name="ASIN"
                                  label={
                                      <CustomLabel text={t("text.AutoIndentForm")} required={false} />
                                  }
                                  value={formik.values.indentNo}
                                  placeholder={t("text.AutoIndentForm")}
                                  size="small"
                                  fullWidth
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                              />
                          </Grid>

                          <Grid item lg={4} xs={12}>
                              <TextField
                                  id="indentNo"
                                  name="indentNo"
                                  label={
                                      <CustomLabel text={t("text.indentNo")} required={false} />
                                  }
                                  value={formik.values.indentNo}
                                  placeholder={t("text.indentNo")}
                                  size="small"
                                  fullWidth
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                              />
                          </Grid>

                          <Grid item lg={4} xs={12}>
                              <TextField
                                  id="indentDate"
                                  name="indentDate"
                                  label={<CustomLabel text={t("text.indentDate")} required={false} />}
                                  value={formik.values.indentDate}
                                  placeholder={t("text.indentDate")}
                                  size="small"
                                  fullWidth
                                  type="date"
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  InputLabelProps={{ shrink: true }}
                              />
                          </Grid>

                          <Grid item lg={4} xs={12}>
                              <TextField
                                  id="reqBefDate"
                                  name="reqBefDate"
                                  label={<CustomLabel text={t("text.reqBefDate")} required={false} />}
                                  value={formik.values.reqBefDate}
                                  placeholder={t("text.reqBefDate")}
                                  size="small"
                                  fullWidth
                                  type="date"
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  InputLabelProps={{ shrink: true }}
                              />
                          </Grid>

                          <Grid item lg={4} xs={12}>
                              <TextField
                                  id="emp_name"
                                  name="emp_name"
                                  label={<CustomLabel text={t("text.emp_name")} required={false} />}
                                  value={formik.values.emp_name}
                                  placeholder={t("text.emp_name")}
                                  size="small"
                                  fullWidth
                                  style={{ backgroundColor: "white" }}
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                              />
                          </Grid>

                          <Grid item lg={4} xs={12}>
                              <TextField
                                  id="estimateNo"
                                  name="estimateNo"
                                  label={
                                      <CustomLabel text={t("text.estimateNo")} required={false} />
                                  }
                                  value={formik.values.estimateNo}
                                  placeholder={t("text.estimateNo")}
                                  size="small"
                                  fullWidth
                                  style={{ backgroundColor: "white" }}
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                              />
                          </Grid>

                          <Grid item lg={4} xs={12}>
                              <TextField
                                  id="storeId"
                                  name="storeId"
                                  label={
                                      <CustomLabel text={t("text.storeId")} required={false} />
                                  }
                                  value={formik.values.storeId}
                                  placeholder={t("text.storeId")}
                                  size="small"
                                  fullWidth
                                  style={{ backgroundColor: "white" }}
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  InputLabelProps={{ shrink: true }}
                              />
                          </Grid>

                          <Grid item lg={4} xs={12}>
                              <TextField
                                  id="patCodeNo"
                                  name="patCodeNo"
                                  label={
                                      <CustomLabel text={t("text.patCodeNo")} required={false} />
                                  }
                                  value={formik.values.patCodeNo}
                                  placeholder={t("text.patCodeNo")}
                                  size="small"
                                  fullWidth
                                  style={{ backgroundColor: "white" }}
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                              />
                          </Grid>


                          <Grid item xs={12}>
                              {/* <Button onClick={addRow} variant="contained" style={{ marginBottom: '10px' }}>
                                  Add Row
                              </Button> */}


                              <Table style={{ borderCollapse: 'collapse', width: '100%', border: '1px solid black' }}>
                                  <thead style={{ backgroundColor: '#2196f3', color: '#f5f5f5' }}>
                                      <tr>
                                          <th style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>Sr. No.</th>
                                          <th style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>Item Name</th>
                                          <th style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>Unit</th>
                                          <th style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>Quantity</th>
                                          <th style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>Rate</th>
                                          <th style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>Total Amount</th>
                                          <th style={{ border: '1px solid black', textAlign: 'center' }}>Actions</th>
                                      </tr>
                                  </thead>
                                  <tbody>
                                      {tableData.map((row, index) => (
                                          <tr key={row.id} style={{ border: '1px solid black' }}>
                                              <td style={{ border: '1px solid black', textAlign: 'center' }}>{index + 1}</td>
                                              <td style={{ border: '1px solid black', textAlign: 'center' }}>
                                                  <TextField
                                                      value={row.itemName}
                                                      size="small"
                                                      type="text"
                                                      onChange={(e) => handleInputChange(index, 'itemName', e.target.value)}
                                                  />
                                              </td>
                                              <td style={{ border: '1px solid black', textAlign: 'center' }}>
                                                  <select
                                                      value={row.unit}
                                                      onChange={(e) => handleInputChange(index, 'unit', e.target.value)}
                                                      style={{ width: '90%', height: '35px' }}
                                                  >
                                                      <option value="">Select Unit</option>
                                                      {unitOptions.map((option) => (
                                                          <option key={option.value} value={option.value}>
                                                              {option.label}
                                                          </option>
                                                      ))}
                                                  </select>
                                              </td>
                                              <td style={{ border: '1px solid black', textAlign: 'center', padding: '5px' }}>
                                                  <TextField
                                                      type="number"
                                                      size="small"
                                                      // type="text"
                                                      value={row.qty}
                                                      onChange={(e) => handleInputChange(index, 'qty', parseFloat(e.target.value) || 0)}
                                                  />
                                              </td>
                                              <td style={{ border: '1px solid black', textAlign: 'center' }}>
                                                  <TextField
                                                      type="number"
                                                      size="small"
                                                      // type="text"
                                                      value={row.rate}
                                                      onChange={(e) => handleInputChange(index, 'rate', parseFloat(e.target.value) || 0)}
                                                  />
                                              </td>

                                              <td style={{ border: '1px solid black', textAlign: 'center' }}>
                                                  <TextField
                                                      // type="number"
                                                      value={(row.amount !== undefined ? row.amount : 0).toFixed(2)}
                                                      size="small"
                                                      inputProps={{ "aria-readonly": true }}
                                                  />
                                              </td>
                                              <td style={{ border: '1px solid black', textAlign: 'center' }} onClick={() => deleteRow(index)}>
                                                  <DeleteIcon/>
                                              </td>
                                          </tr>
                                      ))}
                                  </tbody>
                              </Table>
                          </Grid>


                          <Grid item xs={12} md={12} lg={12}>
                              <TextareaAutosize placeholder="Remark"  minRows={1}
      style={{
          width: '100%', 
          height: 'auto',
          border: '1px solid #ccc', 
          padding: '8px', 
          borderRadius: '4px', 
          fontSize: '16px', 
          resize: 'none', 
      }}/>
                          </Grid>



                          <Grid item lg={6} sm={6} xs={12}>
                              <Grid>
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

export default EditIndentForm;