
import { Button, CardContent,Autocomplete, Divider, Grid, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import CustomLabel from '../../../CustomLable'
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
//import { Props } from 'react-apexcharts';
import { useFormik } from 'formik';
import { toast } from 'react-toastify';
import ToastApp from '../../../ToastApp';
import api from '../../../utils/Url';
type Props = {};

const EditComplaint= (props: Props) => {
        let navigate = useNavigate();
        const { i18n, t } = useTranslation();
        const [itemData, setItemData] = useState([{ value: "-1", label: t("text.SelectItemId") }]);
    
        const [toaster, setToaster] = useState(false);
        const formik = useFormik({
            initialValues: {
                "compId": -1,
                "itemID": '',
                "complaintNo": "",
                "complaintDate": "",
                // "complaintType": "",
                // "complaintDoc": "",
                // "empId": '',
                // "approveEmp4": 0,
                // "approveEmp3": 0,
                // "approveEmp2": 0,
                // "approveEmp1": 0,
                // "complaint": "",
                // "createdBy": "",
                // "updatedBy": "",
                // "status": "",
                // "currentReading": 0,
                // "createdOn": "",
                // "updatedOn": "",
                // "compAppdt": "",
                // 'item':{},
                // 'employee':{},
                // 'departmentmaster':{},
                // 'departmentName':{},
                // 'designation':{},
                // "designationName": "",
                // "empStateName": "",
                // "state":{},
                // "empCountryName": "",
                // "country":{},
                // "empCityName": "",
                // "city":{},
                // 'approveEmployee1':{},
                // 'approveEmployee2':{},
                // "jobCardNo": "",
                // "srno": 0,
                // "file": "",
                // "fileOldName": "",
                // "totaldays": 0,
                // "outDate": "",
                // "outId": 0,
                // "vehicleNo": "",
                // "update": false
              
              },
              onSubmit: async (values) => {
                const response = await api.post(
                   `ComplaintItem/AddUpdateComplaintItem`,
                  values
                );
                if (response.data.isSuccess) {
                  setToaster(false);
                  toast.success(response.data.mesg);
                  navigate("/master/DepartmentMaster");
                } else {
                  setToaster(true);
                  toast.error(response.data.mesg);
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
                  {t("text.CreateItemDimention")}
                </Typography>
      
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
                    <Grid item lg={4} xs={12}>
                    <Autocomplete
                      disablePortal
                      id="combo-box-demo"
                      options={itemData}
                      fullWidth
                      size="small"
                      onChange={(event: any, newValue: any) => {
                        console.log(newValue?.value);
    
                        formik.setFieldValue("itemID", newValue?.value);
                      }}
                      renderInput={(params) => (
                        <TextField {...params} label={<CustomLabel text={t("text.SelectZoneName")} required={false} />} />
                      )}
                    />
                    </Grid>
      
                    <Grid item lg={4} xs={12}>
                      <TextField
                        id="complaintNo"
                        name="complaintNo"
                        label={<CustomLabel text={t("text.complaintNo")} required={false} />}
                        value={formik.values.complaintNo}
                        placeholder={t("text.complaintNo")}
                        size="small"
                        fullWidth
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </Grid>
      
                    <Grid item lg={4} xs={12}>
                      <TextField
                        id="complaintDate"
                        name="complaintDate"
                        label={<CustomLabel text={t("text.complaintDate")} required={false} />}
                        value={formik.values.complaintDate}
                        placeholder={t("text.complaintDate")}
                        size="small"
                        type='date'
                        fullWidth
                        style={{ backgroundColor: "white" }}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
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
      )
    }

export default EditComplaint


